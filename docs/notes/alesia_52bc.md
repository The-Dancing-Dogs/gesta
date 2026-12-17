# Notes: alesia_52bc (Alesia, 52 BC; side played: Rome)

Built 28.11.2026 from an unpublished working draft (not part of this repository). Data only, no functions in the file. No historical statement outside the draft's fact table; fact IDs as in the draft (shown on the parent screen).


Fact IDs in brackets or in the IDs column (for example A1, F12, H3) are the episode's fact list; each fact is shown with its status on the parent screen in the game.

## Claims, fact IDs, sources
Sources (codes as in the draft): C7F = Caesar BG 7.63-74, C7G = Caesar BG 7.75-90 (Loeb, Edwards 1917, LacusCurtius); D40 = Cassius Dio 40.40-41 (Loeb, Cary, LacusCurtius); W = en.wikipedia "Battle of Alesia" (first 100,000 chars); U = Encyclopaedia Universalis "Alésia" (Reddé, partly paywalled); S-94 = search snippet only.

| Where | Claim | IDs | Source |
|---|---|---|---|
| Task 1 intro (BEFORE) | coalition winter 53/52; Gergovia failed; withdrawal to Alesia, Mandubii, hill; horsemen sent out at night; account by Caesar, the Roman commander | F30, F31, F1, F2, F32, F5, F41 | W; C7F 7.68, 7.69, 7.71 |
| H1.1-H1.5 | 30 days' corn; horsemen fetch help; 80,000; inner line 11 mi, 23 forts; ring = about 3 x width | F6, F5, F7, F3, G1 | C7F 7.69-7.71; W (km); G1 maths |
| Task 1 right / science block | outer line 14 mi (~21 km); digs 1861-65, 1991-97; traps found; lines not continuous; towers 15-17 m | F11, F3, F34, F35, F36, F9, G1 | C7F 7.74; W; U |
| H2.1-H2.4, task 2 right | 30 days and a bit; relief 8,000 + ~250,000; no need to go out; fodder; Caesar ordered 30 days | F6, F5, F13, F12 | C7F 7.71, 7.74; C7G 7.76 |
| H3.1-H3.4, task 3 right | ditches, 12-ft rampart, traps; northern hill not taken in, camp on slope; slope unfavourable to Caesar's men; plain 3 mi | F8, F9, F10, F19, F22, F2 | C7F 7.69, 7.72, 7.73; C7G 7.83, 7.85 |
| Battle events | Commius' hill; cavalry battle noon-sunset; midnight attack; 60,000 under Vercassivellaunus; sortie with hurdles, poles, hooks; cavalry round the outside | F16, F17, F18, F20, F21, F24 | C7G 7.79-7.87 |
| Debrief | Labienus, fresh troops, cavalry round; flight, Sedulius, Vercassivellaunus, 74 standards, "few returned"; army sizes with ranges; Mandubii sent out, Dio on their death; account by the winning commander; surrender; prisoners; thanksgiving; Vercingetorix's end; provinces 27 BC; Rubicon 49, civil war to 45 | F23, F24, F26, F7, F13, F37, F14, F15, F41, F27, F28, F29, F38, F39, F40 | C7G 7.87-7.90; D40 40.40-41; W |
| Game rule text | the besieged had used up their corn | F46 | C7G 7.77 |

Losses: no total of dead is given; the debrief gives army sizes with ranges and Caesar's words (draft "Does not fit" 1). F42 (ambiguous infobox casualties) is on the parent screen marked "not used".

## Game rules that differ from the sources (all marked in the texts "In diesem Spiel ... In den Quellen ...")
- Rings are squares, a token stands for many thousands, a round is a stage of the fighting.
- The relief army cannot enter the outer line; it gets in only through the camp cells. Sources: crossed at the northern camp [F23]; other places not said.
- Lose rule (fallback, see below): a relief token standing on a cell between the two lines at the end of a round.
- Task 1 unlock `lines`: positions of the two "outer" legions, trap pits harmful only at `lines` > 0, and legion hit points 8 / 10 / 12 (kindMods). Sources: no such thing.
- Task 2 unlock `food` = 0: legions and cohorts strength minus 2 from round 5. Sources: no hunger reported in the Roman army. Town strength minus 1 from round 4 always [F46].
- Task 3 unlock `weak`: reserve and cavalry placed before the attack. Sources: sent during the attack [F23, F24].
- Night round 4: horsemen do not move. Sources: the chapters read say nothing on it.
- Town holds without attacking until round 5, then sorties to two inner-line cells.
- The Roman groups carry `orders` (hold; reserve and cavalry advance on the northern attackers). They only script the player-side AI in the test/balance; a human player moves freely.

