# Notes: adrianople_378 (builder, 28.11.2026)

Source of every child text: an unpublished working draft (not part of this repository). No historical statement outside its fact table. Facts checked by the draft agent on 28.11.2026 against the sources listed there; not re-fetched by the builder (no network in this job).


Fact IDs in brackets or in the IDs column (for example A1, F12, H3) are the episode's fact list; each fact is shown with its status on the parent screen in the game.

Source keys used below:
- A31: Ammianus Marcellinus, Book 31, Rolfe translation (LacusCurtius), https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/31*.html (numbers after the key are chapter.section)
- SOC: Socrates Scholasticus, Ecclesiastical History, Book 4, chs. 34 and 38 (New Advent), https://www.newadvent.org/fathers/26014.htm
- W-Adr: https://en.wikipedia.org/wiki/Battle_of_Adrianople
- W-GW: https://en.wikipedia.org/wiki/Gothic_War_(376%E2%80%93382)
- W-Per: https://en.wikipedia.org/wiki/Perspiration
- W-Deh: https://en.wikipedia.org/wiki/Dehydration
- W-SG: https://en.wikipedia.org/wiki/Sweat_gland
- W-Edi: https://en.wikipedia.org/wiki/Edirne (climate table)

## Claims used, with fact IDs and sources
| Where | Claim | IDs | Source (draft keys) |
|---|---|---|---|
| t1 intro (BEFORE) | 376 entry, flight from the Huns, Valens allowed it; hunger, food sold, rising; Valens from the east, Gratian's message; Valens did not want to wait | A3-A7 | W-GW, W-Adr, SOC 4.34, A31 12.4-7 |
| t1 intro | 9 Aug 378, Adrianople, today Edirne; wagon circle with families; Romans arrive in the afternoon | A1, A2, A9, A10 | A31 12.10-11, SOC 4.38, W-Adr |
| t1 hints | horsemen under Alatheus and Saphrax away; scouts saw ~10,000; march since dawn, hot, after noon; families in the circle; earlier envoy for land and peace | A11, A8, A9, A10, A38 | A31 12.3, 12.8-13 |
| t1 reward text | Ammianus: the Goths delayed on purpose; labelled as a Roman writer's view of Gothic intent | A12 | A31 12.13 |
| t2 hints | fires fed with wood and dry fuel on the plain; dry throats; sweat cools, 2-4 l per hour | A13, S1, S2 | A31 12.13, W-Per |
| t3 intro (science story) | sweat cools; 2-4 l/h; children sweat less; 1-2 % and 5-8 % water loss; Malpighi pores, Purkyně 1833; ~370 glands per cm²; drink to thirst; Edirne August 33 / almost 42 °C; stirrups legend | S1-S7, A32 | W-Per, W-Deh, W-SG, W-Edi, W-Adr |
| t3 hints | left wing late and scattered, reached the wagons; foot open once the horse is gone; foot too crowded; baggage left in the city | A18, A17, A19, A9 | A31 12.11, 13.1-3 |
| battle events | talks and hostages, Richomeres; archers and targeteers under Bacurius and Cassio fall back; left wing arrives late; horsemen return with Alans | A12, A14, A15, A18, A16 | A31 12.11-17 |
| weather row | heat, fires; sun, hunger and thirst | A13, A20 | A31 12.13, 13.7 |
| debrief (AFTER) | date and place; horse routed, foot exposed and crowded, fighting into the night; Valens died, body not found, two accounts; Trajanus, Sebastianus, 35 tribunes; "barely a third escaped", 10,000-15,000 or 20,000 dead, about two thirds; no Gothic figure; army sizes 12,000-15,000 / 15,000-30,000; failed siege of Adrianople; Theodosius 19 Jan 379; peace 3 Oct 382; Ammianus "our army" | A1, A2, A16, A17, A19, A21-A26, A28-A30, A35 | A31, W-Adr, W-GW |

## Game rules that differ from the sources (all marked in the texts)
- The child decides the delay (t1), the place of the fires (t2) and the entry side of the horsemen (t3). Sources: Ammianus states the delay as Gothic intent (A12), names the plain but no place for the fires, gives no entry side (A16, A17).
- Compass directions: Romans from the west, left wing in the north. Sources give no compass directions.
- One round = half an hour to an hour; one token = many people. Sources: afternoon into night (A9, A21).
- Fires: Roman tokens on or next to the fire zone lose 1 hit point per round (rounds 1-4 at level 2, 1-3 at level 1; was 1-5 until the balance pass of 28.11.2026). Sources: heat and dry throats (A13), no numbers.
- Heat rounds 4-7: Roman tokens -1 strength. Sources: sun, hunger, thirst wore them down (A20).
- Talks: Roman foot and right-wing horse hold without attacking in rounds 1-2 (level 2) or round 1 (level 1). Sources: hostage talks stalled the Romans (A12, A14); no duration.
- Win when no Roman horse is left; lose when a Roman token holds a wagon square for 2 rounds or no Gothic foot is left; draw at nightfall after round 8. Sources: horse routed first, then the foot defeated, fighting until night (A17, A19, A21).

