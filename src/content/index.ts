import type { Act, BarnabyCopy, Guest, GuestEpisode, HandbookLesson, Mission, Part, Principle } from '../types/content';
import barnabyJson from './barnaby.json';
import guestsJson from './guests.json';
import lessonsJson from './handbookLessons.json';
import missionsJson from './missions.json';
import principlesJson from './principles.json';
import structureJson from './structure.json';
import { allProblems, episodeProblems, lessonProblems, missionProblems } from './validate';

// Any .json dropped into ./episodes is picked up automatically.
const episodeFiles = import.meta.glob<GuestEpisode>('./episodes/*.json', { eager: true, import: 'default' });

export const principles = principlesJson as Principle[];
export const parts = structureJson.parts as Part[];
export const acts = structureJson.acts as Act[];
export const guests = guestsJson as Guest[];
export const barnaby = barnabyJson as BarnabyCopy;

const rawLessons = lessonsJson as HandbookLesson[];
const rawMissions = missionsJson as Mission[];
const rawEpisodes = Object.values(episodeFiles);

export const contentProblems = allProblems({
  principles, guests, lessons: rawLessons, episodes: rawEpisodes, missions: rawMissions,
});

// A broken file is skipped rather than crashing the app; the banner says why.
const pIds = new Set(principles.map((p) => p.id));
const gIds = new Set<string>(guests.map((g) => g.id));
export const handbookLessons = rawLessons.filter((l) => !lessonProblems(l, pIds).length);
export const missions = rawMissions.filter((m) => !missionProblems(m, pIds).length);
export const guestEpisodes = rawEpisodes
  .filter((e) => !episodeProblems(e, pIds, gIds).length)
  .sort((a, b) => a.act - b.act || a.order - b.order);

export const principleById = (id: string) => principles.find((p) => p.id === id)!;
export const guestById = (id: string) => guests.find((g) => g.id === id)!;
