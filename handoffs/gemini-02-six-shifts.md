# Brief for Gemini: six new shifts

You are the writer for Cordial, a people-skills practice app. Everything you need is in
this file.

## Goal

Friday has four shifts, but the other three acts have only two each. Write two new
shifts for each of Acts 2, 3 and 4.

- At least two of the six are Maya's. She has only one scene so far.
- Use at least one shift for each of Arthur, Evelyn and Leo.
- Each new shift practises a principle no existing shift uses.
- Don't reveal or rule out who the critic is. That is still being decided.

Already used: `admit-mistakes`, `begin-with-praise`, `dont-criticize`, `eager-want`, `feel-important`, `genuine-interest`, `good-listener`, `honest-appreciation`, `nobler-motives`.

## Output

Six JSON objects, one per shift, in **exactly** the format in the script guide below.
The last batch used a different format and had to be converted, so please follow the
example closely. Number them after the existing shifts: `act2-03-...`, `act2-04-...`,
`act3-03-...` and so on.

Every choice has three replies, and every reply has its own reaction.

After the JSON you may add one short **Concern** if you think something here is a mistake.

---

# Story notes

Facts the scripts must not contradict. New facts are proposed by the writer and
approved by the owner.

## Premise

The player is a new trainee at **The Grand Cordial**, a beloved, slightly fading
hotel. Barnaby, the head bellhop, is their mentor. A mystery critic is staying this
weekend and will decide the hotel's fate. Nobody knows who it is, so treating everyone
well is the point.

## Shape

| Act | When | Shifts so far |
| --- | --- | --- |
| 1 | Friday check-in | The wrong key (Arthur), Street noise (Evelyn), Spilled coffee (Leo), Missing florals (Maya) |
| 2 | Saturday morning | Pastries of 2004 (Arthur), The leather notebook (Julian) |
| 3 | Saturday afternoon | Missing towels (Evelyn), Peeling paint (Julian) |
| 4 | Sunday checkout | Brunch tags (Leo), The Brass Key Finale (Julian) |

## Cast

- **Barnaby:** head bellhop. Warm, witty, gently observant. Closes each shift with one
  sentence.
- **Arthur Pendelton, Room 214:** fussy regular. 22 springs at the hotel, always in 214
  for the morning light. His late wife and he took the corner table at breakfast. Misses
  the almond croissants of 2004.
- **Evelyn Vance, Suite 402:** stressed executive in town for a make-or-break pitch.
  Responds to calm and respect for her time.
- **Maya Lin, ballroom:** event planner running a last-minute rehearsal dinner after the
  original venue flooded. Afraid of letting people down.
- **Julian Brooks, Room 308:** skeptical travel writer with a leather notebook. In the
  finale he says he writes for The Meridian Review.
- **Leo, kitchen:** nervous rookie. Drops trays, grows with specific praise.

## Open

- **The critic.** Julian looks like the critic from his first scene, and then he is. The
  owner is deciding whether to change this.
- **Whose dinner is it?** Maya is the planner, but two lessons read as if it is her own
  family's dinner. Scripts should treat her as the planner until this is settled.

---

# Cordial script format

Output must be valid JSON only: no comments, no trailing commas.

## Episode rules

- One JSON object per file, saved as `src/content/episodes/<id>.json`.
- `id` looks like `act2-03-maya` and is unique.
- 1 to 2 minutes long: 1 or 2 setup lines, choice A, reaction, choice B, reaction, end.
- Give every choice 3 options: one strong, one flat, one that backfires. (1 or 2 will load, but play thin.) Order doesn't matter, the app shuffles them.
- Each option leads to its own reaction line. Don't repeat that reaction as the next line; go straight to the next choice, and make sure it makes sense after every reaction.
- `moodDelta`: 2 strong use of the principle, 1 decent, 0 polite but flat, -1 backfires.
- Every path must reach a node with `"type": "end"`.
- `expression` changes the guest's face from that line onward.
- Keep a line under about 120 characters and an option under about 60.
- `takeaway` is one sentence from Barnaby.
- `time` (like `"4:15 PM"`) and `minutes` are optional and print on the episode ticket.
- Leave out `draft`. It only marks sample content.

Guests: `arthur`, `evelyn`, `maya`, `julian`, `leo`. Other speakers: `barnaby`, `player`, `narrator`.
Expressions: `neutral`, `annoyed`, `surprised`, `warm`.
Backdrops: `lobby`, `breakfast`, `hallway`, `ballroom`, `kitchen`.
Acts: 1 Friday check-in, 2 Saturday morning, 3 Saturday afternoon, 4 Sunday checkout.

## Principle ids

