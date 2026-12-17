# Gesta: development notes

Technical notes for anyone who wants to read, change or extend the game. For what Gesta is, see the [README](../README.md).

The game's loop: learn something true from given hints, which unlocks something; then a battle whose outcome stays open; then a debrief.

## Layout
- `index.html`: the page; loads the engine, the shared credits and every episode with a plain `<script>` tag.
- `engine/core.js`: state, stages, tasks, battle rules, end rules, computer player, seeded random numbers. No DOM.
- `engine/render.js`: state to HTML, engine texts (`Gesta.UI`: log words, the "what you need to know" card). Never writes state.
- `engine/main.js`: browser glue: clicks to engine calls, slide/flash/fade animation, sound cues, the feedback note.
- `engine/sound.js`: Web Audio effects and looping music, on by default (starts at the first tap).
- `assets/credits.js`: credits shared by every episode. `assets/`: pictures, icons, terrain tiles, music, typeface.
- `episodes/*.js`: one plain data object per episode.
- `test/run.js`: headless checks with Node's `vm` module, the conformance loop over `episodes/`, balance tables.
- `server/serve.py`, `server/test_serve.py`: optional small server that also accepts feedback notes, and its test.
- `docs/CONTENT_NOTES.md`: claims, hint facts and assumed numbers of the first three episodes, with sources.
- `docs/notes/<id>.md`: per-episode notes of the later five (claims and fact IDs, game rules that differ from the sources, balance).
- `CREDITS.md`: every third-party file with author, licence and link.

## Run
Open `index.html` in a browser (double-click). No server, no build step, no network, no dependencies.
Direct link to one episode with a fixed random seed: `index.html?ep=<episode id>&seed=42`.
The start page lists every loaded episode by `order` (year, negative for BC); episodes without `order` come last.
A `<script>` tag whose file is missing fails only itself; the page works without it.

## Tests
Needs Node.js only (no packages).
- `node test/run.js` runs every check. It must end with `<n> passed, 0 failed` (currently `207 passed, 0 failed`).
- `node test/run.js --balance <id>`: win / partial / lose over 50 seeds with the computer on both sides, for "all tasks solved", "none solved" and "each single task failed".
- `python3 server/test_serve.py <scratch dir>`: starts the server on `127.0.0.1` with a temporary folder and checks it (`31 passed, 0 failed`).

## Rules for an episode file
- You write `episodes/<id>.js` and, if useful, `docs/notes/<id>.md`. Adding an episode also needs one `<script>` tag in `index.html`; nothing in `engine/` should change for one episode.
- `<id>` is the file name without `.js` and must equal the episode's `id`; the file assigns exactly one object to `Gesta.episodes.<id>`.
- Data only: no functions anywhere in the episode (no `rules`, no `draw`, no judge code). Use the built-in `match` judge.
- `node test/run.js` finds the file by itself and runs the conformance checks on it: it loads; every text with `de` and `en` has a non-empty `it`
  with the same `{placeholders}`; no functions; with `expect`, each hinted answer succeeds on the first attempt and `expect.winSeed` with all tasks
  solved wins under the built-in player AI; with the AI on both sides seeds 1-5 reach the debrief without an exception; same seed, same result;
  no unfilled `{placeholder}` in DE, EN, IT on any screen, the debrief or the parent screen.
- Every historical statement shown to players should rest on a source you can name; game rules that differ from the sources are marked in the text ("In this game: ... In the sources: ...").

File skeleton (copy, then fill):
```js
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};
Gesta.episodes = Gesta.episodes || {};
Gesta.episodes.my_battle_1066 = { id: 'my_battle_1066', order: 1066, defaultLang: 'de', languages: ['de', 'en', 'it'], /* fields below */ };
```

## Reference: every data field an episode may use
T = Text = `{ de, en, it }` (all three, same placeholders). Cell = `[x, y]`, column then row, from 0, row 0 at the top. Condition =
`{ var, eq | ne | gt | lt }` or `{ all: [cond, ...] }`, read against the unlocks (in debrief lines: against the debrief values).
Neighbours: moves, attacks and `pursue` use 4 neighbours; harm `near`, crowding and link-up use 8.

