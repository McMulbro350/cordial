# Project

Read this first. It is the current truth about Cordial; chat histories are not.

## Goal

A phone-friendly web app that helps people learn and practise the ideas in *How to
Win Friends and Influence People*. It should be good enough to open every day.

## How it works

- **Handbook:** 30 short lessons, one per principle.
- **Guests:** story episodes ("shifts") at The Grand Cordial hotel. The player picks
  replies, and each guest's standing moves between guarded, neutral and warm. Acts open in
  order, and the finale waits for every other shift.
- **Missions:** small tasks to do with real people.
- **Check-Ins:** a daily streak. The first thing finished each day counts, and a
  missed day resets it.

## Where things stand

- App built and working: 30 lessons, 16 shifts (four per act), 9 missions, saved progress.
- Animated art in place for Barnaby, Arthur (calm and annoyed) and Evelyn. Maya, Julian
  and Leo have stitched badges.
- Painted rooms in place for the lobby, breakfast room, hallway and ballroom.
- Every choice has three replies: one strong, one flat, one that backfires.
- Every lesson has a single multiple-choice question. The app also supports
  "tap the phrase" and "build the sentence".

## Who does what

| Role | Who |
| --- | --- |
| Final say on story, art and direction | The owner |
| Coordination, code, briefs, these files | Claude |
| Scripts, lessons, missions | Gemini |
| Characters and scenes | ChatGPT |
| Format checks | `npm run check`, run by GitHub on every change |

## How work moves

1. Each task is one row in [TASKS.md](TASKS.md), with one owner: Gemini, ChatGPT, Claude
   or the project owner.
2. Its status says where it is: Ready, Working, Needs a decision, or Done.
3. Gemini and ChatGPT tasks have a matching file in `handoffs/` that contains
   everything they need.
4. Claude hands briefs over and collects results in the owner's browser, one task at a
   time, when the owner asks. Results can also be left in `inbox/`.
5. Claude checks the work, asks for at most two revisions, adds it to the app and
   marks the task done.

## Rules

- One owner per task, and at most three open tasks per AI.
- At most two revision rounds, then the task becomes "Needs a decision".
- Disagree by finishing the task as asked, then adding a **Concern**: the problem, the
  evidence, one alternative.
- Settled questions go in `DECISIONS.md` and are not reopened without new information.
- Never put keys, passwords or personal details in this repository. It is public.
