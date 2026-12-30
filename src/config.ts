import type { GuestId } from './types/content';

/** Tuning knobs. */

/**
 * 'daily': Check-Ins is a streak of days. Finishing anything counts for today, once.
 * 'every': each finished lesson, episode and mission adds one, and nothing resets.
 */
export const CHECK_IN_MODE: 'daily' | 'every' = 'daily';

/**
 * A guest's score = startingMood + their best result from each episode.
 * Raise `warmAt` as more episodes per guest are added.
 */
export const STANDING = { neutralAt: 0, warmAt: 2 };

/** How many missions show at once. Longer lists rotate by day or week. */
export const MISSIONS_SHOWN = { daily: 2, weekly: 1 };

/**
 * Idle sprites, per guest. `frame` is how long each blink frame shows (ms),
 * `tilt` is the sway in degrees each way. Anyone unlisted uses IDLE_DEFAULT.
 */
export const IDLE_DEFAULT = { frame: 160, tilt: 0.5 };
export const IDLE: Partial<Record<GuestId | 'barnaby', typeof IDLE_DEFAULT>> = {
  arthur: { frame: 160, tilt: 0.5 },
  evelyn: { frame: 150, tilt: 0.4 },
  barnaby: { frame: 170, tilt: 0.4 },
};