### Episode (top level)
| Field | What | Example |
|---|---|---|
| `id` | = file name | `id: 'zama_202bc'` |
| `order` | sort key on the start page (year; BC negative) | `order: -202` |
| `defaultLang`, `languages` | start language; language buttons | `defaultLang: 'de', languages: ['de', 'en', 'it']` |
| `title`, `summary` | name and one line on the start page | `title: { de: 'Zama', en: 'Zama', it: 'Zama' }` |
| `needs` | card "what you need to know": label on the start page ("ab Klasse 5") and a card before the first task; each item "subject, grade: topic" with an unfoldable recap, plus a fixed line that the levels are an AI approximation after the Berlin-Brandenburg curriculum | `needs: { from: 6, note: T, items: [{ subject: T, grade: 7, topic: T, recap: T }] }` |
| `expect` | for the test only: hinted answers per task id (value per variable) and a seed that wins with all solved | `expect: { answers: { lanes: { order: 'B' }, week: { week: 6 } }, winSeed: 4 }` |
| `ui` | interface texts (below) | `ui: { next: { de: 'Weiter', en: 'Next', it: 'Avanti' } }` |
| `sides` | per side id: name, token colour | `sides: { rome: { name: T, color: '#a33' }, carth: { name: T, color: '#444' } }` |
| `unitKinds` | per kind id (below) | `unitKinds: { r_hast: { side: 'rome', letter: 'H', ... } }` |
| `stages` | in order: `task`, `story`, `battle`, `debrief` stages (below) | `stages: [task1, task2, battle, task3mid, debrief]` |
| `cover` | picture on the episode's start-page card, with a small credit line | `cover: { src: 'assets/covers/zama.jpg', credit: 'Cort, engraving, The Met, CC0' }` (example name, no such file) |
| `music` | `music: { reading, battle }`, two paths to MP3 files under `assets/music/` (MP3 because iPad Safari must play it; about 96 kbit/s, at most about 4 MB each). Loops at volume 0.15 (quieter than the effect tones), cross-fades in about a second when the stage changes between reading and battle, pauses while the page is hidden. Sound is ON by default: music starts at the first tap or click (browsers block audio before), the header button "Ton" turns everything off and that choice is kept in localStorage. A missing field or file is silent. Every music file needs a credit entry whose `what` names the file path (the test checks it) | `music: { reading: 'assets/music/bach_goldberg_aria.mp3', battle: 'assets/music/macleod_prelude_and_action.mp3' }` |
| `credits` | what the credits page lists for this episode (all fields required when the episode uses `icon` / `tile` files) | `credits: [ { what: 'Elephant icon (assets/icons/elephant.svg)', author: 'Delapouite, game-icons.net', licence: 'CC BY 3.0', url: 'https://game-icons.net/1x1/delapouite/elephant.html' } ]` |
| `parent` | screen for the parent, opened by a header button | `parent: { title, checked, note, factHead: [T,T,T,T], facts: [[id, T, T, T]], choicesTitle, choices: [T], disputedTitle, disputed: [T], ageTitle, age: [T] }`; `disputed` = what is legend or disputed, its own titled list |

