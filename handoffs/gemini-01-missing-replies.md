# Brief for Gemini: missing replies

You are the writer for Cordial, a people-skills practice app. Everything you need is in
this file. Please answer with JSON only.

## Goal

16 moments in the story give the player only one or two replies, so there is nothing to
choose. Write 24 new replies so that every moment has three.

## What makes a good set of three

- One strong reply uses the principle well (`moodDelta` 1).
- One flat reply is polite but misses the chance (`moodDelta` 0).
- One backfires in a way a real person might actually say (`moodDelta` -1).

Look at which kinds already exist, and add the ones that are missing. A wrong reply
should be tempting, not cartoonishly rude. Keep replies under about 90 characters and
similar in length, so the longest isn't always the right one.

Each new reply needs the guest's own reaction to it. The story then continues to the
next moment, so the reaction must not close the conversation.

## Must not change

- Every existing line and reply
- The facts in the story notes below

## Output

One JSON array with one object per moment, using the exact `episode` and `choice` values:

```json
[
  {
    "episode": "act2-01-arthur",
    "choice": "intro-choice",
    "add": [
      { "text": "...", "moodDelta": 0, "expression": "neutral", "reaction": "..." }
    ]
  }
]
```

`expression` is one of `neutral`, `warm`, `surprised`, `annoyed`.

After the JSON you may add one short **Concern** if you think something here is a mistake.

## The moments

### The wrong key (Arthur)

- episode: `act1-01-arthur`
- choice: `beat2-choice`
- principle: Don't criticize, condemn or complain
- just said, one of these depending on the path:
    - "Hmph. Not exactly reassuring."
    - "Well... at least someone remembers how I take my afternoon."
    - "Technically isn't why I come back here."
- **write 1 more.** Already there:
    - (-1) "Sit tight, I'll yell if it's ready." → "Please don't."
    - (+1) "Tell me—is it the morning light in 214 you love most?" → "Ha! Yes. That window gets the best sun."

### Street noise (Evelyn)

- episode: `act1-02-evelyn`
- choice: `beat2-choice`
- principle: Arouse an eager want
- just said, one of these depending on the path:
    - "Dead quiet? Show me the key."
    - "I don't care about your schedule."
    - "Fine. Just make it fast."
- **write 1 more.** Already there:
    - (+1) "Want me to bring your luggage straight up while you dial in?" → "You just saved my afternoon."
    - (+0) "The elevator is right over there." → "Got it."

### Spilled coffee (Leo)

- episode: `act1-03-leo`
- choice: `beat2-choice`
- principle: Give honest appreciation
- just said, one of these depending on the path:
    - "Really? I thought I ruined Friday."
    - "Yes... sorry."
    - "Okay, grabbing the mop."
- **write 1 more.** Already there:
    - (+1) "Grab the sign, I'll hold the corner. Easy fix." → "Thanks! I've got it steady."
    - (-1) "Don't drop the next pot." → "I won't..."

### Missing florals (Maya)

- episode: `act1-04-maya`
- choice: `beat2-choice`
- principle: Admit mistakes quickly
- just said, one of these depending on the path:
    - "Okay... okay, thank you for not panicking too."
    - "Not helpful right now!"
    - "Yes, on my clipboard."
- **write 2 more.** Already there:
    - (+1) "While they drive over, what's one detail that matters most to you first?" → "The head table candles. Definitely."

### Pastries of 2004 (Arthur)

- episode: `act2-01-arthur`
- choice: `intro-choice`
- principle: Be a good listener
- just said, one of these depending on the path:
    - "These croissants are fine, I suppose. Not like the little almond ones they baked here in 2004."
- **write 1 more.** Already there:
    - (+1) "Tell me about those morning breakfasts back then, Arthur." → "My late wife and I used to grab the corner table before anyone else woke up."
    - (-1) "Our new bakery is rated four stars online." → "Stars aren't almond croissants."

### Pastries of 2004 (Arthur)

- episode: `act2-01-arthur`
- choice: `beat2-choice`
- principle: Be a good listener
- just said, one of these depending on the path:
    - "My late wife and I used to grab the corner table before anyone else woke up."
- **write 2 more.** Already there:
    - (+1) "That sounds like a wonderful tradition. I'd love to save you that corner table tomorrow." → "I'd... really appreciate that."

### The leather notebook (Julian)

- episode: `act2-02-julian`
- choice: `intro-choice`
- principle: Become genuinely interested
- just said, one of these depending on the path:
    - "Morning. Just taking a few notes on the tilework before the rush."
