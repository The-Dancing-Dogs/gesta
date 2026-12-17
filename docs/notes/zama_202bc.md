# Notes: zama_202bc (builder, 28.11.2026)

Source of every child-facing statement: an unpublished working draft (not part of this repository), fact table Z01-Z38. No statement outside that table was added.
Sources (from the draft): P15 Polybius 15 (Paton, LacusCurtius); L30 Livy 30 (Roberts, Wikisource); W-Zam, W-NAE (Wikipedia en); E-Zam (EBSCO, Buller 2022); RSPCA fireworks page. Facts checked by the draft's AI agent on 28.11.2026; this builder did not re-read any source (no network).


Fact IDs in brackets or in the IDs column (for example A1, F12, H3) are the episode's fact list; each fact is shown with its status on the parent screen in the game.

## Claims in the child texts, by place
| Where | Fact IDs | Source |
|---|---|---|
| Task 1 intro (BEFORE + role line) | Z21, Z20, Z01, Z19, Z05, Z02 | W-NAE; W-Zam; P15 15.5.3, 15.5.12-13, 15.6.3; L30 30.30 |
| Task 1 hints, feedback, reward | Z07, Z16, Z06, Z09 | P15 15.11.1, 15.16, 15.9.6-10, 15.12.1-4; L30 30.33 |
| Task 2 hints, feedback | Z16, Z22, Z27, Z12, Z09 | P15 15.16; W-Zam; RSPCA; P15 15.14.2-3, 15.12 |
| Science story (task 2 reward block) | Z23, Z24, Z27 | W-NAE; W-Zam; RSPCA |
| Battle intro, goal, events | Z07, Z08, Z06, Z13, Z09, Z11, Z10, Z12 | P15 15.11-15.14; L30 30.33-35 |
| Task 3 hints, feedback, reward, regroup event | Z12, Z08, Z16 | P15 15.14.2-3, 15.11.2-3, 15.16 |
| Debrief | Z06, Z09, Z10, Z12, Z37, Z13, Z14, Z17, Z30, Z15, Z18 | as in the draft table |
| AFTER (debrief end) | Z24, Z25, Z26 | W-Zam; L30 30.37; E-Zam |
| Parent screen | Z01-Z03, Z05-Z28, Z30, Z37; legend/disputed from the draft (Z35, Z36 and the two "memory" items named as legend/unused) | |

## Game rules that differ from the sources (each marked in the child text)
- Elephant runs straight (task 1 hint 4); trumpets as the child's order (task 2 feedback); widths 5 vs 2 squares (task 3 hint 3).
- Tokens, 2 elephants, 8 rounds (7 until the balance pass of 28.11.2026) = phases of a day, invented numbers (battle intro; debrief "Simplified").
- Win = all Carthaginian infantry beaten by round 8; loss = all Roman foot beaten, or Carthaginian foot still on the field after round 8 (battle goal, "In diesem Spiel ist das die Regel. In den Quellen: ... [Z13]"). Slippery middle costs 2 from round 4 (ground row).
- Lanes / noise / wings effects (each reward text). Cavalry timing in the child's hand (round-3 report).

