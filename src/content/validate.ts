import type { Guest, GuestEpisode, HandbookLesson, Mission, Principle } from '../types/content';

const SPEAKERS = ['arthur', 'evelyn', 'maya', 'julian', 'leo', 'barnaby', 'player', 'narrator'];
const EXPRESSIONS = ['neutral', 'annoyed', 'surprised', 'warm'];
const BACKDROPS = ['lobby', 'breakfast', 'hallway', 'ballroom', 'kitchen'];

export interface ContentBundle {
  principles: Principle[];
  guests: Guest[];
  lessons: HandbookLesson[];
  episodes: GuestEpisode[];
  missions: Mission[];
}

const text = (v: unknown) => typeof v === 'string' && v.trim() !== '';

/** Plain-English problems for one episode. Empty means it is safe to play. */
export function episodeProblems(ep: GuestEpisode, principles: Set<string>, guests: Set<string>): string[] {
  const out: string[] = [];
  const at = `Episode "${ep?.id ?? '(no id)'}"`;
  const say = (m: string) => out.push(`${at}: ${m}`);
  if (!text(ep.id)) say('needs an id.');
  if (!text(ep.title)) say('needs a title.');
  if (!text(ep.takeaway)) say('needs a takeaway from Barnaby.');
  if (![1, 2, 3, 4].includes(ep.act)) say('act must be 1, 2, 3 or 4.');
  if (typeof ep.order !== 'number') say('order must be a number.');
  if (!guests.has(ep.guest)) say(`unknown guest "${ep.guest}".`);
  if (!BACKDROPS.includes(ep.backdrop)) say(`unknown backdrop "${ep.backdrop}".`);
  if (!EXPRESSIONS.includes(ep.openingExpression)) say(`unknown openingExpression "${ep.openingExpression}".`);
  if (!principles.has(ep.principle)) say(`unknown principle "${ep.principle}".`);
  if (!ep.nodes || typeof ep.nodes !== 'object') return say('has no nodes.'), out;

  const has = (id: string) => Object.hasOwn(ep.nodes, id);
  const link = (from: string, to: string) => {
    if (!has(to)) say(`node "${from}" points to "${to}", which doesn't exist.`);
  };
  if (!has(ep.start)) say(`start node "${ep.start}" doesn't exist.`);

  for (const [id, node] of Object.entries(ep.nodes)) {
    if (node.type === 'line') {
      if (!text(node.text)) say(`line "${id}" has no text.`);
      if (!SPEAKERS.includes(node.speaker)) say(`line "${id}" has unknown speaker "${node.speaker}".`);
      if (node.expression && !EXPRESSIONS.includes(node.expression)) say(`line "${id}" has unknown expression "${node.expression}".`);
      link(id, node.next);
    } else if (node.type === 'choice') {
      if (!Array.isArray(node.options) || node.options.length < 1 || node.options.length > 3) {
        say(`choice "${id}" needs 1 to 3 options.`);
        continue;
      }
      node.options.forEach((o, i) => {
        if (!text(o.text)) say(`choice "${id}" option ${i + 1} has no text.`);
        if (typeof o.moodDelta !== 'number') say(`choice "${id}" option ${i + 1} needs a numeric moodDelta.`);
        link(id, o.next);
      });
      if (node.freeform) link(id, node.freeform.next);
    } else if (node.type !== 'end') {
      say(`node "${id}" has an unknown type.`);
    }
  }
  if (out.length) return out;

  // Every node must be able to reach an end, or the player gets stuck.
  const nextOf = (id: string): string[] => {
    const n = ep.nodes[id];
    if (n.type === 'line') return [n.next];
    if (n.type === 'choice') return [...n.options.map((o) => o.next), ...(n.freeform ? [n.freeform.next] : [])];
    return [];
  };
  const finishes = new Set(Object.keys(ep.nodes).filter((id) => ep.nodes[id].type === 'end'));
  for (let grew = true; grew; ) {
    grew = false;
    for (const id of Object.keys(ep.nodes)) {
      if (!finishes.has(id) && nextOf(id).some((n) => finishes.has(n))) {
        finishes.add(id);
        grew = true;
      }
    }
  }
  for (const id of Object.keys(ep.nodes)) if (!finishes.has(id)) say(`node "${id}" never reaches an end.`);
  return out;
}

export function lessonProblems(l: HandbookLesson, principles: Set<string>): string[] {
  const out: string[] = [];
  const say = (m: string) => out.push(`Lesson "${l?.id ?? '(no id)'}": ${m}`);
  if (!text(l.id)) say('needs an id.');
  if (!text(l.title)) say('needs a title.');
  if (!text(l.signOff)) say('needs a signOff.');
  if (!principles.has(l.principle)) say(`unknown principle "${l.principle}".`);
  if (!text(l.summary?.lead) || !Array.isArray(l.summary?.points)) say('summary needs a lead and points.');
  if (!Array.isArray(l.checks) || l.checks.length < 1 || l.checks.length > 3) return say('needs 1 to 3 checks.'), out;
  l.checks.forEach((c, i) => {
    const n = `check ${i + 1}`;
    if (!text(c.prompt)) say(`${n} needs a prompt.`);
    if (c.type === 'spot') {
      if (c.segments?.filter((s) => s.defensive).length !== 1) say(`${n} needs exactly one defensive segment.`);
      if (!text(c.explain)) say(`${n} needs an explain.`);
    } else if (c.type === 'rewrite') {
      if (c.options?.filter((o) => o.correct).length !== 1) say(`${n} needs exactly one correct option.`);
      if (c.options?.some((o) => !text(o.text) || !text(o.feedback))) say(`${n} options need text and feedback.`);
    } else if (c.type === 'builder') {
      if (!c.answer?.length) say(`${n} needs an answer.`);
      if (!text(c.explain)) say(`${n} needs an explain.`);
    } else say(`${n} has an unknown type.`);
  });
  return out;
}

export function missionProblems(m: Mission, principles: Set<string>): string[] {
  const out: string[] = [];
  const say = (t: string) => out.push(`Mission "${m?.id ?? '(no id)'}": ${t}`);
  if (!text(m.id)) say('needs an id.');
  if (!text(m.title)) say('needs a title.');
  if (m.cadence !== 'daily' && m.cadence !== 'weekly') say('cadence must be "daily" or "weekly".');
  if (!principles.has(m.principle)) say(`unknown principle "${m.principle}".`);
  return out;
}

export function allProblems(c: ContentBundle): string[] {
  const p = new Set(c.principles.map((x) => x.id));
  const g = new Set<string>(c.guests.map((x) => x.id));
  const out = [
    ...c.guests.flatMap((x) => x.principles.filter((id) => !p.has(id)).map((id) => `Guest "${x.id}": unknown principle "${id}".`)),
    ...c.lessons.flatMap((l) => lessonProblems(l, p)),
    ...c.episodes.flatMap((e) => episodeProblems(e, p, g)),
    ...c.missions.flatMap((m) => missionProblems(m, p)),
  ];
  const seen = new Set<string>();
  for (const { id } of [...c.lessons, ...c.episodes, ...c.missions]) {
    if (seen.has(id)) out.push(`The id "${id}" is used twice.`);
    seen.add(id);
  }
  return out;
}
