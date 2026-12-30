/**
 * THE CONTENT CONTRACT
 * Every JSON file in src/content follows these types. Give this file to
 * whoever (or whatever) is writing scripts. `npm run check` verifies the result.
 */

export type GuestId = 'arthur' | 'evelyn' | 'maya' | 'julian' | 'leo';
export type SpeakerId = GuestId | 'barnaby' | 'player' | 'narrator';
export type Expression = 'neutral' | 'annoyed' | 'surprised' | 'warm';
export type BackdropId = 'lobby' | 'breakfast' | 'hallway' | 'ballroom' | 'kitchen';
export type Standing = 'guarded' | 'neutral' | 'warm';
export type PartNumber = 1 | 2 | 3 | 4;
export type ActNumber = 1 | 2 | 3 | 4;

/** One of the book's 30 principles. `id` is the tag everything else refers to. */
export interface Principle {
  id: string;
  part: PartNumber;
  title: string;
}

export interface Part {
  number: PartNumber;
  title: string;
}

export interface Act {
  number: ActNumber;
  title: string;
  /** Optional. The N in "Shift 1 of N" until that many are written. */
  plannedShifts?: number;
}

export interface Guest {
  id: GuestId;
  name: string;
  role: string;
  location: string;
  /** Score before any episode is played. See STANDING in src/config.ts. */
  startingMood: number;
  principles: string[];
  /** Background for writers. Never shown in the app. */
  notes?: string;
}

/* ---------- Handbook ---------- */

/** A quote split into segments. The player taps the defensive one. */
export interface SpotCheck {
  type: 'spot';
  prompt: string;
  segments: { text: string; defensive?: boolean }[];
  explain: string;
}

/** Pick the diplomatic rewrite. Exactly one option is correct. */
export interface RewriteCheck {
  type: 'rewrite';
  prompt: string;
  /** Optional clumsy version to improve on, shown as a quote. */
  original?: string;
  options: { text: string; correct?: boolean; feedback: string }[];
}

/** Tap chips into order. `decoys` are extra chips that don't belong. */
export interface BuilderCheck {
  type: 'builder';
  prompt: string;
  answer: string[];
  decoys?: string[];
  explain: string;
}

export type Check = SpotCheck | RewriteCheck | BuilderCheck;

export interface HandbookLesson {
  id: string;
  principle: string;
  title: string;
  /** Framed pocket-manual card shown first. */
  summary: { lead: string; points: string[] };
  /** 1 to 3 checks. */
  checks: Check[];
  /** Barnaby's closing sentence. */
  signOff: string;
  draft?: boolean;
}

/* ---------- Guests ---------- */

export interface LineNode {
  type: 'line';
  speaker: SpeakerId;
  text: string;
  /** Swaps the guest's portrait from this line onward. */
  expression?: Expression;
  next: string;
}

export interface ChoiceOption {
  text: string;
  /** Usually -1, 0, +1 or +2. */
  moodDelta: number;
  next: string;
}

export interface ChoiceNode {
  type: 'choice';
  prompt?: string;
  /** 1 to 3 options. Aim for 3: one strong, one flat, one that backfires. */
  options: ChoiceOption[];
  /**
   * Optional, unused by the scripted game. Briefs an AI responder on what a
   * good typed reply achieves here, and where the story goes afterwards.
   */
  freeform?: { goal: string; next: string };
}

export interface EndNode {
  type: 'end';
}

export type DialogueNode = LineNode | ChoiceNode | EndNode;

export interface GuestEpisode {
  id: string;
  act: ActNumber;
  /** Position inside the act, starting at 1. */
  order: number;
  title: string;
  guest: GuestId;
  backdrop: BackdropId;
  /** Optional ticket details, e.g. "4:15 PM" and 2. */
  time?: string;
  minutes?: number;
  principle: string;
  openingExpression: Expression;
  start: string;
  nodes: Record<string, DialogueNode>;
  /** Barnaby's one-sentence debrief. */
  takeaway: string;
  draft?: boolean;
}

/* ---------- Missions ---------- */

export interface Mission {
  id: string;
  cadence: 'daily' | 'weekly';
  principle: string;
  title: string;
  detail?: string;
  draft?: boolean;
}

/** Barnaby's interface lines, kept out of the components. */
export interface BarnabyCopy {
  /** Tab headlines. \n starts a new stacked line; the last line is set in italics. */
  handbook: string;
  guests: string;
  missions: string;
  correct: string[];
  incorrect: string[];
}
