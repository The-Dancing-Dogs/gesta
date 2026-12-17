// Episode data: Hannibal, 218 BC. Everything here is data except ep.rules.raftJudge and ep.rules.raftDraw (see docs/DEVELOPMENT.md).
// Content checked on 28.11.2026 by an AI agent, not by a historian or teacher: see docs/CONTENT_NOTES.md.
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};
Gesta.episodes = Gesta.episodes || {};

Gesta.episodes.hannibal_rhone = {
  id: 'hannibal_rhone',
  order: -218,
  cover: { src: 'assets/covers/motte_rhone_1878.jpg', credit: "Henri-Paul Motte, 'Hannibal traverse le Rhone', painting of 1878 (a 19th-century imagination: the towers on the elephants are not attested), public domain" },
  music: { reading: "assets/music/bach_goldberg_aria.mp3", battle: "assets/music/macleod_prelude_and_action.mp3" },
  credits: [
    { what: "Music (assets/music/bach_goldberg_aria.mp3): J. S. Bach, Goldberg Variations BWV 988, Aria da capo", author: "Kimiko Ishizaka (Open Goldberg Variations)", licence: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_J.S._Bach-_-Open-_Goldberg_Variations,_BWV_988_(Piano)_-_31_Aria_da_Capo_%C3%A8_Fine.mp3" },
    { what: "Music (assets/music/macleod_prelude_and_action.mp3): \"Prelude and Action\"", author: "Kevin MacLeod (incompetech.com)", licence: "CC BY 4.0 (Creative Commons: By Attribution 4.0 License)", url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Prelude%20and%20Action.mp3" },
    { what: 'Terrain tiles (assets/tiles/t_meadow.svg, t_river.svg)', author: 'drawn by an AI agent for this game', licence: 'not taken from any source', url: '' },
    { what: 'Horse head icon (assets/icons/horse-head.svg)', author: 'Delapouite, game-icons.net', licence: 'CC BY 3.0', url: 'https://game-icons.net/1x1/delapouite/horse-head.html' },
    { what: 'Elephant icon (assets/icons/elephant.svg)', author: 'Delapouite, game-icons.net', licence: 'CC BY 3.0', url: 'https://game-icons.net/1x1/delapouite/elephant.html' },
    { what: 'Roman shield icon (assets/icons/roman-shield.svg)', author: 'Delapouite, game-icons.net', licence: 'CC BY 3.0', url: 'https://game-icons.net/1x1/delapouite/roman-shield.html' },
    { what: "Painting 'Hannibal traverse le Rhone' of 1878 (assets/covers/motte_rhone_1878.jpg)", author: 'Henri-Paul Motte (painted 1878)', licence: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Hannibal_traverse_le_Rh%C3%B4ne_Henri_Motte_1878.jpg' }
  ],
  defaultLang: 'de',
  languages: ['de', 'en', 'it'],
  needs: {
    from: 6,
    note: { de: 'Alle Zahlen stehen in den Hinweisen. Du musst nur damit rechnen können; die Karten erklären die Idee noch einmal.', en: 'All numbers are in the hints. You only have to be able to calculate with them; the cards explain each idea again.', it: 'Tutti i numeri sono nei suggerimenti. Devi solo saperci calcolare; le schede spiegano di nuovo ogni idea.' },
    items: [
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 6, topic: { de: 'Proportionale Zuordnungen (Dreisatz)', en: 'proportional relations (rule of three)', it: 'grandezze direttamente proporzionali (regola del tre)' },
        recap: { de: 'Wenn 1 Stamm 200 kg trägt, tragen 2 Stämme 400 kg und 10 Stämme 2000 kg. Rechne erst für einen, dann mal die Anzahl. Rückwärts geht es auch: Last geteilt durch das, was einer trägt, ergibt die Anzahl.', en: 'If 1 log carries 200 kg, 2 logs carry 400 kg and 10 logs carry 2000 kg. First work out one, then multiply by the number. It works backwards too: the load divided by what one carries gives the number.', it: 'Se 1 tronco porta 200 kg, 2 tronchi portano 400 kg e 10 tronchi portano 2000 kg. Prima calcoli per uno, poi moltiplichi per il numero. Funziona anche al contrario: il carico diviso per quello che porta uno dà il numero.' } },
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 5, topic: { de: 'Schriftlich dividieren, mit Rest aufrunden', en: 'long division, rounding a remainder up', it: 'divisione scritta, arrotondare per eccesso' },
        recap: { de: 'Teilen heißt: Wie oft passt die eine Zahl in die andere? 1800 geteilt durch 200: Streiche bei beiden zwei Nullen, dann ist es 18 geteilt durch 2 = 9. Bleibt ein Rest (zum Beispiel 8,4), brauchst du hier die nächste ganze Zahl nach oben (9), sonst reicht es nicht.', en: 'Dividing means: how many times does one number fit into the other? 1800 divided by 200: cross out two zeros in both, then it is 18 divided by 2 = 9. If there is a remainder (for example 8.4), here you need the next whole number up (9), or it will not be enough.', it: 'Dividere significa: quante volte una cifra sta nell\'altra? 1800 diviso 200: togli due zeri da entrambe, e fa 18 diviso 2 = 9. Se resta un resto (per esempio 8,4), qui ti serve il numero intero più grande successivo (9), altrimenti non basta.' } },
      { subject: { de: 'Naturwissenschaften', en: 'Science', it: 'Scienze naturali' }, grade: 6, topic: { de: 'Schwimmen, Sinken und Auftrieb', en: 'floating, sinking and buoyancy', it: 'galleggiare, affondare e spinta di galleggiamento' },
        recap: { de: 'Ein Körper im Wasser schiebt Wasser zur Seite, und dieses Wasser drückt ihn nach oben. Wiegt er weniger als das Wasser, das er wegschiebt, schwimmt er, und der Unterschied ist das, was er zusätzlich tragen kann. Beispiel: Ein Stamm von 300 kg, der ganz unter Wasser 500 kg wegdrückt, trägt noch 200 kg.', en: 'A body in water pushes water aside, and that water pushes it up. If it weighs less than the water it pushes away, it floats, and the difference is what it can carry extra. Example: a log of 300 kg that pushes away 500 kg when fully under water can still carry 200 kg.', it: 'Un corpo nell\'acqua sposta l\'acqua, e quell\'acqua lo spinge verso l\'alto. Se pesa meno dell\'acqua che sposta, galleggia, e la differenza è quello che può portare in più. Esempio: un tronco di 300 kg che, sott\'acqua, sposta 500 kg, porta ancora 200 kg.' } },
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 6, topic: { de: 'Brüche: Anteile eines Ganzen', en: 'fractions: parts of a whole', it: 'frazioni: parti di un intero' },
        recap: { de: 'Ein Fünftel ist 1 von 5 gleich großen Teilen. Bleibt ein Fünftel frei, darf man nur 4 von 5 Teilen nutzen. 4 von 5 Teilen von 1000: 1000 geteilt durch 5 = 200, mal 4 = 800.', en: 'A fifth is 1 of 5 equal parts. If one fifth stays free, you may use only 4 of the 5 parts. 4 of 5 parts of 1000: 1000 divided by 5 = 200, times 4 = 800.', it: 'Un quinto è 1 di 5 parti uguali. Se un quinto resta libero, puoi usare solo 4 parti su 5. 4 parti su 5 di 1000: 1000 diviso 5 = 200, per 4 = 800.' } }
    ]
  },
  title: { de: 'Hannibal, 218 v. Chr.', en: 'Hannibal, 218 BC', it: 'Annibale, 218 a.C.' },
  summary: { de: 'Elefanten über die Rhône: Schwimmen und Tragkraft.', en: 'Elephants across the Rhône: floating and load.', it: 'Elefanti attraverso il Rodano: galleggiamento e portata.' },
  ui: {
    unchecked: { de: 'Am 28.11.2026 von einem KI-Agenten gegen die in docs/CONTENT_NOTES.md genannten Quellen geprüft; nicht von einem Historiker oder Lehrer geprüft; Spielregeln, die von den Quellen abweichen, sind im Text markiert.', en: 'Checked on 28.11.2026 by an AI agent against the sources listed in docs/CONTENT_NOTES.md; not checked by a historian or teacher; game rules that differ from the sources are marked in the text.', it: 'Controllato il 28.11.2026 da un agente IA rispetto alle fonti elencate in docs/CONTENT_NOTES.md; non controllato da uno storico o da un insegnante; le regole del gioco che si discostano dalle fonti sono segnate nel testo.' },
    next: { de: 'Weiter', en: 'Next', it: 'Avanti' },
    tryIt: { de: 'Floß bauen und ausprobieren', en: 'Build the raft and try it', it: 'Costruisci la zattera e provala' },
    attempt: { de: 'Versuch', en: 'Try', it: 'Tentativo' },
    of: { de: 'von', en: 'of', it: 'di' },
    endTurn: { de: 'Zug beenden', en: 'End turn', it: 'Finisci il turno' },
    turn: { de: 'Runde', en: 'Round', it: 'Turno' },
    yourSide: { de: 'Du führst', en: 'You lead', it: 'Guidi' },
    restart: { de: 'Nochmal von vorn', en: 'Start again', it: 'Ricomincia da capo' },
    seed: { de: 'Zufallszahl', en: 'Seed', it: 'Numero casuale' },
    hints: { de: 'Was du weißt (daraus kannst du die Antwort ausrechnen):', en: 'What you know (you can work out the answer from this):', it: 'Quello che sai (da qui puoi calcolare la risposta):' },
    help: {
      de: 'Klick auf eine eigene Figur, dann auf ein grünes Feld (ziehen) oder einen roten Gegner (angreifen). Zahl oben: Stärke, unten: Lebenspunkte.',
      en: 'Click one of your tokens, then a green square (move) or a red opponent (attack). Top number: strength, bottom: hit points.', it: 'Clicca su una tua pedina, poi su una casella verde (muovere) o su un avversario rosso (attaccare). Numero in alto: forza, in basso: punti vita.'
    },
    outcome: {
      win: { de: 'Die Römer wurden an der Trebia geschlagen.', en: 'The Romans were beaten at the Trebia.', it: 'I Romani sono stati sconfitti alla Trebbia.' },
      lose: { de: 'Niederlage.', en: 'Defeat.', it: 'Sconfitta.' },
      draw: { de: 'Unentschieden: Die Römer halten stand.', en: 'Draw: the Romans hold their ground.', it: 'Pareggio: i Romani resistono.' }
    }
  },

  sides: {
    carthage: { name: { de: 'Karthago', en: 'Carthage', it: 'Cartagine' }, color: '#c8742a' },
    rome: { name: { de: 'Rom', en: 'Rome', it: 'Roma' }, color: '#8a2be2' }
  },

  unitKinds: {
    c_inf: { side: 'carthage', letter: 'I', name: { de: 'Fußsoldaten', en: 'Infantry', it: 'Fanteria' }, hp: 10, str: 5, move: 2, range: 1, tags: ['infantry'] },
    c_cav: { side: 'carthage', mark: '#f0a030', letter: 'R', icon: 'assets/icons/horse-head.svg', name: { de: 'Reiter', en: 'Cavalry', it: 'Cavalleria' }, hp: 8, str: 4, move: 4, range: 1, tags: ['cavalry'], bonusVs: { cavalry: 1 } },
    c_ele: { side: 'carthage', letter: 'E', icon: 'assets/icons/elephant.svg', name: { de: 'Elefant', en: 'Elephant', it: 'Elefante' }, hp: 9, str: 3, move: 2, range: 1, tags: ['elephant'], bonusVs: { cavalry: 3, infantry: 1 } },
    r_inf: { side: 'rome', letter: 'I', icon: 'assets/icons/roman-shield.svg', name: { de: 'Legionäre', en: 'Legionaries', it: 'Legionari' }, hp: 10, str: 4, move: 2, range: 1, tags: ['infantry'] },
    r_cav: { side: 'rome', mark: '#ffffff', letter: 'R', icon: 'assets/icons/horse-head.svg', name: { de: 'Römische Reiter', en: 'Roman cavalry', it: 'Cavalleria romana' }, hp: 8, str: 3, move: 4, range: 1, tags: ['cavalry'] }
  },

  stages: [
    {
      id: 'rhone',
      type: 'task',
      title: { de: 'Die Rhône', en: 'The Rhône', it: 'Il Rodano' },
      intro: {
        de: 'Herbst 218 v. Chr. Hannibal zieht mit seinem Heer von Spanien nach Italien. Vor ihm liegt die Rhône, ein breiter, schneller Fluss. Die Soldaten fahren mit Booten hinüber. Aber die Elefanten? Hannibal lässt große Flöße bauen. In diesem Spiel entscheidest du, wie viele Stämme ein Floß braucht, damit es einen Elefanten trägt. In den antiken Berichten (Polybios, Livius) war es ein großes Floß, auf das mehrere Elefanten geführt wurden, mit Erde bedeckt.',
        en: 'Autumn 218 BC. Hannibal marches his army from Spain to Italy. In front of him is the Rhône, a wide, fast river. The soldiers cross in boats. But the elephants? Hannibal has big rafts built. In this game you decide how many logs one raft needs to carry one elephant. In the ancient accounts (Polybius, Livy) it was one large raft onto which several elephants were led, covered with earth.', it: 'Autunno 218 a.C. Annibale marcia con il suo esercito dalla Spagna verso l\'Italia. Davanti a lui c\'è il Rodano, un fiume largo e veloce. I soldati lo attraversano in barca. Ma gli elefanti? Annibale fa costruire grandi zattere. In questo gioco decidi tu di quanti tronchi ha bisogno una zattera per portare un elefante. Nei resoconti antichi (Polibio, Livio) era una grande zattera su cui furono condotti più elefanti, coperta di terra.'
      },
      explain: {
        de: 'Wie viele Stämme braucht ein Floß? Lies die Hinweise und rechne, bevor du baust. Jeder Versuch kostet Zeit, und die Römer kommen näher.',
        en: 'How many logs does one raft need? Read the hints and work it out before you build. Every try costs time, and the Romans are coming closer.', it: 'Di quanti tronchi ha bisogno una zattera? Leggi i suggerimenti e calcola prima di costruire. Ogni tentativo costa tempo, e i Romani si avvicinano.'
      },
      hints: [
        { text: { de: 'Ein Baumstamm wiegt 300 kg. Ganz unter Wasser drückt er 600 kg Wasser weg. Was er weniger wiegt als dieses Wasser, kann er zusätzlich tragen.', en: 'One log weighs 300 kg. Fully under water it pushes away 600 kg of water. Whatever it weighs less than that water, it can carry on top.', it: 'Un tronco pesa 300 kg. Completamente sott\'acqua sposta 600 kg d\'acqua. Ciò che pesa in meno di quell\'acqua, può portarlo in più.' }, short: { de: 'was ein Stamm trägt', en: 'what one log carries', it: 'quanto porta un tronco' } },
        { text: { de: 'In diesem Spiel wiegt ein Elefant mit seinem Treiber 3600 kg (die Größe von Hannibals Elefanten kennen wir nicht genau).', en: 'In this game an elephant with its driver weighs 3600 kg (we do not know exactly how big Hannibal\'s elephants were).', it: 'In questo gioco un elefante con il suo conducente pesa 3600 kg (non conosciamo con precisione la taglia degli elefanti di Annibale).' }, short: { de: 'was der Elefant wiegt', en: 'what the elephant weighs', it: 'quanto pesa l\'elefante' } },
        { text: { de: 'In diesem Spiel: Ein Fünftel der Tragkraft muss frei bleiben, damit das Floß nicht untergeht, wenn es schwankt; der Elefant darf höchstens 4 von 5 Teilen davon brauchen. In den Quellen: Diese Grenze gibt es nicht. Die antiken Berichte sagen, einige Elefanten gerieten mitten im Fluss in Panik, als das Floß losgemacht wurde.', en: 'In this game: one fifth of what the raft can carry must stay unused so that the raft does not go under when it rocks; the elephant may use at most 4 parts out of 5. In the sources: there is no such limit. The ancient accounts say some elephants panicked in midstream when the raft was cast loose.', it: 'In questo gioco: un quinto della portata deve restare libero, così la zattera non affonda quando ondeggia; l\'elefante può usare al massimo 4 parti su 5. Nelle fonti: questo limite non esiste. I resoconti antichi dicono che alcuni elefanti, in mezzo al fiume, andarono nel panico quando la zattera fu slegata.' }, short: { de: 'warum ein Rand nötig ist', en: 'why a margin is needed', it: 'perché serve un margine' } }
      ],
      answerFrom: [0, 1, 2],
      draw: 'raftDraw',
      variables: [
        { id: 'logs', label: { de: 'Baumstämme pro Floß', en: 'Logs per raft', it: 'Tronchi per zattera' }, min: 1, max: 40, step: 1, initial: 6 }
      ],
      constants: { logMass: 300, logDisplace: 600, load: 3600, safeFraction: 0.8, tooWideLogs: 30 },
      judge: 'raftJudge',
      maxAttempts: 5,
      feedback: {
        sink: {
          de: '{logs} Stämme tragen zusammen nur {capacity} kg extra. Der Elefant wiegt {load} kg. Es fehlen {missing} kg: Das Floß geht unter! (In den Berichten gingen Elefanten, die ins Wasser fielen, mit dem Rüssel über Wasser an Land; ihre Treiber ertranken.)',
          en: '{logs} logs together carry only {capacity} kg extra. The elephant weighs {load} kg. That is {missing} kg short: the raft sinks! (In the accounts, elephants that fell into the water got to land with their trunks above the surface; their drivers drowned.)', it: '{logs} tronchi insieme portano solo {capacity} kg in più. L\'elefante pesa {load} kg. Mancano {missing} kg: la zattera affonda! (Nei resoconti, gli elefanti caduti in acqua raggiunsero la riva con la proboscide fuori dall\'acqua; i loro conducenti annegarono.)'
        },
        deep: {
          de: 'Es schwimmt, aber knapp: {usedPct} % der Tragkraft sind genutzt. Das Deck liegt zu tief. In diesem Spiel bekommt der Elefant dann Angst (Spielregel, nicht aus den Quellen). Du brauchst etwas mehr Stämme.',
          en: 'It floats, but only just: {usedPct} % of what it can carry is used. The deck sits too low. In this game the elephant then panics (a game rule, not from the sources). You need a few more logs.', it: 'Galleggia, ma per un soffio: {usedPct} % della portata è usato. Il ponte è troppo basso. In questo gioco l\'elefante allora si spaventa (regola del gioco, non dalle fonti). Ti servono qualche tronco in più.'
        },
        ok: {
          de: 'Geschafft! {logs} Stämme tragen {capacity} kg extra, der Elefant wiegt {load} kg. Nur {usedPct} % genutzt, das Deck bleibt trocken.',
          en: 'Done! {logs} logs carry {capacity} kg extra, the elephant weighs {load} kg. Only {usedPct} % used, the deck stays dry.', it: 'Ce l\'hai fatta! {logs} tronchi portano {capacity} kg in più, l\'elefante pesa {load} kg. Solo {usedPct} % usato, il ponte resta asciutto.'
        },
        wide: {
          de: 'Das Floß schwimmt hoch und sicher ({usedPct} %), aber {logs} Stämme sind sehr viele Bäume und das Floß ist schwer zu lenken. Es klappt trotzdem.',
          en: 'The raft floats high and safe ({usedPct} %), but {logs} logs is a lot of trees and the raft is hard to steer. It still works.', it: 'La zattera galleggia alta e sicura ({usedPct} %), ma {logs} tronchi sono tantissimi alberi e la zattera è difficile da guidare. Funziona comunque.'
        },
        gaveUp: {
          de: 'Die Zeit ist um, die Römer kommen. In diesem Spiel bleiben die Elefanten ohne passende Flöße am Ufer zurück. In den Quellen kamen alle 37 Elefanten über die Rhône. Die Lösung: {load} kg geteilt durch {perLog} kg sind {minLogs} Stämme, damit es gerade schwimmt; mit Sicherheitsrand mindestens {safeLogs}.',
          en: 'Time is up, the Romans are coming. In this game the elephants stay behind on the bank without fitting rafts. In the sources all 37 elephants got across the Rhône. The answer: {load} kg divided by {perLog} kg is {minLogs} logs to just float; with a safety margin at least {safeLogs}.', it: 'Il tempo è scaduto, i Romani arrivano. In questo gioco gli elefanti restano sulla riva senza zattere adatte. Nelle fonti tutti i 37 elefanti attraversarono il Rodano. La soluzione: {load} kg diviso {perLog} kg fa {minLogs} tronchi per galleggiare appena; con un margine di sicurezza almeno {safeLogs}.'
        }
      },
      reward: {
        unlock: 'elephants',
        byAttempt: [3, 3, 2, 1, 1],
        onFail: 0,
        text: {
          de: 'In diesem Spiel erreichen {elephants} von 3 Elefanten-Gruppen das andere Ufer (in den Quellen kamen alle 37 Elefanten hinüber).',
          en: 'In this game {elephants} of 3 elephant groups reach the other bank (in the sources all 37 elephants got across).', it: 'In questo gioco {elephants} gruppi di elefanti su 3 raggiungono l\'altra riva (nelle fonti tutti i 37 elefanti passarono).'
        }
      }
    },
    {
      id: 'trebia',
      type: 'battle',
      title: { de: 'Am Fluss Trebia', en: 'At the river Trebia', it: 'Al fiume Trebbia' },
      intro: {
        de: 'Dezember 218 v. Chr. (um die Wintersonnenwende), Norditalien. Nach den Alpen trifft Hannibal am Fluss Trebia auf ein römisches Heer. Die Römer waten durch das eiskalte Wasser. Deine Elefanten aus der Rhône-Überquerung kämpfen mit.',
        en: 'December 218 BC (around the winter solstice), northern Italy. After the Alps, Hannibal meets a Roman army at the river Trebia. The Romans wade through the ice-cold water. Your elephants from the Rhône crossing fight with you.', it: 'Dicembre 218 a.C. (intorno al solstizio d\'inverno), Italia settentrionale. Dopo le Alpi, Annibale incontra un esercito romano presso il fiume Trebbia. I Romani guadano l\'acqua gelida. I tuoi elefanti dell\'attraversamento del Rodano combattono con te.'
      },
      playerSide: 'carthage',
      enemySide: 'rome',
      maxTurns: 12,
      turnLimitResult: 'draw',
      damageSpread: [-3, 3],
      map: {
        w: 9, h: 7,
        defaultTerrain: 'plain',
        terrainKinds: {
          plain: { tile: 'assets/tiles/t_meadow.svg', cost: 1, color: '#d9e8b0', name: { de: 'Ebene', en: 'Plain', it: 'Pianura' } },
          river: { tile: 'assets/tiles/t_river.svg', cost: 2, color: '#7fb3e0', name: { de: 'Fluss (kostet 2 Schritte)', en: 'River (costs 2 steps)', it: 'Fiume (costa 2 passi)' } }
        },
        terrain: { '5,0': 'river', '5,1': 'river', '5,2': 'river', '5,3': 'river', '5,4': 'river', '5,5': 'river', '5,6': 'river' }
      },
      setup: [
        { kind: 'c_inf', side: 'carthage', cells: [[2, 1], [2, 2], [2, 4], [2, 5]] },
        { kind: 'c_cav', side: 'carthage', cells: [[1, 0], [1, 6]] },
        { kind: 'c_ele', side: 'carthage', fromUnlock: 'elephants', cells: [[3, 3], [3, 2], [3, 4]] },
        { kind: 'r_inf', side: 'rome', cells: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [8, 3], [8, 1]] },
        { kind: 'r_cav', side: 'rome', cells: [[7, 0], [7, 6]] }
      ]
    },
    {
      id: 'debrief',
      type: 'debrief',
      title: { de: 'Was ist passiert?', en: 'What happened?', it: 'Che cosa è successo?' },
      lines: [
        { when: { var: 'trebia_outcome', eq: 'win' }, text: { de: 'Du hast die Schlacht in {trebia_turns} Runden gewonnen.', en: 'You won the battle in {trebia_turns} rounds.', it: 'Hai vinto la battaglia in {trebia_turns} turni.' } },
        { when: { var: 'trebia_outcome', eq: 'lose' }, text: { de: 'Die Römer haben diesmal gewonnen.', en: 'The Romans won this time.', it: 'Questa volta hanno vinto i Romani.' } },
        { when: { var: 'trebia_outcome', eq: 'draw' }, text: { de: 'Nach {trebia_turns} Runden stand es unentschieden.', en: 'After {trebia_turns} rounds it was a draw.', it: 'Dopo {trebia_turns} turni era pareggio.' } },
        { when: { var: 'elephants', gt: 0 }, text: { de: 'Deine {elephants} Elefanten haben {dmg_c_ele} Schaden gemacht und {kills_c_ele} Gegner besiegt. Pferde scheuen vor Elefanten, darum waren sie gegen Reiter besonders stark.', en: 'Your {elephants} elephants dealt {dmg_c_ele} damage and beat {kills_c_ele} opponents. Horses shy away from elephants, so they were especially strong against cavalry.', it: 'I tuoi {elephants} elefanti hanno inflitto {dmg_c_ele} danni e sconfitto {kills_c_ele} avversari. I cavalli hanno paura degli elefanti, perciò erano particolarmente forti contro la cavalleria.' } },
        { when: { var: 'elephants', eq: 0 }, text: { de: 'Du hattest keine Elefanten, weil die Flöße nicht gepasst haben. Probier nochmal: In diesem Spiel ist die Schlacht mit Elefanten leichter.', en: 'You had no elephants because the rafts did not fit. Try again: in this game the battle is easier with elephants.', it: 'Non avevi elefanti perché le zattere non andavano bene. Riprova: in questo gioco la battaglia è più facile con gli elefanti.' } },
        { when: { var: 'rhone_attempts', gt: 1 }, text: { de: 'Bei der Rhône hast du {rhone_attempts} Versuche gebraucht.', en: 'At the Rhône you needed {rhone_attempts} tries.', it: 'Al Rodano hai avuto bisogno di {rhone_attempts} tentativi.' } },
        { text: { de: 'Die Antwort steckte in den Hinweisen: {hints_rhone}.', en: 'The answer was in the hints: {hints_rhone}.', it: 'La risposta era nei suggerimenti: {hints_rhone}.' } },
        { text: { de: 'Merke: Ein Floß mit Last schwimmt, solange es weniger wiegt als das Wasser, das es wegdrücken würde, wenn es ganz untergetaucht wäre.', en: 'Remember: a raft with its load floats as long as it weighs less than the water it would push away if it were completely under water.', it: 'Ricorda: una zattera con il suo carico galleggia finché pesa meno dell\'acqua che sposterebbe se fosse completamente sommersa.' } },
        { text: { de: 'In echt: Hannibal hat 218 v. Chr. die Schlacht an der Trebia gewonnen. Fast alle Elefanten starben bald danach in Regen, Schnee und Kälte; Polybios schreibt: alle bis auf einen.', en: 'In real life Hannibal won the battle of the Trebia in 218 BC. Almost all the elephants died soon after in rain, snow and cold; Polybius writes: all but one.', it: 'In realtà: Annibale vinse la battaglia della Trebbia nel 218 a.C. Quasi tutti gli elefanti morirono poco dopo per pioggia, neve e freddo; Polibio scrive: tutti tranne uno.' } },
        { text: { de: 'In echt kamen alle 37 Elefanten über die Rhône (Polybios 3.42, 3.46). Die Verluste im Spiel sind Spielregel.', en: 'In real life all 37 elephants got across the Rhône (Polybius 3.42, 3.46). The losses in the game are a game rule.', it: 'In realtà tutti i 37 elefanti attraversarono il Rodano (Polibio 3.42, 3.46). Le perdite nel gioco sono una regola del gioco.' } }
      ]
    }
  ],

  // The only code in this episode: the rule that judges a raft attempt.
  rules: {
    // Side view of the raft (moved here from the engine, which no longer assumes a raft). Water line at y=90.
    raftDraw: function (result, values) {
      var w = 420, logs = values.logs || 1, rw = Math.min(380, 20 + logs * 9), x0 = (w - rw) / 2;
      var s = '<svg class="raft" viewBox="0 0 ' + w + ' 170" width="100%" style="max-width:420px">';
      s += '<rect x="0" y="0" width="' + w + '" height="90" fill="#eef6ff"/>';
      if (result) {
        var d = result.metrics.depth, top = result.outcome === 'sink' ? 120 : 90 - 22 + d * 22;
        s += '<rect x="' + x0 + '" y="' + top + '" width="' + rw + '" height="22" fill="#9a6b3c" stroke="#5a3d20"/>';
        var ex = w / 2, ey = top - 26;
        s += '<ellipse cx="' + ex + '" cy="' + ey + '" rx="40" ry="24" fill="#8c8c8c"/><circle cx="' + (ex + 42) + '" cy="' + (ey - 10) + '" r="14" fill="#8c8c8c"/>';
        s += '<text x="' + ex + '" y="' + (ey + 5) + '" text-anchor="middle" font-size="12" fill="#fff">' + result.metrics.load + ' kg</text>';
      } else {
        s += '<rect x="' + x0 + '" y="40" width="' + rw + '" height="22" fill="#9a6b3c" stroke="#5a3d20" opacity="0.5"/>';
      }
      s += '<rect x="0" y="90" width="' + w + '" height="80" fill="#4a90d9" opacity="0.55"/>';
      return s + '<text x="6" y="104" font-size="11" fill="#fff">~ Rhône ~</text></svg>';
    },
    raftJudge: function (values, stage) {
      var c = stage.constants;
      var perLog = c.logDisplace - c.logMass;
      var capacity = values.logs * perLog;
      var used = c.load / capacity;
      var metrics = {
        logs: values.logs, capacity: capacity, load: c.load, perLog: perLog,
        logMass: c.logMass, logDisplace: c.logDisplace,
        missing: Math.max(0, c.load - capacity),
        usedPct: Math.round(used * 100), safePct: Math.round(c.safeFraction * 100),
        minLogs: Math.ceil(c.load / perLog), safeLogs: Math.ceil(c.load / perLog / c.safeFraction),
        depth: Math.min(1.3, used) // 1.0 = deck at the water line, above 1 = under water
      };
      if (capacity < c.load) return { outcome: 'sink', success: false, metrics: metrics };
      if (used > c.safeFraction) return { outcome: 'deep', success: false, metrics: metrics };
      if (values.logs > c.tooWideLogs) return { outcome: 'wide', success: true, metrics: metrics };
      return { outcome: 'ok', success: true, metrics: metrics };
    }
  },
  expect: { answers: { rhone: { logs: 15 } }, winSeed: 1 }
};
