/**
 * Adds extra replies to existing choices.
 *   npm run add-replies -- inbox/file.json
 * Each entry: { episode, choice, add: [{ text, moodDelta, expression, reaction }] }
 */
import { readFileSync, writeFileSync } from 'node:fs';
import type { Expression, GuestEpisode } from '../src/types/content';

interface Entry { episode: string; choice: string; add: { text: string; moodDelta: number; expression: Expression; reaction: string }[] }
const file = process.argv[2];
if (!file) throw new Error('Usage: npm run add-replies -- inbox/file.json');

for (const { episode, choice, add } of JSON.parse(readFileSync(file, 'utf8')) as Entry[]) {
  const path = new URL(`../src/content/episodes/${episode}.json`, import.meta.url);
  const ep: GuestEpisode = JSON.parse(readFileSync(path, 'utf8'));
  const node = ep.nodes[choice];
  if (node?.type !== 'choice') throw new Error(`${episode} has no choice called ${choice}`);
  // Follow the weakest existing reply: its route already explains anything the strong reply would have revealed.
  const weakest = [...node.options].sort((a, b) => a.moodDelta - b.moodDelta)[0];
  const after = ep.nodes[weakest.next];
  if (after.type !== 'line') throw new Error(`${episode}/${choice} has an unexpected shape`);
  for (const r of add) {
    if (node.options.some((o) => o.text === r.text)) continue;
    if (node.options.length >= 3) throw new Error(`${episode}/${choice} already has three replies`);
    const id = `${choice.replace(/-choice$/, '')}-reply-${node.options.length + 1}`;
    ep.nodes[id] = { type: 'line', speaker: ep.guest, expression: r.expression, text: r.reaction, next: after.next };
    node.options.push({ text: r.text, moodDelta: r.moodDelta, next: id });
  }
  const { end, ...rest } = ep.nodes;
  ep.nodes = { ...rest, end };
  writeFileSync(path, JSON.stringify(ep, null, 2) + '\n');
}
console.log('Replies added.');