| id | Principle | Guest |
| --- | --- | --- |
| `dont-criticize` | Don't criticize, condemn or complain | arthur |
| `honest-appreciation` | Give honest appreciation | leo |
| `eager-want` | Arouse an eager want | evelyn |
| `genuine-interest` | Become genuinely interested | julian |
| `smile` | Smile | everyone |
| `remember-names` | Remember names | everyone |
| `good-listener` | Be a good listener | arthur |
| `their-interests` | Talk in terms of their interests | julian |
| `feel-important` | Make them feel important | evelyn |
| `avoid-arguments` | Avoid arguments | evelyn |
| `respect-opinions` | Never say "you're wrong" | arthur |
| `admit-mistakes` | Admit mistakes quickly | maya |
| `begin-friendly` | Begin in a friendly way | evelyn |
| `yes-yes` | Get a "yes, yes" | evelyn |
| `let-them-talk` | Let them do the talking | arthur |
| `their-idea` | Let them feel the idea is theirs | maya |
| `their-view` | See their point of view | evelyn |
| `sympathize` | Be sympathetic to their desires | arthur |
| `nobler-motives` | Appeal to nobler motives | julian |
| `dramatize` | Dramatize your ideas | maya |
| `challenge` | Throw down a challenge | julian |
| `begin-with-praise` | Begin with praise | leo |
| `indirect-mistakes` | Call out mistakes indirectly | leo |
| `own-mistakes-first` | Talk about your own mistakes first | leo |
| `ask-dont-order` | Ask questions instead of giving orders | maya |
| `save-face` | Let them save face | maya |
| `praise-improvement` | Praise every improvement | leo |
| `fine-reputation` | Give a fine reputation to live up to | leo |
| `easy-to-fix` | Make the fault seem easy to fix | leo |
| `happy-to-act` | Make them happy to act | maya |

## Example episode 

```json
{
  "id": "act1-01-arthur",
  "act": 1,
  "order": 1,
  "title": "The wrong key",
  "guest": "arthur",
  "backdrop": "lobby",
  "time": "4:15 PM",
  "minutes": 2,
  "principle": "dont-criticize",
  "openingExpression": "annoyed",
  "start": "intro",
  "nodes": {
    "intro": {
      "type": "line",
      "speaker": "arthur",
      "expression": "annoyed",
      "text": "Twenty-two springs I've stayed in Room 214. And today? The desk hands me 216 like I'm a stranger.",
      "next": "intro-choice"
    },
    "intro-choice": {
      "type": "choice",
      "options": [
        {
          "text": "Housekeeping always mixes up Fridays.",
          "moodDelta": -1,
          "next": "intro-reply-1"
        },
        {
          "text": "You're right to want your usual room, Arthur. Let's get you a hot cup of tea while I check 214 myself.",
          "moodDelta": 1,
          "next": "intro-reply-2"
        },
        {
          "text": "Room 216 is technically identical.",
          "moodDelta": 0,
          "next": "intro-reply-3"
        }
      ]
    },
    "intro-reply-1": {
      "type": "line",
      "speaker": "arthur",
      "expression": "annoyed",
      "text": "Hmph. Not exactly reassuring.",
      "next": "beat2-choice"
    },
    "intro-reply-2": {
      "type": "line",
      "speaker": "arthur",
      "expression": "warm",
      "text": "Well... at least someone remembers how I take my afternoon.",
      "next": "beat2-choice"
    },
    "intro-reply-3": {
      "type": "line",
      "speaker": "arthur",
      "expression": "neutral",
      "text": "Technically isn't why I come back here.",
      "next": "beat2-choice"
    },
    "beat2-choice": {
      "type": "choice",
      "options": [
        {
          "text": "Sit tight, I'll yell if it's ready.",
          "moodDelta": -1,
          "next": "beat2-reply-1"
        },
        {
          "text": "Tell me—is it the morning light in 214 you love most?",
          "moodDelta": 1,
          "next": "beat2-reply-2"
        }
      ]
    },
    "beat2-reply-1": {
      "type": "line",
      "speaker": "arthur",
      "expression": "annoyed",
      "text": "Please don't.",
      "next": "end"
    },
    "beat2-reply-2": {
      "type": "line",
      "speaker": "arthur",
      "expression": "warm",
      "text": "Ha! Yes. That window gets the best sun.",
      "next": "end"
    },
    "end": {
      "type": "end"
    }
  },
  "takeaway": "Never trade blame for a bellhop's best trick: listen first, fix second."
}
```

## Lessons and missions

These are lists, so add new objects to the existing arrays in
`handbookLessons.json` and `missions.json`.
Mix the check types: `spot`, `rewrite` and `builder`, 2 or 3 per lesson. The full types:

```ts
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
```
