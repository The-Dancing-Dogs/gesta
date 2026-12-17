**English** | [Italiano](README.it.md)

# Gesta

Gesta is a small learning game in the browser about battles and the events around them, meant for children of about 10 to 13. You read a short piece of history, solve a few puzzles from given hints (often a bit of maths or science: why a raft floats, how far a cannonball flies, why sweating cools you), and what you work out changes the battle that follows. After the battle, a debrief tells what really happened, including the losses and what historians still dispute.

This is a **prototype** (a "spike"), built in a few days to find out whether the idea is fun. It is not a finished product.

## What we did

Eight playable episodes, in historical order:

1. **Salamis**, September 480 BC: a smaller Greek fleet in a narrow strait.
2. **Hannibal**, 218 BC: elephants across the Rhône, then the battle of the Trebia.
3. **Zama**, 202 BC: Scipio's maniples against Hannibal's elephants.
4. **Alesia**, 52 BC: Caesar's two rings of siege works around a Gallic town.
5. **Adrianople**, 9 August 378: the Gothic wagon circle against a Roman army.
6. **Hastings**, 14 October 1066: a shield wall on a hill.
7. **Toulon**, 1793: the siege, and guns brought up a hill.
8. **Stalingrad**, November 1942 to February 1943: the encirclement and the airlift.

Each episode has a reading part (tasks with hints; in six episodes also short story pages), a turn-based battle on a square board, and a debrief. In six of the eight episodes a separate screen for parents lists the facts the episode uses, how well each is backed by sources, and what is legend or disputed.

- The game is in **German, English and Italian** (German is the default; you switch with a button).
- A small engine in plain JavaScript: **no build step, no dependencies, no network**. You open one HTML file.
- The third-party pictures, icons and music are **freely licensed** or public domain (paintings, engravings, the Bayeux Tapestry; icons from game-icons.net; music by Bach, Haydn, Satie and Kevin MacLeod). Five icons and all eleven terrain tiles were drawn by an AI agent for the game; their copyright status is unclear and those licences do not cover them (see [CREDITS.md](CREDITS.md)).
- A **note box** at the end of every episode (and behind a header button) lets players send a short comment. No name, no e-mail. Without a server the note stays in the browser.

## How it was made

The code, the texts and the fact checks were produced by AI agents, directed by a human, who has not reviewed every text or line of code. No historian, teacher or professional translator has worked on it so far.

## Editorial line

- Only events that anyone can verify, with sources named in the docs.
- Where the game invents something for play (maps, unit numbers, rules), the text says so: "In this game: ... In the sources: ...".
- No glorifying of war or of anyone in it, no judgment of peoples or sides, no hatred against anybody. Losses are given as numbers, with ranges where sources disagree.

## What is not good yet

Please read this before relying on anything in the game.

- **History was checked only by AI**, against a limited set of sources (mostly ancient authors in online translations, Wikipedia and a few other works). It may contain errors. See [docs/CONTENT_NOTES.md](docs/CONTENT_NOTES.md) and [docs/notes/](docs/notes/).
- The **Italian and English texts have not been reviewed by a native reader**.
- On **phones the counters on the board are small**.
- Little or no testing on **real tablets**.
- **Some icons are approximations** (the closest freely licensed glyph, not an accurate picture of the unit).
- **No real playtest results** to show. The battles were balanced by letting the computer play against itself.

## Run it

- Open `index.html` in a browser. That is all.
- Optional: a small Python server that also stores feedback notes: `python3 server/serve.py 127.0.0.1 8000 <this folder> <a feedback folder outside it>`, then open `http://127.0.0.1:8000/`.

## Test it

- `node test/run.js` (Node.js only, no packages). It should end with `207 passed, 0 failed`.
- `python3 server/test_serve.py <a scratch folder>` for the server.

Architecture, how to add or dress an episode, the data fields and the server: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## Contributing

Contributions are welcome. What would help most:

- **History corrections**, each with a source (book, edition and page, or a stable link).
- **Language review** of the English and Italian texts (and the German).
- **Playtesting** with children of the target age, and what they said.
- **Graphics**: better unit icons and terrain, readable on small screens.
- **Accessibility**: keyboard play, screen readers, contrast.
- **New episodes**, following the editorial line above.

Issues are welcome now: corrections, ideas, bug reports. For a **pull request**, please open an issue first so we can agree on it. This is a spare-time prototype, so answers may take time. By contributing you agree that your code is released under the PolyForm Noncommercial License 1.0.0 and your texts under CC BY-NC-SA 4.0 (see Licence), and that the maintainers of this repository may also use your contribution commercially and release it under other licences later. You keep your copyright. Every change to the history needs a source.

## Licence

Copyright (C) 2026 the Gesta authors (see `NOTICE`).

- **Code** (`engine/`, `index.html`, `test/`, `server/`, and the program structure and game data in `episodes/`): [PolyForm Noncommercial License 1.0.0](LICENSE).
- **Our own texts** (the story, task, debrief and parent texts in `episodes/`, the interface texts, and the files in `docs/` and the READMEs): [Creative Commons Attribution-NonCommercial-ShareAlike 4.0](LICENSES/CC-BY-NC-SA-4.0.txt) (CC BY-NC-SA 4.0).
- **AI-drawn icons and tiles**: their copyright status is unclear; they are offered under CC BY-NC-SA 4.0 as far as any rights exist.
- **Third-party pictures, icons, music, the typeface and the random-number function** keep their own licences; see [CREDITS.md](CREDITS.md).

In plain words: you may play, study, change and share Gesta for non-commercial purposes. The PolyForm text names private use (research, personal study, private entertainment, hobby projects) and use by charitable, educational, public research, public safety or health, environmental and government organisations (so schools are covered). Commercial use is not allowed without written permission. Because of this, Gesta is **source available**, not open source in the usual sense of that term.
