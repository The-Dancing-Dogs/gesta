# Builder notes: salamis_480bc

Built 2026-11-28 from an unpublished working draft (not part of this repository). Facts not re-checked against the sources by the builder; every child-facing statement carries the draft's fact ID and only "read" / "read (extract)" facts are used (S11, S12 are "read (extract)", as in the draft).


Fact IDs in brackets or in the IDs column (for example A1, F12, H3) are the episode's fact list; each fact is shown with its status on the parent screen in the game.

## Claims, fact IDs, sources
Sources as in the draft: HDT (Herodotus 8, Rawlinson, Wikisource), AES (Aeschylus, Persians, Potter, MIT Classics), LIV (livius.org Salamis), W-Sal, W-Tri, W-Oly (English Wikipedia), OXR (Oxford, Physics of Rowing).

| Where in the episode | Claim | IDs | Source |
|---|---|---|---|
| Task 1 intro (BEFORE) | Marathon 490; Hellespont bridges 480; Thermopylae/Artemisium; fleet to Salamis, families evacuated, Athens taken; Eurybiades commands, Athens most ships under Themistocles; commanders argue | S1, S2, S4, S5, S6, S7, S8, S11 | W-Sal, HDT 8.40-8.44, LIV |
| Task 1 hints | ship counts; ram; attack from astern / outflanking; Greek ships heavier | S9, S18, S19, S20 | HDT, AES, W-Sal, W-Tri |
| Task 1 right | Themistocles' speech as reported | S10 | HDT 8.60 |
| Task 2 hints | Isthmus party, captains ready to leave; warning fleet would scatter; trireme day-long, ashore at night; at sea all night | S11, S12, S17, S15, S19 | HDT (extract), W-Tri, W-Sal |
| Task 2 right | message told by HDT and AES; exits closed at night, ships at sea all night; disputed whether it mattered | S14, S15 | HDT 8.75-8.76, AES, LIV |
| Science block (battle intro) | crew 200 / 170 rowers, three rows; origin disputed (Thucydides: Corinthians); 200 triremes from Laurion silver 483/482; free men; main warship to 4th c. BC; Olympias data; oar as lever | T1-T6 | W-Tri, W-Oly, W-Sal, OXR |
| Battle goal / events | Phoenicians on the Eleusis side, Ionians on the Piraeus side; Greeks first backed water; rear ships entangled; Aristides on Psyttaleia; at nightfall at least a third of the Persian ships defeated | S22, S21, S23, S24, S25 | HDT 8.84-8.95, W-Sal, LIV |
| Debrief (AFTER) | date range; order vs disorder; losses 40 / 200-300 ships; drowning (HDT); Xerxes back to Asia, Mardonius stays; 479 Athens retaken, Plataea, Mycale; Thrace, islands, Ionia, Delian League; Aeschylus fought, sources thin | S26, S23, S25, S27, S28, S31, S29, S30 | W-Sal, LIV, HDT |
| `needs` recaps | Greek cities with own ships, could ally (from S8 and the allied fleet); years BC arithmetic; source vs later account; number comparison; map squares; lever | S8, S9, T6 | curriculum file + draft facts; the recaps add no other historical claim |

## Game rules that differ from the sources (all marked in the text)
- Map width (3 squares narrows, 10 open sea), not to scale; no width read (hint 5, debrief).
- One token = about 80-100 ships; 4 Greek vs 7 Persian ship tokens (low end of the range S9).
- Greek ships HP 10 / move 1, Persian HP 8 / move 2: readings of "heavier" and "better sailing" (S20).
- Night message: Persian str -1 in rounds 1-3 (tiredness not in any source, S15).
- Crowding: on narrows and strait, a unit attacks at str -1 while more than 2 own units stand in the 8 cells around (S23 says cramped and fouled; the number is a game rule). Applies to both sides.
- Hoplite token crosses water ("in this game by boat").
- Win: all three narrows cells held at once for 5 consecutive rounds, or all Persian ships sunk; 8 rounds, then a loss.

