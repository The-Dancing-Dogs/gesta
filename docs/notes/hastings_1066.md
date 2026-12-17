# Builder notes: hastings_1066

Built 28.11.2026 from an unpublished working draft (not part of this repository). The builder did not re-read any source. Every claim below rests on the draft's fact table (its status column: read / snippet / memory, as of 28.11.2026). Italian was added by the builder, not checked by a native speaker.


Fact IDs in brackets or in the IDs column (for example A1, F12, H3) are the episode's fact list; each fact is shown with its status on the parent screen in the game.

Source keys used below:
- W-Has: https://en.wikipedia.org/wiki/Battle_of_Hastings
- ASC: Anglo-Saxon Chronicle, https://avalon.law.yale.edu/medieval/ang11.asp (translator not named on the page)
- ASC-G: Anglo-Saxon Chronicle, 1066 entries, manuscripts A, C, D, E, translation G. N. Garmonsway, https://battleoffulford.org.uk/li_chronicles_2.htm
- BT: Bayeux Tapestry captions, https://en.wikipedia.org/wiki/Bayeux_Tapestry_tituli
- WoP / WoP-P: William of Poitiers, fragments at https://penelope.uchicago.edu/~grout/encyclopaedia_romana/Britannia/anglo-saxon/hastings/william.html and shieldwall.html (translator not named)
- WM: William of Malmesbury, from Robinson, Readings in European History (1904-06), https://sourcebooks.web.fordham.edu/source/1066malmesbury.asp
- W-Hal: https://en.wikipedia.org/wiki/Halley%27s_Comet
- CURR / OTHER (grade table): CURR = the Berlin-Brandenburg curriculum text (Rahmenlehrplan, part C); OTHER = another page that follows it (publisher or school table)

## Claims in child texts (fact ID -> source, per the draft)
| Where | Claim | IDs | Source (draft) |
|---|---|---|---|
| Task 1 intro (BEFORE) | Harold consecrated at Epiphany 1066; Stamford Bridge 25 Sept; William landed at Pevensey 28 Sept; crossing delayed by weather or to avoid the fleet, uncertain | H1-H4 | ASC-G (E); W-Has; ASC; BT |
| Task 1 intro (context box) | Comet in April 1066, every night for a week; Tapestry caption; Halley's, about 76 years, 1986, 2061 | H5-H7 | ASC-G; BT; W-Hal |
| Task 1 hints | Stamford Bridge; about 200 miles, about 27 a day; gathering fighters; "ere his army was collected" | H2, H9, H10 | W-Has; ASC; 200 miles and 27 a day read in W-Has on 2026-12-17 (about a week; start not named there); France 24 says Stamford Bridge to Hastings but quotes Tom Licence calling the march a myth |
| Task 2 hints | steep slope, woods and marsh; shield wall, "hardly room for the dead to fall"; arrows bounced off or overshot; English on foot, William has horsemen; Bretons fell back, English pursued | H11-H16 | W-Has; WoP-P; WM |
| Task 2 right | feigned flight twice (WoP), also WM; most historians accept, some say invented | H17 | W-Has; WM; snippet |
| Battle | three wings (Bretons, Normans, French); housecarls and levy; 9 a.m. to dusk; site disputed (abbey or Caldbec Hill); rumour of William's death | H11, H15, H16, H18, H21, H22 | W-Has; WoP-P |
| Debrief (AFTER) | knights left Hastings; Harold and brothers killed, death disputed (WM arrow / Tapestry figure unclear / Carmen, unlikely); hillock; dead about 2,000 and about twice as many English (one estimate); armies 7,000-8,000 (5,000-13,000) and 7,000-12,000; Edgar Ætheling; Berkhamsted; coronation 25 Dec 1066; Battle Abbey; Domesday "bellum Haestingas" | H8, H19, H24-H32 | BT; W-Has; WM; ASC |
| Debrief (science story "The slope") | H12, H14, H19, H20 plus the physics sentence P1 (memory, general physics, marked) and an experiment | H12, H14, H19, H20, P1 | W-Has; WM |
| Parent screen | the table H1-H36 and P1; disputed: arrow, feints, site, Malfosse, "Et fuga verterunt Angli" | H17, H22, H24, H35, H36 | W-Has; WM; BT |

