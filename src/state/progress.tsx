import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CHECK_IN_MODE, MISSIONS_SHOWN, STANDING } from '../config';
import { guestById, guestEpisodes, missions } from '../content';
import type { GuestEpisode, GuestId, Mission, Standing } from '../types/content';
import { dayKey, dayNumber, shift, weekKey } from './dates';

const KEY = 'cordial.v1';

interface Saved {
  /** What was finished on each day. The streak is worked out from this. */
  activity: Record<string, string[]>;
  lessons: string[];
  /** Best mood result per episode. */
  episodes: Record<string, number>;
  /** "missionId@period" */
  missions: string[];
}
const EMPTY: Saved = { activity: {}, lessons: [], episodes: {}, missions: [] };

function load(): Saved {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return EMPTY;
  }
}

function countCheckIns(activity: Saved['activity'], today: Date) {
  if (CHECK_IN_MODE === 'every') return Object.values(activity).reduce((n, a) => n + a.length, 0);
  const on = (d: Date) => (activity[dayKey(d)]?.length ?? 0) > 0;
  // Today not done yet doesn't break the streak; yesterday missed does.
  let d = on(today) ? today : shift(today, -1);
  let n = 0;
  for (; on(d); d = shift(d, -1)) n++;
  return n;
}

const log = (s: Saved, id: string): Saved => {
  const k = dayKey();
  const list = s.activity[k] ?? [];
  if (CHECK_IN_MODE === 'daily' && list.includes(id)) return s;
  return { ...s, activity: { ...s.activity, [k]: [...list, id] } };
};

const stampOf = (m: Mission) => `${m.id}@${m.cadence === 'daily' ? dayKey() : weekKey()}`;

export function currentMissions(cadence: Mission['cadence']) {
  const pool = missions.filter((m) => m.cadence === cadence);
  const show = Math.min(MISSIONS_SHOWN[cadence], pool.length);
  const period = cadence === 'daily' ? dayNumber() : Math.floor(dayNumber() / 7);
  return Array.from({ length: show }, (_, i) => pool[(period * show + i) % pool.length]);
}

function useProgressValue() {
  const [saved, setSaved] = useState(load);
  const [, tick] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {
      /* private mode: progress lasts for this visit */
    }
  }, [saved]);

  // Reopening from the home screen the next morning should show the new day.
  useEffect(() => {
    const wake = () => document.visibilityState === 'visible' && tick((n) => n + 1);
    document.addEventListener('visibilitychange', wake);
    return () => document.removeEventListener('visibilitychange', wake);
  }, []);

  const today = dayKey();
  return useMemo(() => {
    const now = new Date();
    const score = (id: GuestId) =>
      guestEpisodes.filter((e) => e.guest === id).reduce((n, e) => n + (saved.episodes[e.id] ?? 0), guestById(id).startingMood);
    const played = (e: GuestEpisode) => saved.episodes[e.id] !== undefined;
    /** Acts open in order. An act already started stays open. */
    const actOpen = (n: number) =>
      n === 1 || guestEpisodes.some((e) => e.act === n && played(e)) || guestEpisodes.filter((e) => e.act < n).every(played);
    const finale = guestEpisodes.at(-1);
    return {
      actOpen,
      /** The finale also waits for every other shift. */
      episodeOpen: (e: GuestEpisode) => actOpen(e.act) && (e !== finale || played(e) || guestEpisodes.every((x) => x === finale || played(x))),
      checkIns: countCheckIns(saved.activity, now),
      checkedInToday: (saved.activity[today]?.length ?? 0) > 0,
      week: Array.from({ length: 7 }, (_, i) => {
        const d = shift(now, i - 6);
        return { key: dayKey(d), label: d.toLocaleDateString('en-US', { weekday: 'narrow' }), done: !!saved.activity[dayKey(d)]?.length };
      }),
      lessonDone: (id: string) => saved.lessons.includes(id),
      episodeBest: (id: string): number | undefined => saved.episodes[id],
      missionDone: (m: Mission) => saved.missions.includes(stampOf(m)),
      standing: (id: GuestId): Standing => {
        const s = score(id);
        return s >= STANDING.warmAt ? 'warm' : s >= STANDING.neutralAt ? 'neutral' : 'guarded';
      },
      finishLesson: (id: string) =>
        setSaved((s) => log({ ...s, lessons: s.lessons.includes(id) ? s.lessons : [...s.lessons, id] }, id)),
      finishEpisode: (id: string, mood: number) =>
        setSaved((s) => log({ ...s, episodes: { ...s.episodes, [id]: Math.max(mood, s.episodes[id] ?? -Infinity) } }, id)),
      toggleMission: (m: Mission) =>
        setSaved((s) => {
          const stamp = stampOf(m);
          if (!s.missions.includes(stamp)) return log({ ...s, missions: [...s.missions, stamp] }, stamp);
          const activity = Object.fromEntries(Object.entries(s.activity).map(([d, ids]) => [d, ids.filter((x) => x !== stamp)]));
          return { ...s, activity, missions: s.missions.filter((x) => x !== stamp) };
        }),
      reset: () => setSaved(EMPTY),
    };
  }, [saved, today]);
}

const Ctx = createContext<ReturnType<typeof useProgressValue> | null>(null);
export function ProgressProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useProgressValue()}>{children}</Ctx.Provider>;
}
export const useProgress = () => useContext(Ctx)!;