## Departures from the draft
- Numbers (tuned; draft numbers were unplayed): `g_cav` move 3 -> 2 (with 3 the wrong entry M was as good as N: t3 failed won 50/50); `r_horseR` hp 8 -> 10; `r_horseL` hp 8 -> 10 (all solved won 46/50 before). All other numbers as drafted. Archers got `accuracy: 0.6` (draft gives range 2, no accuracy).
- Talks pause: done with separate order groups per `delay` value (`foot2/foot1/foot0`, `right2/right1/right0`, set-up entries with `when`), each starting with `hold, attack: false`, instead of the draft's `turnMods` move 0. Reason: `minOneStep` (needed so move-1 units can enter cost-2 wagons) would let move-0 units still step. The round-1 talks event is the `say` of the hold order, so it shows only when `delay` > 0, as drafted.
- Heat -1 strength: `turnMods` (add -1, rounds 4-7) instead of weather `kinds`, because weather `kinds` sets an absolute value, not a change. The weather row text is as drafted.
- Task 3 on failure: `reward.fromVar` makes the last chosen option the unlock. The draft says "failed -> cells e". With the test's wrong answer (M) that is the case; a child who fails with S last enters at s. Explain text says "the place you chose last counts".
- Science story: the engine has no story field. It is the first block of task 3's `intro` (after task 2, before the battle, as drafted), headed "Wissen: Körperwärme und Wasser". It is one paragraph, not five.
- BEFORE and the second intro line are joined in task 1's intro (one text field).
- Added (not in the draft, built only from the draft's "why it follows" lines): `gaveUp` feedback for each task; a short `intro` for task 2 ("The Romans form up on the plain west of your wagons"; a game-map statement, west is the game's direction); debrief lines for `delay` 0, `fire` 0, t3 failed, and a loss by no Gothic foot left, each stated as "In this game".
- Option order in the choice lists puts a wrong option first (t2: I, P, E; t3: M, N, S) so the test's "first wrong option" equals the draft's failure case for t3 (M -> cells e).
- Lose hold cells: all 12 W cells; `side: 'enemy'`, `rounds: 2`. The draft's "check that hold accepts the enemy side" holds: the engine supports it.
- Parent screen has no own field for "legend or disputed"; those items are the last four entries of the choices list, with the title naming both.
- Losses as numbers with ranges, no comment; win text "The Roman horsemen have left the field.", no "Victory".

## Grade estimates for `needs` (from an unpublished curriculum-level table compiled by an AI agent (not part of this repository))
- Antiquity, Roman Empire: Gewi 5/6, row "Antiquity" -> 6 (row: Kl 5 or 6 by school).
- Sources, who wrote it: Gewi 5/6, row "Working with historical sources" -> 6 (source vs account Niveau C; perspective is 7/8 there). Estimate: I took 6 for "who writes, for which side"; the row's "Perspektive" sits in 7/8, so a strict reading would give 7.
- Body temperature and sweating: NaWi 5/6, row "Heat, body temperature, sweating" -> 6.
- Position on a map, compass directions: Mathe C (Kl 3/4) for map position -> 4; compass with a Kompass is NaWi 5/6. Estimate: 4.
- Fractions, one third / two thirds: Mathe D, row "Fractions" -> 6 (5/6).
- Not in the card: percent (the story's "1 to 2 percent" is Mathe 7 by the file) because the tasks do not need it.
- `from: 6`.

## What is crude
- Balance is AI against AI only. The player AI walks the Gothic foot out of the wagons; a child may play very differently.
- The Roman right wing goes to the nearest Gothic foot; there is no formation, so "foot too crowded" (A19) has no game effect (tag `crowded` is unused).
- Nine set-up entries for the horsemen (3 delays x 3 entries); clumsy but data only.

## Engine fix 2026-11-28 (not the builder)
Sweat text moved from task 3's intro into story stage `sweat` (before task 3, 5 paragraphs + example; the example now shows after the legend paragraph). Four legend/disputed entries moved from `choices` to `parent.disputed`; `choicesTitle` restored. Note: the engine's new way round blockers changes this episode's balance a lot (t3 failed: win 21 -> 48), so task 3 now hardly costs; numbers not touched.

## Balance pass 28.11.2026 (data only, after the engine's way round blockers)
Changed: `r_horseR` hp 10 -> 11; fire at level 2 `toTurn` 5 -> 4 (t2 reward text "rounds 1 to 5" -> "1 to 4" in de, en, it); entry cells of the three strike-M horsemen entries reordered [9,2],[9,3],[9,4],[9,5],[9,6] -> [9,5],[9,4],[9,6],[9,3],[9,2] (same set as option M, so the pick map is unchanged; the first three free cells are used). Not changed: entry rounds (3/4/6), orders, end rules, unit counts.
Fragile: t3 failed swings between 3 and 49 wins with the order of those entry cells alone (greedy AI); delay 0 with horsemen in round 7 instead of 6 drops t1 failed to 2 wins, so the round stays 6.
Before (engine fix, untuned): all solved win 47, lose 2, draw 1; none solved lose 50; t1 failed win 39, lose 11; t2 failed win 15, lose 24, draw 11; t3 failed win 48, lose 2.
After (`node test/run.js --balance adrianople_378`):
```
BALANCE adrianople_378, 50 seeds, all solved: win 37, partial 0, lose 10, draw 3
BALANCE adrianople_378, 50 seeds, none solved: win 0, partial 0, lose 50
BALANCE adrianople_378, 50 seeds, t1 failed: win 19, partial 0, lose 31
BALANCE adrianople_378, 50 seeds, t2 failed: win 13, partial 0, lose 25, draw 12
BALANCE adrianople_378, 50 seeds, t3 failed: win 27, partial 0, lose 14, draw 9
```
