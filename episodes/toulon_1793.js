// Episode data: Toulon, 1793. Everything here is data except the three judge functions and their
// shared helper in ep.rules (see docs/DEVELOPMENT.md). Content checked on 28.11.2026 by an AI agent, not by a historian or teacher: see docs/CONTENT_NOTES.md.
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};
Gesta.episodes = Gesta.episodes || {};

Gesta.episodes.toulon_1793 = {
  id: 'toulon_1793',
  order: 1793,
  cover: { src: "assets/covers/whitcombe_toulon.jpg", credit: "Destruction of the French Fleet at Toulon, 18 December 1793, aquatint after Thomas Whitcombe, published 1816 (British view of events), public domain" },
  music: { reading: "assets/music/haydn_lark_adagio.mp3", battle: "assets/music/macleod_prelude_and_action.mp3" },
  credits: [
    { what: "Music (assets/music/haydn_lark_adagio.mp3): Haydn, String Quartet Op. 64 No. 5 \"The Lark\", II. Adagio cantabile", author: "Musopen String Quartet", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Haydn_-_String_Quartet,_Op._64_No._5_in_D_major_%27The_Lark%27_-_II._Adagio._Cantabile_(Musopen_String_Quartet).flac" },
    { what: "Music (assets/music/macleod_prelude_and_action.mp3): \"Prelude and Action\"", author: "Kevin MacLeod (incompetech.com)", licence: "CC BY 4.0 (Creative Commons: By Attribution 4.0 License)", url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Prelude%20and%20Action.mp3" },
    { what: "Unit icons (assets/icons/infantry_line_18c.svg, field_gun_side.svg)", author: "drawn by an AI agent for this game", licence: "not taken from any source", url: "" },
    { what: "Galleon icon (assets/icons/galleon.svg)", author: "Lorc, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/lorc/galleon.html" },
    { what: "Terrain tiles (assets/tiles/t_meadow.svg, t_hilltop.svg, t_steep_slope.svg, t_sea.svg)", author: "drawn by an AI agent for this game", licence: "not taken from any source", url: "" },
    { what: "Toulon picture (assets/covers/whitcombe_toulon.jpg)", author: "Thomas Whitcombe (aquatint, published 1816)", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Destruction_of_the_French_Fleet_at_Toulon_18th_December_1793.jpg" }
  ],
  defaultLang: 'de',
  languages: ['de', 'en', 'it'],
  // What a child should bring (an AI agent's approximation after the Berlin-Brandenburg curriculum, not checked by a teacher).
  needs: {
    from: 7,
    note: { de: 'Alle Zahlen stehen in den Hinweisen. Wer den Dreisatz noch nicht hatte, schafft die Pulver-Aufgabe mit etwas Hilfe.', en: 'All numbers are in the hints. A child who has not done the rule of three yet can solve the powder task with a little help.', it: 'Tutti i numeri sono nei suggerimenti. Chi non ha ancora fatto la regola del tre risolve il compito della polvere con un piccolo aiuto.' },
    items: [
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 5, topic: { de: 'Winkel in Grad messen und schätzen', en: 'measuring and estimating angles in degrees', it: 'misurare e stimare gli angoli in gradi' },
        recap: { de: 'Ein rechter Winkel hat 90 Grad. Die Hälfte davon sind 45 Grad: genau zwischen flach (0 Grad) und senkrecht (90 Grad).', en: 'A right angle is 90 degrees. Half of it is 45 degrees: exactly between flat (0 degrees) and straight up (90 degrees).', it: 'Un angolo retto misura 90 gradi. La metà sono 45 gradi: esattamente a metà tra piatto (0 gradi) e verticale (90 gradi).' } },
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 6, topic: { de: 'Proportionale Zuordnungen (Dreisatz)', en: 'proportional relations (rule of three)', it: 'grandezze direttamente proporzionali (regola del tre)' },
        recap: { de: 'Wenn 2 Teile 400 ergeben, ergibt 1 Teil 200, und 7 Teile ergeben 7 mal 200 = 1400. Erst auf eins rechnen, dann mal nehmen.', en: 'If 2 parts give 400, 1 part gives 200, and 7 parts give 7 times 200 = 1400. First work out one, then multiply.', it: 'Se 2 parti danno 400, 1 parte dà 200, e 7 parti danno 7 per 200 = 1400. Prima si calcola per uno, poi si moltiplica.' } },,
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 7, topic: { de: 'Rechnen mit Geschwindigkeit: Weg, Zeit, Tempo', en: 'calculating with speed: distance, time, pace', it: 'calcolare con la velocità: spazio, tempo, ritmo' },
        recap: { de: 'Weg = Geschwindigkeit mal Zeit. Bei 150 m pro Sekunde sind es in 4 Sekunden 4 mal 150 = 600 m. Rückwärts: Zeit = Weg geteilt durch Geschwindigkeit.', en: 'Distance = speed times time. At 150 m per second, 4 seconds make 4 times 150 = 600 m. Backwards: time = distance divided by speed.', it: 'Spazio = velocità per tempo. A 150 m al secondo, in 4 secondi sono 4 per 150 = 600 m. Al contrario: tempo = spazio diviso velocità.' } }
    ]
  },
  title: { de: 'Toulon, 1793', en: 'Toulon, 1793', it: 'Tolone, 1793' },
  summary: { de: 'Kanonen auf die Höhe: Wie eine Kanonenkugel fliegt.', en: 'Guns up the hill: how a cannonball flies.', it: 'Cannoni sull\'altura: come vola una palla di cannone.' },
  ui: {
    unchecked: { de: 'Am 28.11.2026 von einem KI-Agenten gegen die in docs/CONTENT_NOTES.md genannten Quellen geprüft; nicht von einem Historiker oder Lehrer geprüft; Spielregeln, die von den Quellen abweichen, sind im Text markiert.', en: 'Checked on 28.11.2026 by an AI agent against the sources listed in docs/CONTENT_NOTES.md; not checked by a historian or teacher; game rules that differ from the sources are marked in the text.', it: 'Controllato il 28.11.2026 da un agente IA rispetto alle fonti elencate in docs/CONTENT_NOTES.md; non controllato da uno storico o da un insegnante; le regole del gioco che si discostano dalle fonti sono segnate nel testo.' },
    next: { de: 'Weiter', en: 'Next', it: 'Avanti' },
    tryIt: { de: 'Feuer!', en: 'Fire!', it: 'Fuoco!' },
    attempt: { de: 'Schuss', en: 'Shot', it: 'Colpo' },
    of: { de: 'von', en: 'of', it: 'di' },
    endTurn: { de: 'Zug beenden', en: 'End turn', it: 'Finisci il turno' },
    turn: { de: 'Runde', en: 'Round', it: 'Turno' },
    yourSide: { de: 'Du führst', en: 'You lead', it: 'Guidi' },
    restart: { de: 'Nochmal von vorn', en: 'Start again', it: 'Ricomincia da capo' },
    seed: { de: 'Zufallszahl', en: 'Seed', it: 'Numero casuale' },
    miss: { de: 'daneben', en: 'miss', it: 'mancato' },
    hints: { de: 'Was du weißt (rechne, bevor du schießt, Pulver ist knapp):', en: 'What you know (think before you fire, powder is scarce):', it: 'Quello che sai (ragiona prima di sparare, la polvere è poca):' },
    help: {
      de: 'Klick auf eine eigene Figur, dann auf ein grünes Feld (ziehen) oder einen rot umrandeten Gegner (angreifen). Kanonen und Schiffe schießen auf Entfernung (Zahl hinter dem Zielzeichen), manchmal daneben. Zahl oben: Stärke, unten: Lebenspunkte.',
      en: 'Click one of your tokens, then a green square (move) or an opponent with a red border (attack). Guns and ships fire at a distance (number after the target sign) and sometimes miss. Top number: strength, bottom: hit points.', it: 'Clicca su una tua pedina, poi su una casella verde (muovere) o su un avversario con il bordo rosso (attaccare). Cannoni e navi sparano a distanza (numero dopo il simbolo del bersaglio) e a volte mancano il colpo. Numero in alto: forza, in basso: punti vita.'
    },
    outcome: {
      win: { de: 'Das Fort ist genommen.', en: 'The fort is taken.', it: 'Il forte è preso.' },
      lose: { de: 'Niederlage.', en: 'Defeat.', it: 'Sconfitta.' }
    }
  },

  sides: {
    france: { name: { de: 'Frankreich', en: 'France', it: 'Francia' }, color: '#2a4fb0' },
    britain: { name: { de: 'Großbritannien', en: 'Britain', it: 'Gran Bretagna' }, color: '#b02a2a' }
  },

  unitKinds: {
    f_inf: { side: 'france', icon: 'assets/icons/infantry_line_18c.svg', iconStyle: 'mask', mark: '#4a7bd8', letter: 'I', name: { de: 'Fußsoldaten', en: 'Infantry', it: 'Fanteria' }, hp: 10, str: 4, move: 2, range: 1, tags: ['infantry'], aiGoal: 'objective' },
    f_art: { side: 'france', icon: 'assets/icons/field_gun_side.svg', iconStyle: 'mask', letter: 'K', name: { de: 'Kanone', en: 'Gun', it: 'Cannone' }, hp: 6, str: 5, move: 1, range: 2, accuracy: 0.4, tags: ['artillery'] },
    b_inf: { side: 'britain', icon: 'assets/icons/infantry_line_18c.svg', iconStyle: 'mask', mark: '#e8e8e8', letter: 'I', name: { de: 'Britische Soldaten', en: 'British infantry', it: 'Soldati britannici' }, hp: 11, str: 4, move: 2, range: 1, tags: ['infantry'] },
    b_ship: { side: 'britain', icon: 'assets/icons/galleon.svg', letter: 'S', name: { de: 'Kriegsschiff', en: 'Warship', it: 'Nave da guerra' }, hp: 14, str: 4, move: 0, range: 3, accuracy: 0.5, tags: ['ship'] }
  },

  stages: [
    {
      id: 'angle',
      type: 'task',
      title: { de: 'Der Winkel', en: 'The angle', it: 'L\'angolo' },
      intro: {
        de: 'Herbst 1793. Britische Schiffe liegen im Hafen von Toulon. Der Artillerieoffizier Napoleon Bonaparte (damals Hauptmann, ab Oktober Major) soll sie in diesem Spiel mit Kanonen vertreiben. In den Quellen nahm er die Forts über der Hafeneinfahrt, danach zog die Flotte ab. Zuerst: Wie steil muss das Rohr stehen, damit die Kugel am weitesten fliegt?',
        en: 'Autumn 1793. British ships lie in the harbour of Toulon. The artillery officer Napoleon Bonaparte (then a captain, a major from October) is to drive them out with guns in this game. In the sources he took the forts above the harbour passage, after which the fleet left. First: how steep must the barrel point so that the ball flies farthest?', it: 'Autunno 1793. Navi britanniche sono nel porto di Tolone. L\'ufficiale di artiglieria Napoleone Bonaparte (allora capitano, maggiore da ottobre) deve scacciarle con i cannoni in questo gioco. Nelle fonti conquistò i forti sopra l\'imbocco del porto, dopo di che la flotta se ne andò. Prima cosa: quanto deve essere ripida la canna perché la palla voli più lontano?'
      },
      hints: [
        { text: { de: 'Aus dem Notizbuch eines Kanoniers (gleiche Kanone, gleiches Pulver): Bei 15° landete die Kugel bei 650 m. Bei 75° landete sie auch bei 650 m.', en: 'From a gunner\'s notebook (same gun, same powder): at 15° the ball landed at 650 m. At 75° it also landed at 650 m.', it: 'Dal taccuino di un artigliere (stesso cannone, stessa polvere): a 15° la palla cadde a 650 m. A 75° cadde anch\'essa a 650 m.' }, short: { de: '15° und 75° gleich weit', en: '15° and 75° equally far', it: '15° e 75° ugualmente lontano' } },
        { text: { de: 'Weiter im Notizbuch: Bei 30° landete sie bei 1126 m, bei 60° auch bei 1126 m.', en: 'Further on in the notebook: at 30° it landed at 1126 m, at 60° also at 1126 m.', it: 'Più avanti nel taccuino: a 30° cadde a 1126 m, a 60° anche a 1126 m.' }, short: { de: '30° und 60° gleich weit, aber weiter', en: '30° and 60° equally far, but farther', it: '30° e 60° ugualmente lontano, ma più lontano' } },
        { text: { de: 'Das britische Schiff liegt 1290 m weit weg, weiter als jeder Schuss im Notizbuch.', en: 'The British ship lies 1290 m away, farther than any shot in the notebook.', it: 'La nave britannica è lontana 1290 m, più lontana di ogni tiro nel taccuino.' }, short: { de: 'das Schiff liegt noch weiter', en: 'the ship is farther still', it: 'la nave è ancora più lontana' } }
      ],
      answerFrom: [0, 1, 2],
      explain: {
        de: 'Stell den Winkel des Rohrs ein und feuere. Kanone und Pulver bleiben gleich. Du hast {shots} Schuss für Probeschüsse. (Wir rechnen ohne Luft, die die Kugel in echt bremst.)',
        en: 'Set the angle of the barrel and fire. Gun and powder stay the same. You have {shots} shots for trials. (We leave out the air, which really slows the ball down.)', it: 'Imposta l\'angolo della canna e fai fuoco. Cannone e polvere restano uguali. Hai {shots} colpi per le prove. (Calcoliamo senza l\'aria, che in realtà frena la palla.)'
      },
      variables: [{ id: 'angle', label: { de: 'Winkel des Rohrs (Grad)', en: 'Barrel angle (degrees)', it: 'Angolo della canna (gradi)' }, min: 5, max: 85, step: 5, initial: 15 }],
      constants: { v2g: 1300, target: 1290, half: 30, shots: 4 },
      judge: 'angleJudge',
      plot: { xMax: 1500, yMax: 700, xLabel: 'm' },
      maxAttempts: 4,
      feedback: {
        flat: { de: '{angle}°: Die Kugel landet bei {dist} m, {diff} m zu kurz. Ein flacher Schuss fliegt schnell vorwärts, kommt aber bald herunter.', en: '{angle}°: the ball lands at {dist} m, {diff} m short. A flat shot moves forward fast but comes down soon.', it: '{angle}°: la palla cade a {dist} m, {diff} m troppo corta. Un tiro piatto va avanti veloce, ma scende presto.' },
        steep: { de: '{angle}°: Die Kugel landet bei {dist} m, {diff} m zu kurz. Ein steiler Schuss bleibt lange oben, kommt aber kaum vorwärts.', en: '{angle}°: the ball lands at {dist} m, {diff} m short. A steep shot stays up long but hardly moves forward.', it: '{angle}°: la palla cade a {dist} m, {diff} m troppo corta. Un tiro ripido resta in alto a lungo, ma avanza a malapena.' },
        hit: { de: '{angle}°: Treffer bei {dist} m!', en: '{angle}°: hit at {dist} m!', it: '{angle}°: colpito a {dist} m!' },
        gaveUp: { de: 'Das Probepulver ist verbraucht. Die Lösung: Paare wie 15° und 75° landen gleich weit, und je näher ein Paar an der Mitte liegt, desto weiter fliegt es. Die Mitte ist 45°, halb hoch: Dort fliegt die Kugel (ohne Luft) am weitesten.', en: 'The trial powder is used up. The answer: pairs like 15° and 75° land equally far, and the closer a pair is to the middle, the farther it flies. The middle is 45°, halfway up: there the ball flies farthest (without air).', it: 'La polvere per le prove è finita. La soluzione: coppie come 15° e 75° cadono alla stessa distanza, e più una coppia è vicina al centro, più lontano vola. Il centro è 45°, a metà altezza: lì la palla vola più lontano (senza aria).' }
      },
      reward: {
        unlock: 'gunRange', byAttempt: [1, 1, 1, 0], onFail: 0,
        text: { de: 'Deine Kanonen schießen in der Schlacht {gunRange} Feld(er) weiter.', en: 'Your guns reach {gunRange} square(s) farther in the battle.', it: 'I tuoi cannoni sparano {gunRange} casella/e più lontano in battaglia.' }
      }
    },
    {
      id: 'powder',
      type: 'task',
      title: { de: 'Das Pulver', en: 'The powder', it: 'La polvere' },
      intro: {
        de: 'Jetzt bleibt der Winkel bei 45°. Am Ufer steht eine britische Batterie. Wie viel Pulver brauchst du, damit die Kugel genau dort landet? In diesem Spiel ändern wir das Pulver, um den Zusammenhang zu zeigen. In den Quellen hatten Kanonen eine feste Ladung; die Entfernung stellte man mit dem Winkel ein.',
        en: 'Now the angle stays at 45°. On the shore stands a British battery. How much powder do you need for the ball to land right there? In this game we change the powder to show the connection. In the sources guns had a fixed charge; the distance was set with the angle.', it: 'Adesso l\'angolo resta a 45°. Sulla riva c\'è una batteria britannica. Quanta polvere ti serve perché la palla cada proprio lì? In questo gioco cambiamo la polvere per mostrare il legame. Nelle fonti i cannoni avevano una carica fissa; la distanza si regolava con l\'angolo.'
      },
      hints: [
        { text: { de: 'Notizbuch: 2 Schaufeln Pulver, Winkel 45° → die Kugel landet bei 400 m.', en: 'Notebook: 2 scoops of powder, angle 45° → the ball lands at 400 m.', it: 'Taccuino: 2 palette di polvere, angolo 45° → la palla cade a 400 m.' }, short: { de: '2 Schaufeln = 400 m', en: '2 scoops = 400 m', it: '2 palette = 400 m' } },
        { text: { de: 'In diesem Spiel: Doppelt so viel Pulver, doppelt so weit (ohne Luft). Die Kugel wird schneller, und eine schnellere Kugel bleibt auch länger in der Luft.', en: 'In this game: twice the powder, twice as far (without air). The ball gets faster, and a faster ball also stays in the air longer.', it: 'In questo gioco: il doppio di polvere, il doppio della distanza (senza aria). La palla diventa più veloce, e una palla più veloce resta anche più a lungo in aria.' }, short: { de: 'doppelt Pulver = doppelt weit', en: 'twice the powder = twice as far', it: 'il doppio di polvere = il doppio della distanza' } },
        { text: { de: 'In diesem Spiel hält das Rohr höchstens 8 Schaufeln aus. Mit mehr platzt es.', en: 'In this game the barrel stands at most 8 scoops. With more it bursts.', it: 'In questo gioco la canna regge al massimo 8 palette. Con di più scoppia.' }, short: { de: 'höchstens 8 Schaufeln', en: 'at most 8 scoops', it: 'al massimo 8 palette' } },
        { text: { de: 'Die britische Batterie ist 1400 m entfernt.', en: 'The British battery is 1400 m away.', it: 'La batteria britannica è a 1400 m di distanza.' }, short: { de: 'Ziel 1400 m', en: 'target 1400 m', it: 'bersaglio a 1400 m' } }
      ],
      answerFrom: [0, 1, 3],
      explain: {
        de: 'Stell die Pulvermenge ein und feuere. Du hast {shots} Schuss für Probeschüsse.',
        en: 'Set the amount of powder and fire. You have {shots} shots for trials.', it: 'Imposta la quantità di polvere e fai fuoco. Hai {shots} colpi per le prove.'
      },
      variables: [{ id: 'charge', label: { de: 'Pulver (Schaufeln)', en: 'Powder (scoops)', it: 'Polvere (palette)' }, min: 1, max: 10, step: 1, initial: 2 }],
      constants: { perScoop: 200, target: 1400, half: 50, maxSafe: 8, shots: 4 },
      judge: 'powderJudge',
      plot: { xMax: 1800, yMax: 500, xLabel: 'm' },
      maxAttempts: 4,
      feedback: {
        short: { de: '{charge} Schaufeln: Landet bei {dist} m, {diff} m zu kurz.', en: '{charge} scoops: lands at {dist} m, {diff} m short.', it: '{charge} palette: cade a {dist} m, {diff} m troppo corta.' },
        long: { de: '{charge} Schaufeln: Landet bei {dist} m, {over} m zu weit.', en: '{charge} scoops: lands at {dist} m, {over} m too far.', it: '{charge} palette: cade a {dist} m, {over} m troppo lontano.' },
        hit: { de: '{charge} Schaufeln: Treffer bei {dist} m!', en: '{charge} scoops: hit at {dist} m!', it: '{charge} palette: colpito a {dist} m!' },
        burst: { de: '{charge} Schaufeln: Das Rohr platzt! (Niemand ist verletzt, aber eine neue Kanone kostet Zeit.) Mehr als {maxSafe} geht nicht.', en: '{charge} scoops: the barrel bursts! (Nobody is hurt, but a new gun costs time.) More than {maxSafe} is not possible.', it: '{charge} palette: la canna scoppia! (Nessuno si fa male, ma un cannone nuovo richiede tempo.) Più di {maxSafe} non è possibile.' },
        gaveUp: { de: 'Das Probepulver ist verbraucht. Die Lösung: 2 Schaufeln = 400 m, also 1 Schaufel = 200 m. 1400 m geteilt durch 200 m sind 7 Schaufeln, und 7 ist weniger als 8.', en: 'The trial powder is used up. The answer: 2 scoops = 400 m, so 1 scoop = 200 m. 1400 m divided by 200 m is 7 scoops, and 7 is less than 8.', it: 'La polvere per le prove è finita. La soluzione: 2 palette = 400 m, quindi 1 paletta = 200 m. 1400 m diviso 200 m fa 7 palette, e 7 è meno di 8.' }
      },
      reward: {
        unlock: 'aim', byAttempt: [3, 2, 1, 1], onFail: 0,
        text: { de: 'Treffsicherheit deiner Kanonen: Stufe {aim} von 3.', en: 'Your guns\' accuracy: level {aim} of 3.', it: 'Precisione dei tuoi cannoni: livello {aim} su 3.' }
      }
    },
    {
      id: 'hill',
      type: 'task',
      title: { de: 'Die Höhe', en: 'The height', it: 'L\'altura' },
      requires: [{ stage: 'angle', success: true }],
      skipText: {
        de: 'Im Spiel bekommst du den Hügel nur, wenn du den besten Winkel kennst. Deine Kanonen bleiben unten. (Spiel nochmal, dann kommst du auch hierher.)',
        en: 'In the game you only get the hill if you know the best angle. Your guns stay down below. (Play again and you get here too.)', it: 'Nel gioco ottieni la collina solo se conosci l\'angolo migliore. I tuoi cannoni restano giù. (Rigioca e arriverai anche qui.)'
      },
      intro: {
        de: 'In diesem Spiel stehen Kanonen auf einem Hügel über dem Hafen und schießen waagrecht hinunter auf die Schiffe. In den Quellen ist ein solcher Schuss nicht belegt; die Franzosen bauten Batterien und stürmten die Forts. Auf welche Höhe muss die Batterie, damit die Kugel das Schiff trifft?',
        en: 'In this game guns stand on a hill above the harbour and fire level, straight out, down onto the ships. In the sources such a shot is not documented; the French built batteries and stormed the forts. At what height must the battery stand for the ball to hit the ship?', it: 'In questo gioco i cannoni stanno su una collina sopra il porto e sparano in orizzontale verso il basso, sulle navi. Nelle fonti un tiro così non è documentato; i Francesi costruirono batterie e presero d\'assalto i forti. A che altezza deve stare la batteria perché la palla colpisca la nave?'
      },
      hints: [
        { text: { de: 'Lässt man eine Kugel fallen, braucht sie für 20 m Höhe 2 Sekunden und für 80 m Höhe 4 Sekunden.', en: 'If you drop a ball, it takes 2 seconds to fall 20 m and 4 seconds to fall 80 m.', it: 'Se lasci cadere una palla, ci mette 2 secondi per cadere di 20 m e 4 secondi per cadere di 80 m.' }, short: { de: '80 m fallen = 4 Sekunden', en: 'falling 80 m = 4 seconds', it: 'cadere di 80 m = 4 secondi' } },
        { text: { de: 'In diesem Spiel fliegt eine waagrecht abgefeuerte Kugel jede Sekunde 150 m nach vorn (eine echte Kanonenkugel ist am Rohr mehr als doppelt so schnell). Dabei fällt sie genauso schnell wie eine fallen gelassene Kugel.', en: 'In this game a ball fired level moves 150 m forward every second (a real cannonball is more than twice as fast at the muzzle). Meanwhile it falls just as fast as a dropped ball.', it: 'In questo gioco una palla sparata in orizzontale avanza di 150 m ogni secondo (una vera palla di cannone è, alla bocca, più di due volte più veloce). Nel frattempo cade veloce quanto una palla lasciata cadere.' }, short: { de: '150 m pro Sekunde nach vorn', en: '150 m forward per second', it: '150 m al secondo in avanti' } },
        { text: { de: 'Das Schiff liegt 600 m vom Fuß des Hügels entfernt.', en: 'The ship lies 600 m from the foot of the hill.', it: 'La nave è a 600 m dal piede della collina.' }, short: { de: 'Schiff bei 600 m', en: 'ship at 600 m', it: 'nave a 600 m' } }
      ],
      answerFrom: [0, 1, 2],
      explain: {
        de: 'Wähle die Höhe der Batterie über dem Wasser und feuere waagrecht. Du hast {shots} Schuss für Probeschüsse.',
        en: 'Choose the height of the battery above the water and fire level. You have {shots} shots for trials.', it: 'Scegli l\'altezza della batteria sopra l\'acqua e spara in orizzontale. Hai {shots} colpi per le prove.'
      },
      variables: [{ id: 'height', label: { de: 'Höhe der Batterie (m)', en: 'Height of the battery (m)', it: 'Altezza della batteria (m)' }, min: 10, max: 120, step: 10, initial: 20 }],
      constants: { speed: 150, target: 600, half: 20, shots: 4 },
      judge: 'hillJudge',
      plot: { xMax: 800, yMax: 130, xLabel: 'm' },
      maxAttempts: 4,
      feedback: {
        short: { de: '{height} m hoch: Die Kugel ist nach {time} Sekunden unten und landet bei {dist} m, {diff} m zu kurz.', en: '{height} m high: the ball is down after {time} seconds and lands at {dist} m, {diff} m short.', it: '{height} m di altezza: la palla è giù dopo {time} secondi e cade a {dist} m, {diff} m troppo corta.' },
        long: { de: '{height} m hoch: Die Kugel ist nach {time} Sekunden unten und landet bei {dist} m, {over} m zu weit.', en: '{height} m high: the ball is down after {time} seconds and lands at {dist} m, {over} m too far.', it: '{height} m di altezza: la palla è giù dopo {time} secondi e cade a {dist} m, {over} m troppo lontano.' },
        hit: { de: '{height} m hoch: Treffer bei {dist} m!', en: '{height} m high: hit at {dist} m!', it: '{height} m di altezza: colpito a {dist} m!' },
        gaveUp: { de: 'Das Probepulver ist verbraucht. Die Lösung: 600 m bei 150 m pro Sekunde sind 4 Sekunden Flug. 4 Sekunden lang fällt eine Kugel 80 m. Also 80 m hoch.', en: 'The trial powder is used up. The answer: 600 m at 150 m per second is 4 seconds of flight. In 4 seconds a ball falls 80 m. So 80 m high.', it: 'La polvere per le prove è finita. La soluzione: 600 m a 150 m al secondo sono 4 secondi di volo. In 4 secondi una palla cade di 80 m. Quindi 80 m di altezza.' }
      },
      reward: {
        unlock: 'hill', byAttempt: [1, 1, 1, 0], onFail: 0, onSkip: 0,
        text: { de: '{hill} Kanone(n) stehen in der Schlacht auf dem Hügel.', en: '{hill} gun(s) stand on the hill in the battle.', it: '{hill} cannone/i stanno sulla collina in battaglia.' },
        skipReward: { de: 'Keine Kanone auf dem Hügel.', en: 'No gun on the hill.', it: 'Nessun cannone sulla collina.' }
      }
    },
    {
      id: 'fort',
      type: 'battle',
      title: { de: 'Das Fort', en: 'The fort', it: 'Il forte' },
      intro: {
        de: 'Dezember 1793. Über dem Hafen steht ein Fort der Verbündeten (Fort Mulgrave, von den Briten "Little Gibraltar" genannt); in der Stadt halten französische Royalisten zusammen mit britischen und anderen Truppen. In diesem Spiel kann, wer das Fort hat, mit Kanonen den ganzen Hafen beschießen. In den Quellen kontrollierten mehrere Forts die Durchfahrt zwischen innerem und äußerem Hafen. Die Schiffe im Hafen schießen auf alles, was ihnen nahe kommt.',
        en: 'December 1793. Above the harbour stands a fort of the allies (Fort Mulgrave, called "Little Gibraltar" by the British); in the town French royalists hold out together with British and other troops. In this game whoever holds the fort can fire guns across the whole harbour. In the sources several forts controlled the passage between the inner and the outer harbour. The ships in the harbour fire at anything that comes close.', it: 'Dicembre 1793. Sopra il porto c\'è un forte degli alleati (Fort Mulgrave, chiamato «Piccola Gibilterra» dai britannici); in città i realisti francesi resistono insieme a truppe britanniche e di altri paesi. In questo gioco chi tiene il forte può battere con i cannoni tutto il porto. Nelle fonti diversi forti controllavano il passaggio tra il porto interno e quello esterno. Le navi nel porto sparano su tutto ciò che si avvicina.'
      },
      goal: { de: 'Ziel: Stell eine eigene Figur auf das Fort (Stern) und halte es bis zum Ende einer Runde. Du hast 8 Runden.', en: 'Goal: put one of your tokens on the fort (star) and hold it to the end of a round. You have 8 rounds.', it: 'Obiettivo: porta una tua pedina sul forte (stella) e tienilo fino alla fine di un turno. Hai 8 turni.' },
      playerSide: 'france',
      enemySide: 'britain',
      end: {
        win: [{ type: 'hold', side: 'player', cells: [[7, 2]], rounds: 1 }],
        lose: [{ type: 'eliminate', side: 'player', kinds: ['f_inf', 'f_art'] }],
        maxTurns: 8, turnLimitResult: 'lose'
      },
      damageSpread: [-2, 2],
      kindMods: [
        { unlock: 'gunRange', kind: 'f_art', stat: 'range', per: 1 },
        { unlock: 'aim', kind: 'f_art', stat: 'accuracy', per: 0.1, max: 0.95 }
      ],
      map: {
        w: 10, h: 7,
        defaultTerrain: 'land',
        terrainKinds: {
          land: { tile: 'assets/tiles/t_meadow.svg', cost: 1, color: '#d9e8b0', name: { de: 'Land', en: 'Land', it: 'Terra' } },
          hill: { tile: 'assets/tiles/t_hilltop.svg', cost: 2, color: '#b8a878', rangeBonus: 1, cover: 1, name: { de: 'Hügel (Kanonen +1 Reichweite)', en: 'Hill (guns +1 range)', it: 'Collina (cannoni +1 di gittata)' } },
          fort: { tile: 'assets/tiles/t_steep_slope.svg', tint: 'rgba(120,120,120,0.55)', cost: 1, color: '#a0a0a0', cover: 2, name: { de: 'Fort (schützt)', en: 'Fort (gives cover)', it: 'Forte (dà riparo)' } },
          water: { tile: 'assets/tiles/t_sea.svg', cost: null, color: '#7fb3e0', name: { de: 'Hafen', en: 'Harbour', it: 'Porto' } }
        },
        legend: { '.': 'land', 'h': 'hill', 'F': 'fort', '~': 'water' },
        rows: [
          '....hh...~',
          '....hh...~',
          '.......F.~',
          '........~~',
          '....~~~~~~',
          '...~~~~~~~',
          '..~~~~~~~~'
        ]
      },
      setup: [
        { kind: 'f_inf', side: 'france', cells: [[1, 1], [1, 2], [1, 3], [0, 2]] },
        { kind: 'f_art', side: 'france', cells: [[5, 1], [4, 1]], fromUnlock: 'hill', stay: true },
        { kind: 'f_art', side: 'france', cells: [[2, 2], [2, 4]], skipFromUnlock: 'hill' },
        { kind: 'b_inf', side: 'britain', cells: [[7, 2], [8, 2]], stay: true },
        { kind: 'b_inf', side: 'britain', cells: [[6, 1], [6, 3]] },
        { kind: 'b_ship', side: 'britain', cells: [[6, 4], [8, 4], [9, 1]] }
      ]
    },
    {
      id: 'debrief',
      type: 'debrief',
      title: { de: 'Was ist passiert?', en: 'What happened?', it: 'Che cosa è successo?' },
      lines: [
        { when: { var: 'fort_outcome', eq: 'win' }, text: { de: 'Du hast das Fort in Runde {fort_turns} genommen und gehalten.', en: 'You took and held the fort in round {fort_turns}.', it: 'Hai preso il forte e lo hai tenuto al turno {fort_turns}.' } },
        { when: { var: 'fort_reason', eq: 'turns' }, text: { de: 'Die Zeit ist um: Das Fort blieb britisch.', en: 'Time ran out: the fort stayed British.', it: 'Il tempo è scaduto: il forte è rimasto britannico.' } },
        { when: { var: 'fort_reason', eq: 'eliminate' }, text: { de: 'Deine Soldaten und Kanonen sind verloren.', en: 'Your soldiers and guns are lost.', it: 'I tuoi soldati e cannoni sono perduti.' } },
        { when: { var: 'gunRange', gt: 0 }, text: { de: 'Winkel: Weil du den besten Winkel kanntest, reichten deine Kanonen {gunRange} Feld(er) weiter.', en: 'Angle: because you knew the best angle, your guns reached {gunRange} square(s) farther.', it: 'Angolo: poiché conoscevi l\'angolo migliore, i tuoi cannoni arrivavano {gunRange} casella/e più lontano.' } },
        { when: { var: 'gunRange', eq: 0 }, text: { de: 'Winkel: Ohne den besten Winkel reichten deine Kanonen nur 2 Felder.', en: 'Angle: without the best angle your guns reached only 2 squares.', it: 'Angolo: senza l\'angolo migliore i tuoi cannoni arrivavano solo a 2 caselle.' } },
        { when: { var: 'aim', gt: 0 }, text: { de: 'Pulver: Weil du die Pulvermenge ausrechnen konntest, trafen deine Kanonen öfter (Stufe {aim}). Sie haben {misses_f_art}-mal danebengeschossen und {dmg_f_art} Schaden gemacht.', en: 'Powder: because you could work out the powder, your guns hit more often (level {aim}). They missed {misses_f_art} times and dealt {dmg_f_art} damage.', it: 'Polvere: poiché hai saputo calcolare la polvere, i tuoi cannoni colpivano più spesso (livello {aim}). Hanno mancato il bersaglio {misses_f_art} volte e inflitto {dmg_f_art} danni.' } },
        { when: { var: 'aim', eq: 0 }, text: { de: 'Pulver: Ohne die richtige Pulvermenge ging fast jeder zweite Schuss daneben ({misses_f_art}-mal).', en: 'Powder: without the right amount of powder more than half the shots missed ({misses_f_art} times).', it: 'Polvere: senza la giusta quantità di polvere quasi un colpo su due ha mancato il bersaglio ({misses_f_art} volte).' } },
        { when: { var: 'hill', gt: 0 }, text: { de: 'Höhe: {hill} Kanone(n) standen auf dem Hügel. In diesem Spiel reichten sie von oben ein Feld weiter, und die Schiffe kamen nicht an sie heran (in den Quellen nicht belegt).', en: 'Height: {hill} gun(s) stood on the hill. In this game they reached one square farther from up there, and the ships could not reach them (not documented in the sources).', it: 'Altezza: {hill} cannone/i stavano sulla collina. In questo gioco da lassù arrivavano una casella più lontano, e le navi non potevano raggiungerli (non documentato nelle fonti).' } },
        { when: { var: 'hill_skipped', eq: true }, text: { de: 'Höhe: Den Hügel gab es nicht, weil die Winkel-Aufgabe nicht geklappt hat.', en: 'Height: there was no hill, because the angle task did not work out.', it: 'Altezza: la collina non c\'era, perché il compito dell\'angolo non è riuscito.' } },
        { text: { de: 'Die Antworten steckten in den Hinweisen. Winkel: {hints_angle}. Pulver: {hints_powder}. Höhe: {hints_hill}.', en: 'The answers were in the hints. Angle: {hints_angle}. Powder: {hints_powder}. Height: {hints_hill}.', it: 'Le risposte erano nei suggerimenti. Angolo: {hints_angle}. Polvere: {hints_powder}. Altezza: {hints_hill}.' } },
        { text: { de: 'Merke 1: Ohne Luft fliegt eine Kugel bei 45° am weitesten. Mit Luft, wie bei einer echten Kanonenkugel, ist der beste Winkel etwas flacher.', en: 'Remember 1: without air a ball flies farthest at 45°. With air, as with a real cannonball, the best angle is somewhat flatter.', it: 'Ricorda 1: senza aria una palla vola più lontano a 45°. Con l\'aria, come per una vera palla di cannone, l\'angolo migliore è un po\' più piatto.' } },
        { text: { de: 'Merke 2: In diesem Spiel macht mehr Pulver die Kugel schneller, und sie fliegt viel weiter; zu viel Pulver lässt das Rohr platzen.', en: 'Remember 2: in this game more powder makes the ball faster, and it flies much farther; too much powder bursts the barrel.', it: 'Ricorda 2: in questo gioco più polvere rende la palla più veloce, e vola molto più lontano; troppa polvere fa scoppiare la canna.' } },
        { text: { de: 'Merke 3: Von einem Hügel fliegt derselbe Schuss weiter, weil die Kugel länger fällt.', en: 'Remember 3: from a hill the same shot goes farther, because the ball takes longer to fall.', it: 'Ricorda 3: da una collina lo stesso tiro va più lontano, perché la palla cade più a lungo.' } },
        { text: { de: 'In echt: Im Dezember 1793 nahmen die Franzosen die Forts über dem Hafen von Toulon; Bonaparte hatte die Kanonen dafür aufgestellt, und die britische Flotte verließ den Hafen. Die Verbündeten verbrannten beim Abzug Teile der Flotte und des Arsenals; etwa 15 000 Einwohner verließen die Stadt mit ihnen. Nach der Rückeroberung ließ der Konvent etwa 700 bis 800 Gefangene hinrichten.', en: 'In real life: in December 1793 the French took the forts above the harbour of Toulon; Bonaparte had placed the guns for it, and the British fleet left the harbour. When leaving, the allies burned parts of the fleet and the arsenal; about 15,000 inhabitants left the town with them. After the reconquest the Convention had about 700 to 800 prisoners executed.', it: 'In realtà: nel dicembre 1793 i Francesi presero i forti sopra il porto di Tolone; Bonaparte aveva piazzato i cannoni per questo, e la flotta britannica lasciò il porto. Durante la partenza gli alleati bruciarono parti della flotta e dell\'arsenale; circa 15.000 abitanti lasciarono la città con loro. Dopo la riconquista la Convenzione fece giustiziare circa 700-800 prigionieri.' } }
      ]
    }
  ],

  // The only code in this episode: the flight of a ball without air, and three judges built on it.
  rules: {
    flight: function (v, deg, h) {
      var th = deg * Math.PI / 180, vx = v * Math.cos(th), vy = v * Math.sin(th), g = 10;
      var T = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g, path = [];
      for (var i = 0; i <= 24; i++) { var t = T * i / 24; path.push([vx * t, h + vy * t - g * t * t / 2]); }
      return { dist: vx * T, time: T, path: path };
    },
    near: function (c, d, extra) {
      var m = { dist: Math.round(d), target: c.target, diff: Math.round(c.target - d), over: Math.round(d - c.target), shots: c.shots };
      Object.keys(extra).forEach(function (k) { m[k] = extra[k]; });
      return m;
    },
    angleJudge: function (values, st) {
      var c = st.constants, f = this.flight(Math.sqrt(c.v2g * 10), values.angle, 0);
      var res = { metrics: this.near(c, f.dist, { angle: values.angle }), scene: { targets: [{ x0: c.target - c.half, x1: c.target + c.half, label: c.target + ' m' }], path: f.path } };
      if (Math.abs(f.dist - c.target) <= c.half) { res.outcome = 'hit'; res.success = true; }
      else { res.outcome = values.angle < 45 ? 'flat' : 'steep'; res.success = false; }
      return res;
    },
    powderJudge: function (values, st) {
      var c = st.constants, scene = { targets: [{ x0: c.target - c.half, x1: c.target + c.half, label: c.target + ' m' }] };
      if (values.charge > c.maxSafe) {
        scene.burst = true; scene.path = [];
        return { outcome: 'burst', success: false, metrics: { charge: values.charge, maxSafe: c.maxSafe, shots: c.shots }, scene: scene };
      }
      var f = this.flight(Math.sqrt(c.perScoop * values.charge * 10), 45, 0);
      scene.path = f.path;
      var d = f.dist, out = Math.abs(d - c.target) <= c.half ? 'hit' : d < c.target ? 'short' : 'long';
      return { outcome: out, success: out === 'hit', metrics: this.near(c, d, { charge: values.charge, maxSafe: c.maxSafe }), scene: scene };
    },
    hillJudge: function (values, st) {
      var c = st.constants, f = this.flight(c.speed, 0, values.height);
      var d = f.dist, out = Math.abs(d - c.target) <= c.half ? 'hit' : d < c.target ? 'short' : 'long';
      return {
        outcome: out, success: out === 'hit',
        metrics: this.near(c, d, { height: values.height, time: Math.round(f.time * 10) / 10 }),
        scene: { platformH: values.height, targets: [{ x0: c.target - c.half, x1: c.target + c.half, label: c.target + ' m' }], path: f.path }
      };
    }
  },
  expect: { answers: { angle: { angle: 45 }, powder: { charge: 7 }, hill: { height: 80 } }, winSeed: 1 }
};