## Fallbacks taken (engine lacks it or it would need a patch)
1. `end.ring` works only after an `end.linkup` (engine/core.js checkRing). No link-up exists here. Fallback: `lose: { type: 'hold', side: 'enemy', cells: the 8 corridor cells between the lines, rounds: 1 }`. Consequence: the rule is "no relief token between the lines", not the draft's "no relief token next to a town token". Town units never enter the corridor (their only goal cells are inner-line cells), so only relief tokens can trigger it.
2. Win by eliminating every relief token was dropped: the relief enters on round 2, and an `eliminate` win is checked before it arrives (it would win at the first attack in round 1). Win = turn limit only.
3. Draft's turn-6 event with a condition (`orders.say` has no `when`): shown unconditionally, reworded so it is true either way ("if your horsemen stand outside the line ...").
4. The town's draft `advance` + `sortie`: `sortie` exists only on `hold` entries; the town uses a plain `advance` to (3,3), (4,3).
5. Science block: no stage type for a text block. It is the second part of task 1's reward text (shown after task 1), separated by "■". One paragraph, no line breaks.
6. Parent screen has no "legend or disputed" section: those items are appended to the `age` list, each starting "Umstritten / Disputed / Discusso" or "Legende"; `ageTitle` names both.
7. Trap harm uses `harmCells` (with `when: lines gt 0`) rather than terrain `harm`, so task 1 can switch it.

## Departures from the draft
- Numbers: `g_verc` str 6 -> 9, hp 14 -> 17; `r_leg` base hp 12 -> 8 plus 2 per `lines` level (12 at full solve = draft); food penalty -1 -> -2; `lines` 1 positions (2,4),(6,4) -> (2,4),(6,5); `lines` 0 positions (3,4),(6,4) -> (3,5),(6,5) (south half of the inner line, away from the north). Reason: balance (below).
- H3.3 in Caesar's own form [F22] (draft "Does not fit" 3); task 3 gave-up text adapted to match it.
- H3.1 cites [F8, F9, F10] (the draft gave [F8, F10]; the 12-ft rampart is F9).
- Science block: draft "nicht überall durchgehend waren, wie Caesar schreibt" reads as if Caesar said so; F36 says the opposite ("not continuous as Caesar claims"). Written "anders als Caesar schreibt / unlike what Caesar writes / diversamente da quanto scrive Cesare".
- Pick map of task 3: the camp terrain is named "Äußere Linie, Lager" (not "Lager am Hang"), drawn in the same colour as the outer line; option N reads "das Lager im Norden". The hill cells still show as "Hügel" north of the camp (the hint names it anyway).
- Battle goal and debrief lose line say "between the lines" (fallback 1). Unit `g_cav` letter G added to the list of relief tokens in the intro.
- Choice 1 on the parent screen: "published in Rome while he was in office" is not in the fact table; replaced by F29's wording (thanksgiving when the despatches were published).
- Mandubii line kept in the child's debrief and on the parent screen, as drafted. Open for review.

## Balance (`node test/run.js --balance alesia_52bc`, computer on both sides, 50 seeds)
all solved 34 win / 16 lose (68 %); none solved 0 / 50; lines failed 7 / 43; food failed 25 / 25; weak failed 0 / 50.
Task 1's cost was nil with the draft numbers (50/50 wins when failed): the outer legions never meet the decisive northern attack. Strengthened with `kindMods` (legion hit points by `lines`) and the conditional trap harm. All losses fall in rounds 6-7 at the northern camp; the western and eastern fronts never decide. Balance is AI-vs-AI with scripted Roman orders; not played by a human.

## Grades on the `needs` card (from an unpublished curriculum-level table compiled by an AI agent (not part of this repository))
- Gewi 5, timeline BC: row "First contact with history" (Orientierung in Raum und Zeit, Zeitfries), Kl 5. "v. Chr." itself not named in the row: estimate.
- Gewi 6, antiquity / Roman Empire: row "Antiquity", Kl 6 (5 or 6 by school).
- Gewi 5, sources: row "Working with historical sources", 5/6; taken as 5 (estimate within the range).
- Mathe 7, circle length and pi: row "Circumference of a circle and pi", 7/8 (level E); taken as 7, the lower end. The task needs only "wider ring is longer", which the hint gives.
- Mathe 4, compass directions on a map: row "Compass directions and reading a map", 3/4 (Karte); taken as 4.
- `from` = 7.
The recaps contain no historical claim beyond the fact table (52 BC, Caesar, "Gauls" as the Roman name: F30, F41, draft choice 4).

## Engine fix 2026-11-28 (not the builder)
Ring text moved from task 1's reward (after the square) into story stage `ring` (after task 1, 4 paragraphs + example). The seven legend/disputed entries (age[5..11], including place and date) moved from `age` to `parent.disputed`; `ageTitle` restored. `orders.say` now takes `when`; the round-6 event was not changed back (draft text not used here).