Not used: H23 only in the parent table (unit shares), H37, H38, M1-M6. M4 (William of Poitiers as chaplain) and M6 (William's claim) are left out of the parent text too; the choices say they were not read.

## Game rules that differ from the sources (all marked "In diesem Spiel / In this game / In questo gioco" in the texts)
- 8 turns of about one hour each, labelled 9 Uhr to 16 Uhr; the sources give only 9 a.m. and dusk (H11).
- Hilltop cover 2 stands for arrows bouncing off or overshooting (H14); slope costs 2; wood and marsh bar horsemen.
- Task 1: each failed try adds one levy token on turn 2 (max 2) AND +1 hit point per failed try on every housecarl (kindMods). The sources say only that Harold gathered fighters on the way (H9).
- Task 2: the feigned flight is a `pursue` order: at feint 2 the levy tokens at both ends of the wall each follow once a Norman token that stood next to them at the start of the player's move and then moved away (up to 3 movement points); at 1 only the left one; at 0 none. Sources: twice (WoP), disputed (H17).
- Turn 2: the Breton foot soldiers have strength -1 (the rumour event, H16, H18).
- The scouts in task 1 are a game frame (H8 says only that the knights left Hastings).
- Win = a Norman token on the standard cell at the end of a round; loss = dark (turn 8) or no foot soldiers and horsemen left. Harold's death is not staged.

## Departures from the draft
- Numbers: housecarl hp 12 -> 9 (balance). Added `kindMods` housecarl hp +1 per failed try in task 1: with only the draft's extra tokens (they stand behind the line at [2,0], [6,0]) the "gathered failed" row was identical to "all solved" (9/50 vs 9/50, then 37 vs 37 after the hp change). Other stats as drafted.
- Unit kind `n_foot_br` (Breton foot, left wing) split from `n_foot` so the turn-2 `turnMods` can hit only the left wing (turnMods work per kind, not per unit).
- `bonusVs: { open: 2 }` on horsemen dropped: the engine's bonus is by the target's tags, not by the terrain it stands on (the draft's own fallback).
- The pursuit replaces the draft's scripted advances on turns 3 / 5 (the draft's "new capability" variant). Event texts E3 / E5 therefore say "when one of your tokens moves away", not "in turn {turn}". Debrief line 8 changed from "the flights come on fixed turns" to "the English run after you only when one of your tokens moves away from next to them".
- Fallback, no engine field: the comet context box is a paragraph inside the first task's intro, marked "Kontext / Context / Contesto" and set off with "–––". The science story is a debrief line headed "DER HANG / THE SLOPE / IL PENDIO". The parent's "legend or disputed" list is appended to the choices list (title says so), as the parent screen has no field for it.
- Turn labels: done with `calendar` (labels per "week" reused as hours; `ui.week` = "Uhrzeit", `ui.weather` = "Tageszeit"; two "weather" rows: day, dusk).
- Events E1, E2, E8 are `say` texts on the `wall` group's order entries at turns 1, 2 and 8.
- Win shown in turns: the debrief uses `{hill_turns}` for the draft's `{turn}`.

## Needs card: grade sources
| Item | Grade | From an unpublished curriculum-level table compiled by an AI agent (not part of this repository) |
|---|---|---|
| Mathematik: Schriftlich dividieren | 5 | row "Written division", Klasse 5 (CURR) |
| Gesellschaftswissenschaften: Quellen und Darstellungen unterscheiden | 5 | row "Working with historical sources", 5/6; lower grade taken |
| Geschichte: Mittelalter | 7 | row "The Middle Ages", 7/8; lower grade taken |
| Naturwissenschaften: Kräfte und ihre Wirkungen | 6 | row "Force and mass", 6 (OTHER) |
| Mathematik: Lage auf Karten beschreiben | 3 | row "Compass directions and reading a map", 3/4 (Karte); lower grade taken |
`from` = 7. No grade is estimated outside the file; the only choice made is "lower grade of a range". "Meile" as a unit is not in the file and not on the card (the hint gives the numbers).

## Balance (AI vs AI, `node test/run.js --balance hastings_1066`, 50 seeds)
all solved 37 win / 13 lose; none solved 14 / 36; gathered failed 18 / 32; feint failed 34 / 16. The built-in player AI does not feint: in 50 all-solved games it set off 33 pursuits by accident (objective units stepping sideways). The feint row (34 vs 37) is therefore within noise and says nothing about what the feint gives a child who uses it on purpose. Scripted check (seed 3): the Breton foot steps to [2,2] next to the left levy in turn 3, steps back to [2,3] in turn 4; the levy leaves [2,1] and stands at [2,2] (slope, no cover) next to it.

## Crude
- No engine field for a context box or a science text block; both are squeezed into intro and debrief text.
- Pursuit counts once per group per battle and follows the first noted neighbour by unit id.
- The two AI wins inspected (seeds 1, 2) came in turn 8, the last one; the battle is a grind against one cell with one front neighbour.

## Engine fix 2026-11-28 (not the builder)
Comet box moved from task 1's intro into story stage `comet` (kind context, first stage); the slope text moved from the debrief into story stage `slope` (after the battle, before the debrief). Four legend/disputed entries moved from `choices` to `parent.disputed`; `choicesTitle` restored. `bonusVs: { open: 2 }` on horsemen is wired (engine matches the target's terrain); balance did not change.
