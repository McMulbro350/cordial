/**
 * Converts a Gemini "content pack" folder into Cordial's own format.
 *   npm run import -- path/to/cordial-content
 * Wording is never changed. Ids of anything already in the app are kept, so
 * saved progress still matches.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { DialogueNode, Expression, GuestEpisode, HandbookLesson, Mission, Principle } from '../src/types/content';

const pack = process.argv[2];
if (!pack) throw new Error('Usage: npm run import -- path/to/cordial-content');
const out = new URL('../src/content/', import.meta.url).pathname;
const read = <T,>(f: string): T => JSON.parse(readFileSync(f, 'utf8'));
const save = (f: string, data: unknown) => writeFileSync(join(out, f), JSON.stringify(data, null, 2) + '\n');

interface PackChoice { label: string; moodDelta: number; expression: Expression; nextLine?: string }
interface PackNode { id: string; speaker: string; expression: Expression; text: string; choices?: PackChoice[]; isEnd?: boolean }
interface PackEpisode { id: string; act: 1 | 2 | 3 | 4; title: string; guestId: string; backdrop: string; timeLabel?: string; duration?: string; principleId: string; nodes: PackNode[] }
interface PackLesson { id: string; number: number; title: string; summary: string; barnabyTip: string; checks: { type: string; prompt: string; options: { text: string; correct: boolean; feedback: string }[] }[] }
interface PackMission { id: string; frequency: 'daily' | 'weekly'; principleId: string; title: string; description: string }

const principles = read<Principle[]>(join(out, 'principles.json'));
const lessons = read<PackLesson[]>(join(pack, 'handbook_lessons.json'));
const principleOf = (packId: string) => {
  const l = lessons.find((x) => x.id === packId);
  if (!l) throw new Error(`Unknown principle ${packId}`);
  return principles[l.number - 1].id;
};

/* Lessons */
save('handbookLessons.json', lessons.map((l): HandbookLesson => {
  const [lead, ...rest] = l.summary.split(/(?<=[.?!])\s+(?=[A-Z])/);
  const principle = principleOf(l.id);
  return {
    id: `lesson-${principle}`, principle, title: l.title,
    summary: { lead, points: rest.length ? [rest.join(' ')] : [] },
    checks: l.checks.map((c) => ({
      type: 'rewrite', prompt: c.prompt,
      options: c.options.map((o) => ({ text: o.text, ...(o.correct ? { correct: true } : {}), feedback: o.feedback })),
    })),
    signOff: l.barnabyTip,
  };
}));

/* Missions */
const MISSION_IDS: Record<string, string> = { 'm-1': 'mission-use-a-name', 'm-2': 'mission-open-question' };
save('missions.json', read<PackMission[]>(join(pack, 'missions.json')).map((m): Mission => ({
  id: MISSION_IDS[m.id] ?? `mission-${m.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
  cadence: m.frequency, principle: principleOf(m.principleId), title: m.title, detail: m.description,
})));

/* Episodes
 * In the pack, a beat's text repeats the guest's reaction to one option of the
 * beat before. Each option already carries its own reaction, so the repeat is
 * dropped and the reaction leads straight into the next choice. In BRIDGE
 * episodes the later beat still needs its line to make sense from the other
 * options, so it is kept there. */
const BRIDGE = new Set(['ep-2-1']);
if (existsSync(join(out, 'episodes'))) rmSync(join(out, 'episodes'), { recursive: true });
mkdirSync(join(out, 'episodes'));
const seen: Record<number, number> = {};
for (const file of readdirSync(join(pack, 'episodes')).filter((f) => f.endsWith('.json')).sort()) {
  for (const e of read<PackEpisode[]>(join(pack, 'episodes', file))) {
    const order = (seen[e.act] = (seen[e.act] ?? 0) + 1);
    const nodes: Record<string, DialogueNode> = {};
    const beats = e.nodes.filter((n) => !n.isEnd);
    const outro = e.nodes.find((n) => n.isEnd);
    if (!outro) throw new Error(`${e.id} has no ending.`);
    beats.forEach((b, i) => {
      const after = beats[i + 1];
      if (!b.choices?.length) throw new Error(`${e.id}/${b.id} has no choices.`);
      const linked = i > 0 && beats[i - 1].choices!.some((c) => c.nextLine === b.text);
      if (!linked || BRIDGE.has(e.id))
        nodes[b.id] = { type: 'line', speaker: b.speaker as never, expression: b.expression, text: b.text, next: `${b.id}-choice` };
      nodes[`${b.id}-choice`] = {
        type: 'choice',
        options: b.choices.map((c, k) => ({ text: c.label, moodDelta: c.moodDelta, next: `${b.id}-reply-${k + 1}` })),
      };
      b.choices.forEach((c, k) => {
        const repeats = !!after && c.nextLine === after.text;
        const afterLinked = !!after && b.choices!.some((x) => x.nextLine === after.text);
        const next = !after ? 'end' : repeats || (afterLinked && !BRIDGE.has(e.id)) ? `${after.id}-choice` : after.id;
        nodes[`${b.id}-reply-${k + 1}`] = { type: 'line', speaker: e.guestId as never, expression: c.expression, text: c.nextLine ?? '', next };
      });
    });
    nodes.end = { type: 'end' };
    const id = `act${e.act}-${String(order).padStart(2, '0')}-${e.guestId}`;
    const episode: GuestEpisode = {
      id, act: e.act, order, title: e.title, guest: e.guestId as never, backdrop: e.backdrop as never,
      time: e.timeLabel?.split('·').pop()!.trim(), minutes: Number(e.duration?.match(/\d+/)?.[0] ?? 2),
      principle: principleOf(e.principleId), openingExpression: beats[0].expression, start: beats[0].id, nodes, takeaway: outro.text,
    };
    save(`episodes/${id}.json`, episode);
  }
}

/* Character notes: kept for script writing and a future AI responder, not shown. */
const cast = read<Record<string, { summary?: string }>>(join(pack, 'characters.json'));
save('guests.json', read<{ id: string }[]>(join(out, 'guests.json')).map((g) => ({ ...g, notes: cast[g.id]?.summary })));
console.log('Imported. Run "npm run check" next.');
