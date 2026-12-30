# Brief for Gemini: the critic is Arthur

You are the writer for Cordial, a people-skills practice app.

## Decision

The mystery critic is **Arthur Pendelton**, not Julian. Julian stays an obvious suspect
and is truly only a travel writer.

Why it works: Arthur has complained about the hotel for 22 springs. He is the last person
anyone suspects, and he remembers exactly who was kind to him.

## Task 1: a new finale

Replace the last shift. It must:

- star Arthur in the lobby at Sunday checkout
- open with a believable reveal in his own voice: fussy, dry, secretly tender
- say why he does it, without a long speech
- refer to being listened to this weekend, in a way that is true however the player did
- end with the player earning the brass Grand Cordial Key, given in Barnaby's takeaway
- practise the principle `feel-important` (make people feel important, sincerely)

Two choices, three replies each: one strong (`moodDelta` 1), one flat (0), one that
backfires (-1). Each reply has its own reaction. Lines under 130 characters, replies under
80. The reaction to a bad reply can be prickly, but the hotel is still saved: the critic
judged the whole weekend, not one sentence.

## Task 2: a goodbye for Julian

His old finale is gone, so write one short Sunday shift, set in the lobby at 11:10 AM, that
clears him without naming the critic. He admits everyone kept asking if he was the critic,
and he found it funny. Principle: `challenge` (throw down a challenge). Same rules.

## Facts to respect

- Arthur: Room 214, 22 springs, late wife, corner table, almond croissants of 2004, loves
  the morning light in 214.
- Julian: Room 308, leather notebook, writes for The Meridian Review. It is a travel
  magazine, and he is writing about old hotels, not judging this one.
- Barnaby is the head bellhop and the player's mentor.

## Output

One code block with a JSON array of exactly two objects, in this shape:

```json
[
  {
    "id": "act4-06-arthur",
    "title": "...",
    "opening": { "expression": "neutral", "text": "..." },
    "choice1": [
      { "text": "...", "moodDelta": 1, "expression": "warm", "reaction": "..." },
      { "text": "...", "moodDelta": 0, "expression": "neutral", "reaction": "..." },
      { "text": "...", "moodDelta": -1, "expression": "annoyed", "reaction": "..." }
    ],
    "choice2": [ "three more in the same shape" ],
    "takeaway": "Barnaby's one sentence"
  },
  { "id": "act4-05-julian", "...": "same shape" }
]
```

`expression` is one of `neutral`, `warm`, `surprised`, `annoyed`. The second choice follows
every reaction to the first, so it has to make sense after all three.