## Departures from the draft
1. Aegina reserve starts at [3,1], not [4,1]: at [4,1] it would stand diagonal to the Greek centre [5,2] and put it under the crowding penalty from round 1, which contradicts S23 ("the Greeks fought in order"). It is still one step from the line.
2. Try-3 variant dropped (Aegina one cell further back on a third-try solve): `reward.fromVar` makes the unlock the chosen option, so the attempt number is not readable by `setup.when`. Engine lacks a second unlock per task. Solved on any try = same start.
3. `{label_line}` is not filled for choice variables by the engine (only slider `labels`); the reward text uses `{line}` (shows "L1"/"L2"/"L3", the button prefix), and the debrief uses three conditional place lines (L1, L2, L3) instead of one line with a placeholder.
4. No stage type for a plain text block: the science story is the battle stage's `intro`; the battle's own opening text (morning event, goal, scale, stat rules) is the battle `goal`. The round-1 morning event is therefore not in the reports line.
5. The parent screen has no field for "legend or disputed": those items are the last three entries of `choices`, prefixed "Legende oder umstritten:", and `choicesTitle` says so.
6. Greek tokens as three kinds (g_athens "A", g_sparta "S", g_aegina "Ae") with equal stats, so the names of the draft's start positions show on the board; lose = all three kinds eliminated.
7. Greek groups `line` and `aristides` carry `orders`: they only steer the computer when it plays the Greek side (test and balance); a child moves them by hand. The round-4 Aristides text is the `say` of the `aristides` order from turn 4 (fires at round 4 regardless of what the child does).
8. Crowd rule texts: added to `ui.help` and the terrain names, and "Gedränge" to debrief line 9 (draft line 9 named only tiredness).
9. Unit numbers: unchanged from the draft. The first balance run already sat inside the target band, so no tuning was done.
10. Task 1 failed: the tokens start at the last click; the balance player clicks L2 every time.

## Balance (computer on both sides, 50 seeds, `node test/run.js --balance salamis_480bc`)
```
BALANCE salamis_480bc, 50 seeds, all solved: win 30, partial 0, lose 20
BALANCE salamis_480bc, 50 seeds, none solved: win 0, partial 0, lose 50
BALANCE salamis_480bc, 50 seeds, where failed: win 0, partial 0, lose 50
BALANCE salamis_480bc, 50 seeds, message failed: win 22, partial 0, lose 28
```
All 30 + 22 wins are by the hold rule at round 5 (checked with a one-off probe script, not kept); crowding fires in every game. Task 2 costs 8 of 50 wins: visible, smaller than task 1.

## Grade estimates (`needs`)
| Item | Grade | Basis |
|---|---|---|
| Antiquity: Greeks, Athens, Sparta | 6 | curriculum row "Antiquity" (Gewi 5/6, Klasse 6; 5 or 6 by school) |
| Timeline, years BC | 5 | row "First contact with history" (Zeitfries, Gewi 5); "years BC" itself is not named: estimate |
| Sources vs later accounts | 5 | row "Working with historical sources" (5/6; took 5) |
| Comparing large numbers | 4 | Mathematik C (numbers to 1 million, Kl 3/4); "about twice" is not a named topic: estimate |
| Position on a map, counting squares | 4 | row "Compass directions and reading a map" (Mathe C, 3/4; took 4) |
| Force and lever | 6 | row "Lever" (NaWi 5/6, Klasse 6) |
`from: 6` = highest grade on the card.

## Crude
- Balance is AI against AI; the Greek AI follows scripted orders (stand in the narrows), a child will not.
- The science text is long (about 250 words) and sits above the battle board.
- With task 1 failed the battle is unwinnable for the AI (0/50); a human who rows back fast might do better. Not tested.

## Engine fix 2026-11-28 (not the builder)
Trireme text moved from the battle intro into story stage `trireme` (before the battle, 5 paragraphs + example); the battle now has no intro. The three "Legende oder umstritten" entries moved from `choices` to `parent.disputed`; `choicesTitle` restored. `{label_line}` now works for the choice variable; the texts still use `{line}` (not changed).