- **write 1 more.** Already there:
    - (+1) "I noticed your notebook—what kind of details catch your eye first in an old hotel?" → "Ha, usually the things people forget to polish. The brass rails tell the truth."
    - (-1) "Are you the mystery critic everyone's whispering about?" → "Bit direct for breakfast, isn't it?"

### The leather notebook (Julian)

- episode: `act2-02-julian`
- choice: `beat2-choice`
- principle: Become genuinely interested
- just said, one of these depending on the path:
    - "Ha, usually the things people forget to polish. The brass rails tell the truth."
    - "Bit direct for breakfast, isn't it?"
- **write 2 more.** Already there:
    - (+1) "There's a tiny 1940s diner two blocks east with original booths if you're hunting local gems." → "Now that's a tip worth writing down."

### Missing towels (Evelyn)

- episode: `act3-01-evelyn`
- choice: `intro-choice`
- principle: Admit mistakes quickly
- just said, one of these depending on the path:
    - "I requested extra towels an hour ago—still nothing."
- **write 1 more.** Already there:
    - (+1) "That's completely on me, Evelyn—I missed logging it earlier. I'm bringing a fresh stack up right now." → "...Thank you for not making an excuse. Really."
    - (-1) "The laundry team must be backed up." → "I've heard that already."

### Missing towels (Evelyn)

- episode: `act3-01-evelyn`
- choice: `beat2-choice`
- principle: Admit mistakes quickly
- just said, one of these depending on the path:
    - "...Thank you for not making an excuse. Really."
    - "I've heard that already."
- **write 2 more.** Already there:
    - (+1) "Anything else to make your prep easier before 3 PM?" → "No, you've got it handled."

### Peeling paint (Julian)

- episode: `act3-02-julian`
- choice: `intro-choice`
- principle: Appeal to nobler motives
- just said, one of these depending on the path:
    - "Charming place, though the hallway molding could use a fresh coat. Hard times?"
- **write 1 more.** Already there:
    - (+1) "Honestly, we put our budget into keeping the staff and regulars cared for while restoring room by room. You seem like someone who notices heart over gloss." → "Fair answer. Most places just hide behind wallpaper."
    - (-1) "Please don't put that in your article." → "Relax, I wasn't going to."

### Peeling paint (Julian)

- episode: `act3-02-julian`
- choice: `beat2-choice`
- principle: Appeal to nobler motives
- just said, one of these depending on the path:
    - "Fair answer. Most places just hide behind wallpaper."
    - "Relax, I wasn't going to."
- **write 2 more.** Already there:
    - (+1) "Stick around for tonight's dinner—you'll see why guests keep coming back." → "Challenge accepted."

### Brunch tags (Leo)

- episode: `act4-01-leo`
- choice: `intro-choice`
- principle: Begin with praise
- just said, one of these depending on the path:
    - "Oh no—I plated the farewell brunch and forgot the gluten-free tags!"
- **write 1 more.** Already there:
    - (+1) "The table layout looks super sharp, Leo! And adding the little cards is a two-minute tweak—let's knock it out together." → "Okay, I can handle that. Thanks for catching it nicely."
    - (-1) "You really need to stop forgetting steps." → "Sorry..."

### Brunch tags (Leo)

- episode: `act4-01-leo`
- choice: `beat2-choice`
- principle: Begin with praise
- just said, one of these depending on the path:
    - "Okay, I can handle that. Thanks for catching it nicely."
    - "Sorry..."
- **write 2 more.** Already there:
    - (+1) "I trust your eye on the pass—you've got this brunch humming." → "Watch me nail it."

### The Brass Key Finale (Julian)

- episode: `act4-02-julian`
- choice: `intro-choice`
- principle: Make them feel important
- just said, one of these depending on the path:
    - "Checkout time. Before you ask—yes, I'm the travel writer from The Meridian Review. And I saw how you treated everyone, not just me."
- **write 2 more.** Already there:
    - (+1) "Every guest deserves a warm welcome, critic or not. Thank you for really seeing our team, Julian." → "That's the story I'm writing. See you next spring."

### The Brass Key Finale (Julian)

- episode: `act4-02-julian`
- choice: `beat2-choice`
- principle: Make them feel important
- just said, one of these depending on the path:
    - "That's the story I'm writing. See you next spring."
- **write 2 more.** Already there:
    - (+1) "Take care, Julian—safe travels home!" → "You too."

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