`ui` keys (all T): `unchecked` (line under the title), `parent`, `back`, `next`, `tryIt`, `attempt`, `of`, `endTurn`, `turn`, `week`, `weather`, `events`,
`yourSide`, `restart`, `seed`, `hints`, `help` (battle help line), `supplyLine` (with `{cut}`, `{total}`, `{own}`), `fade`, `eventText: { linkup: T }`,
`outcome: { win: T, lose: T, partial: T, <any turnLimitResult>: T }`, optional `log: { damage, missed, counter, destroyed, cover, range, cut, crowd, harm }`
(overrides the engine's log words; `{n}` in cover / range / crowd).

### Unit kind
| Field | What | Example |
|---|---|---|
| `side`, `letter`, `name`, `color?` | owner, token letter, name, own colour | `side: 'rome', letter: 'H', name: T` |
| `hp`, `str`, `move`, `range` | hit points, strength, movement points, attack range (cells) | `hp: 10, str: 3, move: 1, range: 1` |
| `accuracy` | hit chance for shots at distance > 1 | `range: 2, accuracy: 0.6` |
| `tags`, `bonusVs` | tags; extra strength against the target's unit tags, or against the terrain kind id or terrain `tags` of the cell the target stands on | `tags: ['infantry'], bonusVs: { cavalry: 1 }` |
| `icon` | picture counter: the token is a round counter in the side's colour with this glyph in white, strength and hit points small in the corners, the letter small at the bottom; without it the old letter token. The legend shows the same counter. Glyph files are game-icons style (white on black) | `icon: 'assets/icons/trireme.svg'` |
| `aiGoal: 'objective'` | the AI walks it to its side's hold cells | `aiGoal: 'objective'` |
| `supplyFrom`, `zoc: false` | own supply cells (with a weather flag); blocks no supply | `supplyFrom: { cells: [[8, 3]], flag: 'river' }` |

### Task stage (`type: 'task'`)
| Field | What | Example |
|---|---|---|
| `id`, `title`, `intro`, `explain` | `explain` may use `{constants}` and `{label_<var>}` (feedback and reward texts too: a slider's step label or the chosen option's label) | `explain: { de: 'Du hast {tries} Versuche.', ... }` |
| `hints`, `answerFrom` | hint list; which hints the answer needs (debrief `{hints_<id>}`) | `hints: [{ text: T, short: T }], answerFrom: [0, 2]` |
| `variables` (slider) | number input; `labels` one per step | `{ id: 'week', label: T, min: 1, max: 10, step: 1, initial: 1, labels: [T, ...] }` |
| `variables` (choice) | buttons; with `cells` also clickable on a map | `{ id: 'where', label: T, options: [{ id: 'A', label: T, cells: [[3, 2]] }] }` |
| `pickMap` | battle stage id whose map is drawn for the cells | `pickMap: 'battle'` |
| `constants` | numbers for texts | `constants: { tries: 3 }` |
| `judge: 'match'`, `answer`, `wrong` | right value or `{min,max}` per variable; wrong value -> feedback key, or ranges | `answer: { where: 'B' }, wrong: { where: { A: 'tooFar' } }` or `wrong: { week: [{ max: 4, outcome: 'mud' }] }` |
| `maxAttempts`, `feedback` | tries; texts per outcome (`right`, keys from `wrong`, `wrong_<var>` default, `gaveUp`) | `feedback: { right: T, tooFar: T, gaveUp: T }` |
| `reward` | unlock key; value by attempt; on fail; on skip; `fromVar` = the chosen value is the unlock; text with `{<unlock>}` | `reward: { unlock: 'lanes', byAttempt: [2, 1], onFail: 0, onSkip: 0, text: T }` |
| `requires`, `skipText`, `reward.skipReward` | asked only if earlier tasks went so; else skipped with `onSkip` | `requires: [{ stage: 'angle', success: true }]` |
| `trigger: { on }` | asked mid-battle when the battle raises that event (`linkup`) | `trigger: { on: 'linkup' }` |
| `trigger: { onTurn, battle? }` | NEW: asked mid-battle at the start of that round (2 or more); battle stage id optional. Not reached: skipped (`onSkip`) | `trigger: { onTurn: 4, battle: 'battle' }` |
| `regroup` | NEW: back in the battle, the units of `group` move to the free cells of the option chosen in `fromVar` (unit order); `when` on unlocks; `say` event | `regroup: { group: 'reserve', fromVar: 'where', when: { var: 'whereOk', gt: 0 }, say: T }` |

### Story stage (`type: 'story'`)
Only text and a continue button; listed in the stage strip; the conformance test checks its three languages, placeholders and the button.
| Field | What | Example |
|---|---|---|
| `id`, `title` | as for any stage | `title: { de: 'Die Triere', en: 'The trireme', it: 'La trireme' }` |
| `kind` | free label, only for colour (`science`, `context`, `before`); a heading only if `ui.storyKinds.<kind>` (T) is given | `kind: 'science'` |
| `text` | one T or a list of T (one paragraph each, keep them short) | `text: [T, T, T]` |
| `image` | optional picture above the text, with credit line and alt text | `image: { src: 'assets/covers/map.png', credit: 'West Point, public domain', alt: { de: 'Karte', en: 'Map', it: 'Mappa' } }` (example name, no such file) |
| `example` | optional, shown under the heading "Im Alltag / In everyday life" (`ui.example` overrides it) | `example: T` |

### Battle stage (`type: 'battle'`)
| Field | What | Example |
|---|---|---|
| `id`, `title`, `intro`, `goal` | texts | `goal: T` |
| `playerSide`, `enemySide` | side ids | `playerSide: 'rome', enemySide: 'carth'` |
| `map` | size, terrain by `rows` + `legend` or by `terrain` per cell (`{ '3,0': 'f' }`) | `map: { w: 9, h: 8, rows: ['.........', ...], legend: { '.': 'plain', m: 'mid' }, defaultTerrain: 'plain', terrainKinds: {...} }` |
| terrain kind | `cost` (null = impassable), `color`, `name`, `cover` (damage -n), `rangeBonus` (+n for ranged units on it), `noTags` (kinds barred), `supply: true` (supply passes though impassable), `tags` (for `bonusVs`) | `n: { cost: 1, color: '#9cf', name: T, cover: 1, noTags: ['ship'] }` |
| terrain `harm` | NEW: see "harm" below | `f: { cost: 1, color: '#f84', name: T, harm: { hp: 1, sides: ['rome'], near: true } }` |
| terrain `crowd` | NEW: a unit on it attacks at str - penalty while more than `limit` own units stand in the 8 cells around | `n: { cost: 1, color: '#9cf', name: T, crowd: { limit: 2, penalty: 1 } }` |
| `harmCells` | NEW: harmful cells on top of the terrain, e.g. only when an unlock is set | `harmCells: [{ cells: [[3, 4], [4, 4]], harm: { hpFrom: 'fire', when: { var: 'fire', gt: 0 }, toTurn: 5 } }]` |
| `setup` | entries `{ kind, side, cells }` with optional `group`, `stay`, `when`, `fromUnlock` (first N cells), `skipFromUnlock`, `hpLoss: { unlock, over, per }`, `enterTurn`, `enterWeek`, `count`, `say` | `{ kind: 'p_ship', side: 'persia', group: 'rear', cells: [[4, 7], [5, 7]], enterTurn: 3, say: T }` |
| `kindMods` | unlock value x per added to a stat at set-up | `kindMods: [{ unlock: 'aim', kind: 'gun', stat: 'accuracy', per: 0.1, max: 0.8 }]` |
| `turnMods` | per-round stat change (dotted path), optional turns and `when` | `turnMods: [{ toTurn: 3, kind: 'p_ship', stat: 'str', add: -1, when: { var: 'msg', eq: 1 } }]` |
| `calendar` | rounds as labelled steps (weeks, phases, hours) with weather rows | `calendar: { fromUnlock: 'week', defaultWeek: 1, lastWeek: 7, labels: [T, ...], weather: [{ from: 4, to: 7, short: T, name: T, terrain: { mid: { cost: 2 } }, kinds: { k: { move: 1 } }, flags: {}, drain: 1 }] }` |
| `supply` | supply lines from map edges; cut-off units weaken | `supply: { edges: { a: ['N'], b: ['S'] }, drain: 1, grace: 1, halfStrength: true, watch: 'group' }` |
| `orders` | per group, the last entry whose `fromTurn` / `fromWeek` has come applies; `do: 'hold'` or `'advance'` (`to`: cells or `'group:a,b'`), `attack: false`, `sortie`, `say` (a T; optional `when` inside it, on unlocks: `say: { de, en, it, when: { var: 'x', eq: 1 } }`). When no reachable cell is strictly closer to `to`, a unit steps along the shortest way round the units in its way (all orders) | `orders: { vet: [{ do: 'hold' }, { fromTurn: 5, do: 'advance', to: 'group:inf', say: T }] }` |
| order `pursue` | NEW, on a `hold` entry: see "pursue" below | `{ do: 'hold', pursue: { steps: 2, maxTimes: 2, when: { var: 'feint', eq: 1 } } }` |
| `end.win`, `end.lose` | lists of `{ type: 'eliminate', side, kinds? }` or `{ type: 'hold', cells, rounds, side?, all? }`; `side: 'enemy'` in a lose hold = loss when the opponent holds; `all: true` = every cell at once (default: any one) | `lose: [{ type: 'hold', side: 'enemy', cells: [[4, 0]], rounds: 2 }]` |
| `end.maxTurns`, `end.turnLimitResult` | turn limit and its result (any key of `ui.outcome`) | `maxTurns: 7, turnLimitResult: 'undecided'` |
| `end.linkup`, `end.ring` | two groups meet, a group cut off; breakers next to it lose | see `episodes/stalingrad_1942.js` |
| `damageSpread`, `minOneStep` | random damage range; a unit can always take one step | `damageSpread: [-1, 1], minOneStep: true` |

### Terrain kind (in a battle stage's `map.terrainKinds`)
Additional fields next to `color`, `name`, `cost`:
| Field | What | Example |
|---|---|---|
| `tile` | image drawn under the square (covers it); `color` stays as the fallback colour | `tile: 'assets/tiles/sea.png'` (example name, no such file) |
| `tint` | colour laid over the square (use rgba) | `tint: 'rgba(30,80,160,0.15)'` |

### Debrief stage (`type: 'debrief'`)
| Field | What | Example |
|---|---|---|
| `lines` | shown when `when` holds; placeholders from the values below | `lines: [{ when: { var: 'battle_outcome', eq: 'win' }, text: T }]` |

Values: every unlock key; `<stageId>_<field>` of each result (`attempts`, `success`, `skipped`, `reward`, `outcome`, `reason`, `turns`, `linked`, `linkTurn`, `escaped`);
`dmg_<kind>`, `kills_<kind>`, `misses_<kind>`, `<battleId>_faded`; `hints_<taskId>` (short labels of `answerFrom`).

### The new capabilities in detail
- **onTurn + regroup (task)**: `trigger: { onTurn: n }` asks the task when round n starts (n >= 2); the board is hidden meanwhile. `regroup`
  moves group units onto the chosen option's `cells` that are free (cells held by other units are skipped; leftovers stay). With `when`, only if it holds.
- **pursue (order)**: at the start of the player's move the engine notes which enemies stand next to each unit. When the group's AI moves, a unit
  with `pursue` whose noted neighbour now stands further away follows that unit up to `steps` movement points, attacks if `attack` is not false,
  and then holds there. `maxTimes` counts pursuits per group and battle (default unlimited); `when` on unlocks; `say` adds an event.
- **harm**: `{ hp | hpFrom, per?, sides?, tags?, on: 'round' | 'enter', near?, fromTurn?, toTurn?, when?, minHp? }`, one object or a list.
  `hpFrom` = value of that unlock x `per` (default 1). `sides` takes side ids or `'player'` / `'enemy'`; with `sides` and `tags` a unit must match both.
  `on: 'round'` (default): at the end of each round, a unit on the cell (with `near: true` also next to it, 8 neighbours) loses hp, once per round
  (the largest applicable harm), and may die (unless `minHp`). `on: 'enter'`: a unit that ends a move there loses hp at once, not below `minHp` (default 1).
  Harmful cells are drawn hatched red; the log says "n damage (harmful square)".
- **hold by the opponent**: each hold condition has its own counter (the earlier engine shared one counter between win and lose holds).
  The enemy AI's `aiGoal: 'objective'` units head for such cells; they are drawn with a red dashed outline.
- **crowd**: see the terrain field. Tokens under the penalty get an orange ring; the log names it.

## How to dress an episode
Dressing is data only: files go to `assets/icons/`, `assets/tiles/`, `assets/covers/`, `assets/music/`; the episode names them, the engine never does.
1. Unit counters: copy a glyph file into `assets/icons/` and set `icon` on the unit kind. Glyph files come in two styles: game-icons.net style (white on black, the default) and black on transparent; for the second set `iconStyle: 'mask'` on the unit kind, which shows the file as a white shape. Optional `mark: '<css colour>'` on a unit kind adds a thin inner ring in that colour (tells kinds with one glyph apart; shown in the legend too). A kind without `icon` is a round counter with its letter large. Strength and hit points are the two round badges.
2. Optional: `tile` (a colour SVG square, e.g. `assets/tiles/t_*.svg`) / `tint` (overlay colour, use it to make one tile serve several land kinds) on terrain kinds, `cover` on the episode, `image` on a `story` stage, `music`.
3. For every file that is not CC0 or public domain, add an entry to `credits` (what, author, licence, url). Credit entry for AI-drawn files: `{ what, author: "drawn by an AI agent for this game", licence: "not taken from any source", url: "" }` (the test only wants `url` to be a string). Shared things (parchment, typeface) are already in `assets/credits.js`; add a glyph there only if several episodes use it. Then update `CREDITS.md`.
4. Run `node test/run.js`: it fails if a referenced file is missing or an episode with icons/tiles has no complete `credits`.
5. Look at it in a browser at 1000 and 400 px width: counters readable, no text over busy pictures.

Never inline a downloaded SVG; files are used through `<img src>` or CSS `url()` only. Do not change `engine/` or `index.html` for one episode.

## Feedback notes
- In the game: the last stage of every episode (debrief) shows a paper panel for a note; a "Note" button in the header opens the same panel on every stage. No name field, no e-mail field.
- Sent per note (`POST feedback`, JSON, relative to the page): `text` (max 1000 characters), `episode`, `stage`, `lang`, `result` (`won` / `lost` / the battle's other result word / `not finished`), `round` (or null), `seed`. Nothing else; the server stores no network address and logs none for POSTs.
- If the page is opened as a file or the request fails, the note is kept in the browser's localStorage (`gesta_notes`, max 50), the player is told "saved on this device only", and it is sent with the next successful note.

## Server (optional)
`python3 server/serve.py <bind address> <port> <static root> <feedback folder>`, for example:

```
python3 server/serve.py 127.0.0.1 8000 /path/to/gesta /path/to/gesta-feedback
```

Then open `http://127.0.0.1:8000/`. Python 3 standard library only.
- The static root is served read-only (GET/HEAD); the only other endpoint is `POST /feedback` (body max 4096 bytes, 30 notes per minute in total, else 429).
- Keep the feedback folder outside the static root, so notes are never served. Serving this whole folder also serves `server/` and `docs/` as plain files; copy only `index.html`, `engine/`, `episodes/` and `assets/` into a separate root if you do not want that.
- Notes land in `<feedback folder>/feedback.md` (readable, text quoted, Markdown/HTML neutralised) and `feedback.jsonl` (one JSON object per line, with `time`). Notes are untrusted text: never insert them into a page as HTML.
- To reach it from other devices, bind to your machine's address in the local network instead of `127.0.0.1`. The server has no authentication; do not expose it to the internet.

## Limits and what is crude
- Balance is computer against computer only (`--balance`); no recorded playtests.
- The computer player is greedy (nearest target, objective units to the nearest objective cell); no formation, no retreat.
- Hannibal and Toulon carry judge code (`ep.rules`); the conformance loop exempts them from the data-only check only.
- A mid-battle task re-renders the page as a task; the board is not visible while it is asked, and its pick map shows terrain only, no units.
- `pursue` follows the first noted neighbour by unit id; `regroup` uses option cells in list order; `harm` on entering counts the cell where a move ends, not cells passed through.
- Orders: the way round blockers is only tried when no reachable cell is strictly closer by straight count; a lane fully blocked by units stays blocked.
- The whole page is re-rendered via `innerHTML` on every click. No keyboard play; little accessibility work (alt texts on story pictures, a few ARIA attributes). Only the sound setting and unsent notes are kept in localStorage; a game in progress is not saved.
- `assets/tiles/t_coast.svg` and `t_narrows.svg` are named in a credit entry but not drawn by any episode.