## Departures from the draft
- Unit numbers tuned (draft: unplayed): r_hast str 3 -> 4; c_ele hp 8 -> 10, str 5 -> 7; c_merc hp 10 -> 7; c_afr hp 10 -> 7; c_vet hp 12 -> 9. All others as drafted.
- Velites start at (3,4), in front of the western hastati, not at (4,4) at the head of the lane: at (4,4) they block the lane elephant, which then stands in the centre and soaks Roman attacks (lanes solved won fewer games than lanes failed). The round-1 report still says the velites run back through the lane (source event); on the board they do not.
- Task 3 option P2 has 4 cells ([2,3],[6,3],[1,3],[7,3]) so 3 units always find a free wing cell; the draft gave no cells.
- A band terrain (`v`, row 0, columns 2-6) marks the 5-square third line on the pick map (pick map shows terrain only).
- Debrief win line: `{cav_rear_turn}` does not exist; replaced by `{battle_turns}` ("beaten, in round n").
- Added texts the engine needs and the draft lacks: `gaveUp` per task (built from the draft's "why it follows"), hint `short` labels, reward texts, `explain` lines, help line, ground-row texts. Task 1's intro (BEFORE + role line) is the task intro; the draft's task-1 intro is the `explain` line.
- Science story sits in task 2's reward block (shown after task 2, before the battle): there is no story stage type.
- Legend/disputed list sits in the parent `note` paragraph: the parent screen has no legend field.
- Elephant +2 bonus for a failed task 1 applies to the kind, so in rounds 1-2 it also applies to the east elephant when task 2 failed.
- Task 3 failed: no move (as drafted). P1/P3 are not set up on the board.

## Engine check asked by the draft
`advance` with `attack: false` (engine/core.js `runOrder`): the unit takes the reachable cell (shortest path over free cells within its move points) that is strictly closer by Manhattan distance to the target; if none exists it stands still. It walks round a blocker only when such a detour fits its move points. With `attack: false` it never attacks, also not units beside its path. Headless trace, lanes solved, seed 1: velites at (4,4) -> elephant stays at (4,3) all game; velites at (3,4) -> elephant reaches (4,4) in round 1 and stops, because the player AI's hastati step into (4,5). So the lane effect rests on the order group (attack or not) and the +2 turnMod, not on movement.

## Grades on the needs card (unpublished curriculum-level table compiled by an AI agent)
- Gewi 5 timeline/years BC: row "First contact with history" (Zeitfries), Kl 5. The BC counting itself is not named in the row: estimate.
- Gewi 6 Antiquity, Roman Empire: row "Antiquity", Kl 6 (5 or 6 by school).
- NaWi 6 animal behaviour, stimulus and response: row "Animal behaviour (flight reaction)", Kl 5/6; I set 6 (the upper end). "Fluchtreaktion" not named in the plan: estimate.
- Mathe 4 positions on maps: row "Compass directions and reading a map", Kl 3/4; I set 4. Counting squares for width has no row: estimate.
- `from` = 6.

## Balance (AI on both sides, 50 seeds, `node test/run.js --balance zama_202bc`)
all solved win 33, none solved 0, lanes failed 23, noise failed 23, wings failed 0; the rest undecided. Rome never loses in any run, and a passive player (ends every round, seeds 1-5) also ends undecided: the loss condition is not reached headless.

## Engine fix 2026-11-28 (not the builder)
Elephant text moved from task 2's reward into story stage `elephants` (before the battle). Legend/disputed sentences moved from `parent.note` into `parent.disputed` (8 entries). Lane: with lanes = 1 the lane elephant now enters at the rear cell [4, 7] (holds, never attacks) and the velites start at [5, 7], so the board shows the round-1 report; with lanes = 0 nothing changed. `advance` now steps round blockers (engine), but the player AI fills the lane on its own move, so the run itself is not shown, only its end. expect.winSeed 1 -> 2 (seed 1 became undecided after the engine change). Balance: still no loss path; wings failed still means no win (1 of 50); no small number change fixed either (veterans' +2 -> +1 or +3, elephant bonus to round 3 or 4: no effect), so the numbers are unchanged.

## Balance pass 28.11.2026 (data only)
Changed: end `maxTurns` 7 -> 8 and `turnLimitResult` undecided -> lose (calendar `lastWeek` 8, an eighth label "Letzter Kampf", ground row to 8); `c_vet` hp 9 -> 11; veterans advance from round 4 (the round-4 order entry, which carries the slippery-ground report, is now `advance` to hast/reserve/vel instead of `hold`; the round-5 "third line attacks" entry unchanged; at the start of round 4, when task 3 is asked, they have not moved, so its intro stays true); task 3 option P2 cells row 3 -> row 4 ([2,4],[6,4],[1,4],[7,4]); regroup without `when`: a failed task 3 moves the reserve to the free cells of the option chosen last.
Texts changed (de, en, it): battle intro "7 Runden" -> "8 Runden"; goal: round 8 and the second loss condition; `ui.outcome.lose` -> "Hannibals Heer ist nicht geschlagen." (true for both loss reasons); task 3 reward "Bei 0 bleiben sie, wo sie sind" -> "Bei 0 ziehen sie auf die freien Felder der Stelle, die du zuletzt gewählt hast"; regroup event -> "Hornsignal: Principes und Triarier ziehen an die Stelle, die du gewählt hast." (no source claim; the Z12 event text is still in the debrief); debrief lose line split by `battle_reason` (eliminate / turns), the never-reached undecided line replaced by the turn-limit loss line. `ui.outcome.undecided` is left in place, unused.
Tried and rejected: veterans advancing from round 3 (better spread, but they would have fought before task 3 says they have not); turn limit 7 with any veteran hp (wings failed 0-4 wins); east elephant attacking longer and Numidian hp loss 5 instead of 3 (no effect on noise failed).
Not reached: noise failed costs 2 wins only (40 -> 38); in no tried variant did it cost more than about 10 without breaking another row.
Before: all solved win 40, undecided 10; none solved undecided 50; lanes failed win 24, undecided 26; noise failed win 36, undecided 14; wings failed win 1, undecided 49.
After (`node test/run.js --balance zama_202bc`):
```
BALANCE zama_202bc, 50 seeds, all solved: win 40, partial 0, lose 10
BALANCE zama_202bc, 50 seeds, none solved: win 0, partial 0, lose 50
BALANCE zama_202bc, 50 seeds, lanes failed: win 16, partial 0, lose 34
BALANCE zama_202bc, 50 seeds, noise failed: win 38, partial 0, lose 12
BALANCE zama_202bc, 50 seeds, wings failed: win 11, partial 0, lose 39
```
`expect.winSeed` unchanged (2 still wins).
