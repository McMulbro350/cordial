import { readdirSync, readFileSync } from 'node:fs';
import { allProblems, type ContentBundle } from '../src/content/validate';

const dir = new URL('../src/content/', import.meta.url);
const read = (f: string) => {
  try {
    return JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
  } catch (e) {
    console.error(`${f} isn't valid JSON: ${(e as Error).message}`);
    process.exit(1);
  }
};
const bundle: ContentBundle = {
  principles: read('principles.json'),
  guests: read('guests.json'),
  lessons: read('handbookLessons.json'),
  missions: read('missions.json'),
  episodes: readdirSync(new URL('episodes/', dir)).filter((f) => f.endsWith('.json')).map((f) => read(`episodes/${f}`)),
};
const problems = allProblems(bundle);
if (problems.length) {
  console.error(`${problems.length} content problem(s):\n` + problems.map((p) => `  - ${p}`).join('\n'));
  process.exit(1);
}
console.log(`Content OK: ${bundle.lessons.length} lessons, ${bundle.episodes.length} episodes, ${bundle.missions.length} missions.`);
