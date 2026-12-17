// Episode data: Hastings, 14 October 1066 (side played: William's army). Pure data: no functions, built-in 'match' judge.
// Texts, hints, numbers and fact IDs from an unpublished working draft (not in this repository); [H..] = fact IDs of that draft's fact table
// (shown on the parent screen). Unit numbers are invented and tuned AI-vs-AI only; see docs/notes/hastings_1066.md.
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};
Gesta.episodes = Gesta.episodes || {};

Gesta.episodes.hastings_1066 = {
  id: 'hastings_1066',
  order: 1066,
  cover: { src: "assets/covers/bayeux_scene55_william.jpg", credit: "Bayeux Tapestry, scene 55 (11th century), photo Myrabella, public domain / CC0" },
  music: { reading: "assets/music/bach_goldberg_aria.mp3", battle: "assets/music/macleod_prelude_and_action.mp3" },
  credits: [
    { what: "Music (assets/music/bach_goldberg_aria.mp3): J. S. Bach, Goldberg Variations BWV 988, Aria da capo", author: "Kimiko Ishizaka (Open Goldberg Variations)", licence: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_J.S._Bach-_-Open-_Goldberg_Variations,_BWV_988_(Piano)_-_31_Aria_da_Capo_%C3%A8_Fine.mp3" },
    { what: "Music (assets/music/macleod_prelude_and_action.mp3): \"Prelude and Action\"", author: "Kevin MacLeod (incompetech.com)", licence: "CC BY 4.0 (Creative Commons: By Attribution 4.0 License)", url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Prelude%20and%20Action.mp3" },
    { what: "Archer icon (assets/icons/delapouite_archer.svg)", author: "Delapouite, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/delapouite/archer.html" },
    { what: "Spears icon (assets/icons/lorc_spears.svg)", author: "Lorc, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/lorc/spears.html" },
    { what: "Cavalry icon (assets/icons/delapouite_cavalry.svg)", author: "Delapouite, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/delapouite/cavalry.html" },
    { what: "Battle axe icon (assets/icons/lorc_battle-axe.svg)", author: "Lorc, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/lorc/battle-axe.html" },
    { what: "Terrain tiles (assets/tiles/t_meadow.svg, t_forest.svg, t_marsh.svg, t_steep_slope.svg)", author: "drawn by an AI agent for this game", licence: "not taken from any source", url: "" },
    { what: "Bayeux Tapestry, scene 55, William on the battlefield (assets/covers/bayeux_scene55_william.jpg), embroidery of the 11th century", author: "Unknown embroiderers; photo Myrabella", licence: "Public domain (work), CC0 (photo)", url: "https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_scene55_William_Hastings_battlefield.jpg" },
    { what: "Bayeux Tapestry, scene 51, Norman knights and archers (assets/covers/bayeux_scene51_knights_archers.jpg), embroidery of the 11th century", author: "Unknown embroiderers; photo Myrabella", licence: "Public domain (work), CC0 (photo)", url: "https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_scene51_Battle_of_Hastings_Norman_knights_and_archers.jpg" }
  ],
  defaultLang: 'de',
  languages: ['de', 'en', 'it'],
  title: { de: 'Hastings, 1066', en: 'Hastings, 1066', it: 'Hastings, 1066' },
  summary: { de: 'Ein Heer auf dem Marsch, eine Schildmauer auf dem Hügel: Wie öffnet man sie?', en: 'An army on the march, a shield wall on the hill: how do you open it?', it: 'Un esercito in marcia, un muro di scudi sulla collina: come si apre?' },

  needs: {
    from: 7,
    note: { de: 'Mehr brauchst du nicht: Alles Weitere steht in den Hinweisen der Aufgaben.', en: 'You need nothing more: everything else is in the hints of the tasks.', it: 'Non ti serve altro: tutto il resto è nei suggerimenti dei compiti.' },
    items: [
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 5,
        topic: { de: 'Schriftlich dividieren', en: 'Written division', it: 'Divisione in colonna' },
        recap: { de: 'Teilen heißt: Wie oft passt eine Zahl in eine andere? 100 : 12 geht nicht genau auf: 12 passt 8-mal in 100 (8 × 12 = 96), es bleibt ein Rest von 4. Also ist das Ergebnis etwas mehr als 8.', en: 'Dividing means: how many times does one number fit into another? 100 / 12 does not come out exactly: 12 fits 8 times into 100 (8 × 12 = 96), with 4 left over. So the result is a little more than 8.', it: 'Dividere vuol dire: quante volte un numero sta dentro un altro? 100 : 12 non viene esatto: 12 sta 8 volte in 100 (8 × 12 = 96), e resta 4. Quindi il risultato è un po\' più di 8.' } },
      { subject: { de: 'Gesellschaftswissenschaften', en: 'Social studies', it: 'Scienze sociali' }, grade: 5,
        topic: { de: 'Quellen und Darstellungen unterscheiden', en: 'Telling sources from accounts', it: 'Distinguere fonti e ricostruzioni' },
        recap: { de: 'Eine Quelle stammt aus der Zeit selbst, zum Beispiel eine Chronik oder ein Bild. Eine Darstellung schreibt jemand später, zum Beispiel eine Historikerin. Wenn zwei Quellen sich widersprechen, weiß man es nicht sicher.', en: 'A source comes from the time itself, for example a chronicle or a picture. An account is written later, for example by a historian. When two sources disagree, nobody knows for certain.', it: 'Una fonte viene dall\'epoca stessa, per esempio una cronaca o un\'immagine. Una ricostruzione la scrive qualcuno più tardi, per esempio una storica. Se due fonti dicono cose diverse, non si sa con certezza.' } },
      { subject: { de: 'Geschichte', en: 'History', it: 'Storia' }, grade: 7,
        topic: { de: 'Das Mittelalter (etwa 1000 bis 1500)', en: 'The Middle Ages (about 1000 to 1500)', it: 'Il Medioevo (circa dal 1000 al 1500)' },
        recap: { de: 'Das Mittelalter ist die Zeit zwischen der Antike und der Neuzeit. Es gab Könige, Herzöge und Ritter. Das Jahr 1066 liegt am Anfang dieser Zeit.', en: 'The Middle Ages are the time between antiquity and the modern age. There were kings, dukes and knights. The year 1066 lies near the start of this time.', it: 'Il Medioevo è il periodo tra l\'antichità e l\'età moderna. C\'erano re, duchi e cavalieri. L\'anno 1066 sta all\'inizio di questo periodo.' } },
      { subject: { de: 'Naturwissenschaften', en: 'Science', it: 'Scienze' }, grade: 6,
        topic: { de: 'Kräfte und ihre Wirkungen', en: 'Forces and what they do', it: 'Le forze e i loro effetti' },
        recap: { de: 'Eine Kraft kann etwas bewegen, bremsen oder seine Richtung ändern. Die Schwerkraft zieht alles nach unten. Wer einen Hang hinauf will, muss gegen sie arbeiten.', en: 'A force can move something, slow it down or change its direction. Gravity pulls everything down. Whoever wants to go up a slope has to work against it.', it: 'Una forza può muovere qualcosa, frenarlo o cambiarne la direzione. La forza di gravità tira tutto verso il basso. Chi vuole salire un pendio deve lavorare contro di lei.' } },
      { subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 3,
        topic: { de: 'Lage auf Karten beschreiben', en: 'Describing places on a map', it: 'Descrivere posizioni su una mappa' },
        recap: { de: 'Auf einer Karte ist oben meistens Norden. Ein Feld findet man mit Spalte und Zeile. Die Legende sagt, was ein Feld bedeutet.', en: 'On a map, north is usually at the top. You find a square by its column and row. The legend says what a square means.', it: 'Su una mappa il nord di solito è in alto. Una casella si trova con colonna e riga. La legenda dice che cosa significa una casella.' } }
    ]
  },

  expect: { answers: { gathered: { days: 7, when: 'A' }, feint: { how: 'C' } }, winSeed: 2 },

  ui: {
    unchecked: { de: 'Die Fakten dieser Episode wurden am 28.11.2026 von einem KI-Agenten gegen die aufgeführten Quellen geprüft, nicht von einem Historiker oder Lehrer. Spielregeln, die von den Quellen abweichen, sind im Text markiert. Quellen: Knopf „Für Eltern“.', en: 'The facts in this episode were checked on 28.11.2026 by an AI agent against the listed sources, not by a historian or teacher. Game rules that differ from the sources are marked in the text. Sources: button "For parents".', it: 'I fatti di questo episodio sono stati controllati il 28.11.2026 da un agente IA rispetto alle fonti elencate, non da uno storico o da un insegnante. Le regole del gioco che si discostano dalle fonti sono segnate nel testo. Fonti: pulsante «Per i genitori».' },
    parent: { de: 'Für Eltern', en: 'For parents', it: 'Per i genitori' },
    back: { de: 'Zurück zum Spiel', en: 'Back to the game', it: 'Torna al gioco' },
    next: { de: 'Weiter', en: 'Next', it: 'Avanti' },
    tryIt: { de: 'Prüfen', en: 'Check', it: 'Verifica' },
    attempt: { de: 'Versuch', en: 'Try', it: 'Tentativo' },
    of: { de: 'von', en: 'of', it: 'di' },
    endTurn: { de: 'Runde beenden', en: 'End turn', it: 'Finisci il turno' },
    turn: { de: 'Runde', en: 'Turn', it: 'Turno' },
    week: { de: 'Uhrzeit', en: 'Time', it: 'Ora' },
    weather: { de: 'Tageszeit', en: 'Time of day', it: 'Momento del giorno' },
    events: { de: 'Meldungen', en: 'Reports', it: 'Notizie' },
    yourSide: { de: 'Du spielst', en: 'You play', it: 'Giochi con' },
    restart: { de: 'Nochmal von vorn', en: 'Start again', it: 'Ricomincia da capo' },
    seed: { de: 'Zufallszahl', en: 'Seed', it: 'Numero casuale' },
    hints: { de: 'Was du weißt:', en: 'What you know:', it: 'Quello che sai:' },
    help: {
      de: 'Klick auf eine eigene Figur, dann auf ein grünes Feld (ziehen) oder einen rot umrandeten Gegner (angreifen). Bogenschützen (B) schießen 2 Felder weit und können danebenschießen. Zahl oben: Stärke, unten: Lebenspunkte. Die Legende unter der Karte zeigt, was ein Feld kostet; Reiter kommen nicht in Wald und Sumpf.',
      en: 'Click one of your tokens, then a green square (move) or an opponent with a red border (attack). Archers (B) shoot 2 squares and can miss. Top number: strength, bottom: hit points. The legend below the map shows the squares; horsemen cannot enter wood or marsh.',
      it: 'Clicca su una tua pedina, poi su una casella verde (muovere) o su un avversario con il bordo rosso (attaccare). Gli arcieri (B) tirano a 2 caselle e possono mancare il colpo. Numero in alto: forza, in basso: punti vita. La legenda sotto la mappa mostra le caselle; i cavalieri non possono entrare nel bosco e nella palude.'
    },
    outcome: {
      win: { de: 'Der Hügel ist genommen.', en: 'The hill is taken.', it: 'La collina è presa.' },
      lose: { de: 'Es ist dunkel, und die englische Mauer steht noch.', en: 'It is dark, and the English wall still stands.', it: 'È buio, e il muro inglese è ancora in piedi.' },
      partial: { de: 'Unentschieden.', en: 'Undecided.', it: 'Indeciso.' }
    }
  },

  sides: {
    normans: { name: { de: 'Wilhelms Heer', en: 'William\'s army', it: 'L\'esercito di Guglielmo' }, color: '#2f5f9e' },
    english: { name: { de: 'Harolds Heer', en: 'Harold\'s army', it: 'L\'esercito di Aroldo' }, color: '#9e3a2f' }
  },

  unitKinds: {
    n_arch: { side: 'normans', icon: 'assets/icons/delapouite_archer.svg', letter: 'B', name: { de: 'Bogenschützen', en: 'Archers', it: 'Arcieri' }, hp: 6, str: 2, move: 1, range: 2, accuracy: 0.5, tags: ['archer'] },
    n_foot_br: { side: 'normans', icon: 'assets/icons/lorc_spears.svg', mark: '#e8c040', letter: 'F', name: { de: 'Fußkämpfer (Bretonen, linker Flügel)', en: 'Foot soldiers (Bretons, left wing)', it: 'Fanti (bretoni, ala sinistra)' }, hp: 10, str: 3, move: 1, range: 1, tags: ['infantry'], aiGoal: 'objective' },
    n_foot: { side: 'normans', icon: 'assets/icons/lorc_spears.svg', letter: 'F', name: { de: 'Fußkämpfer', en: 'Foot soldiers', it: 'Fanti' }, hp: 10, str: 3, move: 1, range: 1, tags: ['infantry'], aiGoal: 'objective' },
    n_horse: { side: 'normans', icon: 'assets/icons/delapouite_cavalry.svg', letter: 'R', name: { de: 'Reiter', en: 'Horsemen', it: 'Cavalieri' }, hp: 9, str: 4, move: 3, range: 1, tags: ['horse'], bonusVs: { open: 2 }, aiGoal: 'objective' },
    e_huscarl: { side: 'english', icon: 'assets/icons/lorc_battle-axe.svg', letter: 'H', name: { de: 'Huskarle', en: 'Housecarls', it: 'Huscarli' }, hp: 9, str: 4, move: 1, range: 1, tags: ['infantry'] },
    e_fyrd: { side: 'english', icon: 'assets/icons/lorc_spears.svg', letter: 'A', name: { de: 'Aufgebot (Fyrd)', en: 'Levy (fyrd)', it: 'Milizia (fyrd)' }, hp: 9, str: 3, move: 1, range: 1, tags: ['infantry'] }
  },

  stages: [
    {
      "id": "comet",
      "type": "story",
      "image": { "src": "assets/covers/bayeux_scene51_knights_archers.jpg", "credit": "Bayeux Tapestry, scene 51 (11th century), photo Myrabella, public domain / CC0", "alt": { "de": "Ausschnitt aus dem Teppich von Bayeux: Reiter und Bogenschützen", "en": "Detail of the Bayeux Tapestry: horsemen and archers", "it": "Particolare dell'Arazzo di Bayeux: cavalieri e arcieri" } },
      "kind": "context",
      "title": {
        "de": "Kontext",
        "en": "Context",
        "it": "Contesto"
      },
      "text": [
        {
          "de": "Im April 1066 stand ein Komet am Himmel. Eine englische Chronik schreibt, er leuchtete eine Woche lang jede Nacht [H5]. Auf dem Teppich von Bayeux steht dazu: „Diese Leute bestaunen den Stern.“ [H6]",
          "en": "In April 1066 a comet stood in the sky. An English chronicle says it shone every night for a week [H5]. The Bayeux Tapestry says beside it: \"These people marvel at the star.\" [H6]",
          "it": "Nell'aprile del 1066 in cielo c'era una cometa. Una cronaca inglese scrive che brillò ogni notte per una settimana [H5]. Sull'Arazzo di Bayeux accanto c'è scritto: «Questa gente guarda meravigliata la stella.» [H6]"
        },
        {
          "de": "Heute wissen wir: Es war der Halleysche Komet. Er kommt etwa alle 76 Jahre wieder, zuletzt 1986, das nächste Mal 2061 [H7]. Für die Schlacht hat er nichts entschieden.",
          "en": "Today we know it was Halley's Comet. It comes back about every 76 years, last in 1986, next in 2061 [H7]. It decided nothing in the battle.",
          "it": "Oggi sappiamo che era la cometa di Halley. Torna circa ogni 76 anni, l'ultima volta nel 1986, la prossima nel 2061 [H7]. Per la battaglia non ha deciso niente."
        }
      ]
    },
    {
      id: 'gathered',
      type: 'task',
      title: { de: 'Warten oder losziehen?', en: 'Wait or go?', it: 'Aspettare o partire?' },
      intro: {
        de: "Am Fest Epiphanias im Jahr 1066 wurde Harold in England zum König geweiht [H1]. Am 25. September besiegte er bei Stamford Bridge im Norden Englands ein Heer aus Norwegen [H2]. Am 28. September landete Wilhelm, Herzog der Normandie, mit seinem Heer bei Pevensey an der Südküste [H3]. Seine Überfahrt hatte sich verzögert, wegen ungünstigen Wetters oder um der englischen Flotte auszuweichen; die Quellen sagen nicht sicher, warum [H4]. Wilhelm ist in Hastings. Kundschafter melden: König Harold kommt mit seinem Heer aus dem Norden. Wann soll Wilhelm angreifen? (In diesem Spiel: Die Kundschafter sind erfunden. In den Quellen: siehe die Nachbesprechung [H8].)",
        en: "At the feast of Epiphany in 1066, Harold was consecrated king in England [H1]. On 25 September he defeated an army from Norway at Stamford Bridge in the north of England [H2]. On 28 September William, Duke of Normandy, landed with his army at Pevensey on the south coast [H3]. His crossing had been delayed, either by unfavourable weather or to avoid the English fleet; the sources do not say for certain which [H4]. William is at Hastings. Scouts report that King Harold is coming from the north with his army. When should William attack? (In this game: the scouts are made up. In the sources: see the debrief [H8].)",
        it: "Alla festa dell'Epifania del 1066 Aroldo fu consacrato re d'Inghilterra [H1]. Il 25 settembre sconfisse a Stamford Bridge, nel nord dell'Inghilterra, un esercito venuto dalla Norvegia [H2]. Il 28 settembre Guglielmo, duca di Normandia, sbarcò con il suo esercito a Pevensey, sulla costa sud [H3]. La sua traversata era stata rimandata, per il tempo sfavorevole o per evitare la flotta inglese; le fonti non dicono con certezza perché [H4]. Guglielmo è a Hastings. Gli esploratori riferiscono: re Aroldo sta arrivando dal nord con il suo esercito. Quando deve attaccare Guglielmo? (In questo gioco: gli esploratori sono inventati. Nelle fonti: vedi il resoconto finale [H8].)"
      },
      hints: [
        { text: { de: 'Am 25. September kämpfte Harolds Heer bei Stamford Bridge im Norden. [H2]', en: 'On 25 September Harold\'s army fought at Stamford Bridge in the north. [H2]', it: 'Il 25 settembre l\'esercito di Aroldo combatté a Stamford Bridge, nel nord. [H2]' }, short: { de: 'Stamford Bridge im Norden', en: 'Stamford Bridge in the north', it: 'Stamford Bridge nel nord' } },
        { text: { de: 'Nach der überlieferten Darstellung marschierte es danach etwa 200 Meilen nach Süden, etwa 27 Meilen am Tag. Ein Historiker bestreitet das. [H9]', en: 'According to the traditional account, the army then marched about 200 miles south, about 27 miles a day. One historian disputes this. [H9]', it: 'Secondo il racconto tradizionale, poi l\'esercito marciò per circa 200 miglia verso sud, circa 27 miglia al giorno. Uno storico lo mette in dubbio. [H9]' }, short: { de: '200 Meilen, 27 am Tag', en: '200 miles, 27 a day', it: '200 miglia, 27 al giorno' } },
        { text: { de: 'Unterwegs kamen immer mehr Kämpfer zu Harold dazu. [H9]', en: 'On the way more and more fighters joined Harold. [H9]', it: 'Lungo la strada sempre più combattenti si unirono ad Aroldo. [H9]' }, short: { de: 'immer mehr Kämpfer', en: 'more and more fighters', it: 'sempre più combattenti' } },
        { text: { de: 'Die angelsächsische Chronik schreibt: Wilhelm kam gegen ihn, „bevor sein Heer gesammelt war“. [H10]', en: 'The Anglo-Saxon Chronicle says William came against him "ere his army was collected". [H10]', it: 'La Cronaca anglosassone scrive: Guglielmo gli andò contro «prima che il suo esercito fosse radunato». [H10]' }, short: { de: '„bevor sein Heer gesammelt war“', en: '"ere his army was collected"', it: '«prima che il suo esercito fosse radunato»' } }
      ],
      answerFrom: [1, 2, 3],
      explain: {
        de: 'Stell ein, wie viele Tage Harolds Marsch dauerte, und wähle, wann Wilhelm angreift. Dann prüfen. Du hast {tries} Versuche.',
        en: 'Set how many days Harold\'s march took and choose when William attacks. Then check. You have {tries} tries.',
        it: 'Imposta quanti giorni durò la marcia di Aroldo e scegli quando attacca Guglielmo. Poi verifica. Hai {tries} tentativi.'
      },
      variables: [
        { id: 'days', label: { de: 'Wie viele Tage dauerte Harolds Marsch?', en: 'How many days did Harold\'s march take?', it: 'Quanti giorni durò la marcia di Aroldo?' }, min: 1, max: 15, step: 1, initial: 1 },
        { id: 'when', label: { de: 'Wann greift Wilhelm an?', en: 'When does William attack?', it: 'Quando attacca Guglielmo?' }, options: [
          { id: 'A', label: { de: 'A: sofort, am nächsten Morgen', en: 'A: at once, next morning', it: 'A: subito, la mattina dopo' } },
          { id: 'B', label: { de: 'B: in einer Woche, wenn seine Leute ausgeruht sind', en: 'B: in a week, when his men have rested', it: 'B: fra una settimana, quando i suoi uomini si sono riposati' } },
          { id: 'C', label: { de: 'C: gar nicht; er wartet im Lager, bis Harold angreift', en: 'C: not at all; he waits in camp until Harold attacks', it: 'C: per niente; aspetta nell\'accampamento finché Aroldo attacca' } }
        ] }
      ],
      constants: { tries: 3 },
      judge: 'match',
      answer: { days: { min: 7, max: 8 }, when: 'A' },
      wrong: { days: [{ max: 6, outcome: 'days' }, { min: 9, outcome: 'days' }], when: { B: 'rest', C: 'camp' } },
      maxAttempts: 3,
      feedback: {
        right: { de: 'Richtig. Nach der überlieferten Darstellung dauerte der Marsch etwa 7 bis 8 Tage, und jeden Tag kamen Kämpfer dazu. In den Quellen: Die Chronik sagt, Wilhelm griff an, bevor Harolds Heer gesammelt war [H10].', en: 'Right. According to the traditional account, the march took about 7 to 8 days, and fighters joined every day. In the sources: the Chronicle says William attacked before Harold\'s army was collected [H10].', it: 'Giusto. Secondo il racconto tradizionale, la marcia durò circa 7-8 giorni, e ogni giorno arrivavano altri combattenti. Nelle fonti: la Cronaca dice che Guglielmo attaccò prima che l\'esercito di Aroldo fosse radunato [H10].' },
        days: { de: 'Hinweis 2: Teile die Meilen durch die Meilen pro Tag.', en: 'Hint 2: divide the miles by the miles per day.', it: 'Suggerimento 2: dividi le miglia per le miglia al giorno.' },
        wrong_days: { de: 'Hinweis 2: Teile die Meilen durch die Meilen pro Tag.', en: 'Hint 2: divide the miles by the miles per day.', it: 'Suggerimento 2: dividi le miglia per le miglia al giorno.' },
        rest: { de: 'Hinweis 3: Wer wird größer, während du dich ausruhst?', en: 'Hint 3: who grows while you rest?', it: 'Suggerimento 3: chi diventa più grande mentre tu ti riposi?' },
        camp: { de: 'Hinweis 3 und 4: Was passiert mit Harolds Heer, solange du wartest?', en: 'Hints 3 and 4: what happens to Harold\'s army while you wait?', it: 'Suggerimenti 3 e 4: che cosa succede all\'esercito di Aroldo mentre aspetti?' },
        wrong_when: { de: 'Hinweis 3 und 4: Was passiert mit Harolds Heer, solange du wartest?', en: 'Hints 3 and 4: what happens to Harold\'s army while you wait?', it: 'Suggerimenti 3 e 4: che cosa succede all\'esercito di Aroldo mentre aspetti?' },
        gaveUp: { de: 'Die Lösung: etwa 200 : 27, also 7 bis 8 Tage (Hinweis 2; so die überlieferte Darstellung). Weil immer mehr Kämpfer zu Harold kamen (Hinweis 3), griff Wilhelm sofort an (Hinweis 4).', en: 'The answer: about 200 / 27, so 7 to 8 days (hint 2; this is the traditional account). Because more and more fighters were joining Harold (hint 3), William attacked at once (hint 4).', it: 'La soluzione: circa 200 : 27, quindi 7-8 giorni (suggerimento 2; è il racconto tradizionale). Siccome sempre più combattenti si univano ad Aroldo (suggerimento 3), Guglielmo attaccò subito (suggerimento 4).' }
      },
      reward: {
        unlock: 'gathered', byAttempt: [0, 1, 1], onFail: 2,
        text: { de: 'Weitere englische Aufgebotsgruppen in Runde 2: {gathered}. In diesem Spiel: Für jeden Fehlversuch kommt eine weitere Gruppe des englischen Aufgebots in Runde 2 auf den Hügel (höchstens 2), und jede Huskarl-Figur hat dafür 1 Lebenspunkt mehr. In den Quellen: Harold sammelte unterwegs Kämpfer [H9].', en: 'Extra English levy groups in turn 2: {gathered}. In this game: for each failed try, one more English levy group reaches the hill in turn 2 (at most 2), and each housecarl token has 1 more hit point for it. In the sources: Harold gathered fighters on the way [H9].', it: 'Gruppi in più della milizia inglese nel turno 2: {gathered}. In questo gioco: per ogni tentativo sbagliato un altro gruppo della milizia inglese arriva sulla collina nel turno 2 (al massimo 2), e per ognuno ogni pedina di huscarli ha 1 punto vita in più. Nelle fonti: Aroldo radunò combattenti lungo la strada [H9].' }
      }
    },
    {
      id: 'feint',
      type: 'task',
      title: { de: 'Wie öffnet man die Mauer?', en: 'How do you open the wall?', it: 'Come si apre il muro?' },
      intro: {
        de: '14. Oktober 1066, morgens [H11]. Die Engländer stehen oben auf einem Hügel. Wilhelms Leute stehen unten. Wie kommt Wilhelms Heer durch?',
        en: '14 October 1066, morning [H11]. The English stand at the top of a hill. William\'s men stand at the bottom. How can William\'s army get through?',
        it: '14 ottobre 1066, mattina [H11]. Gli inglesi stanno in cima a una collina. Gli uomini di Guglielmo stanno in basso. Come può passare l\'esercito di Guglielmo?'
      },
      hints: [
        { text: { de: 'Die Engländer stehen oben an einem steilen Hang, eng zusammen. An den Seiten sind Wald und sumpfiger Boden. [H12]', en: 'The English stand at the top of a steep slope, close together. On the sides are woods and marshy ground. [H12]', it: 'Gli inglesi stanno in cima a un pendio ripido, stretti l\'uno all\'altro. Ai lati ci sono boschi e terreno paludoso. [H12]' }, short: { de: 'steiler Hang, Wald und Sumpf an den Seiten', en: 'steep slope, woods and marsh on the sides', it: 'pendio ripido, boschi e palude ai lati' } },
        { text: { de: 'Vorne halten sie Schild an Schild, eine Schildmauer. Wilhelm von Poitiers schrieb, sie standen so dicht, dass die Toten kaum Platz zum Fallen hatten. [H13]', en: 'In front they hold shield against shield, a shield wall. William of Poitiers wrote that they stood so close that there was hardly room for the dead to fall. [H13]', it: 'Davanti tengono scudo contro scudo, un muro di scudi. Guglielmo di Poitiers scrisse che stavano così stretti che i morti avevano appena lo spazio per cadere. [H13]' }, short: { de: 'Schildmauer, dicht gedrängt', en: 'shield wall, packed tight', it: 'muro di scudi, stretti stretti' } },
        { text: { de: 'Wilhelms Bogenschützen schießen den Hang hinauf. Die Pfeile prallen an den Schilden ab oder fliegen über die Köpfe hinweg. [H14]', en: 'William\'s archers shoot up the slope. The arrows bounce off the shields or fly over the heads. [H14]', it: 'Gli arcieri di Guglielmo tirano su per il pendio. Le frecce rimbalzano sugli scudi o volano sopra le teste. [H14]' }, short: { de: 'Pfeile prallen ab', en: 'arrows bounce off', it: 'le frecce rimbalzano' } },
        { text: { de: 'Das englische Heer kämpft nur zu Fuß. Wilhelm hat auch Reiter. [H15]', en: 'The English army fights only on foot. William also has horsemen. [H15]', it: 'L\'esercito inglese combatte solo a piedi. Guglielmo ha anche dei cavalieri. [H15]' }, short: { de: 'Engländer zu Fuß, Wilhelm hat Reiter', en: 'English on foot, William has horsemen', it: 'inglesi a piedi, Guglielmo ha cavalieri' } },
        { text: { de: 'Am Vormittag wich der linke Flügel, die Bretonen, zurück. Viele Engländer liefen hinter ihnen her, den Hang hinunter. [H16]', en: 'During the morning the left wing, the Bretons, fell back. Many English ran after them, down the slope. [H16]', it: 'In mattinata l\'ala sinistra, i bretoni, indietreggiò. Molti inglesi corsero dietro a loro, giù per il pendio. [H16]' }, short: { de: 'Engländer laufen Zurückweichenden nach', en: 'English run after those who fall back', it: 'gli inglesi inseguono chi indietreggia' } }
      ],
      answerFrom: [0, 1, 2, 3, 4],
      explain: {
        de: 'Wähle einen Weg und prüfe. Du hast {tries} Versuche.',
        en: 'Choose a way and check. You have {tries} tries.',
        it: 'Scegli un modo e verifica. Hai {tries} tentativi.'
      },
      variables: [
        { id: 'how', label: { de: 'Wie öffnet Wilhelms Heer die Mauer?', en: 'How does William\'s army open the wall?', it: 'Come apre il muro l\'esercito di Guglielmo?' }, options: [
          { id: 'A', label: { de: 'A: mehr Pfeile schießen, den ganzen Tag', en: 'A: shoot more arrows, all day', it: 'A: tirare più frecce, tutto il giorno' } },
          { id: 'B', label: { de: 'B: immer wieder gerade den Hang hinauf angreifen', en: 'B: attack straight up the slope, again and again', it: 'B: attaccare dritto su per il pendio, ancora e ancora' } },
          { id: 'C', label: { de: 'C: einen Teil des Heeres zurückweichen lassen, damit Engländer hinterherlaufen, und dann umkehren gegen die, die gefolgt sind', en: 'C: let part of the army fall back so that English soldiers run after it, then turn round against those who followed', it: 'C: far indietreggiare una parte dell\'esercito perché degli inglesi la inseguano, e poi voltarsi contro quelli che l\'hanno seguita' } },
          { id: 'D', label: { de: 'D: um die Seiten herumgehen', en: 'D: go round the sides', it: 'D: girare intorno ai lati' } }
        ] }
      ],
      constants: { tries: 3 },
      judge: 'match',
      answer: { how: 'C' },
      wrong: { how: { A: 'arrows', B: 'uphill', D: 'sides' } },
      maxAttempts: 3,
      feedback: {
        right: { de: 'Richtig. In den Quellen: Wilhelm von Poitiers schreibt, die Normannen taten das zweimal mit Absicht; Wilhelm von Malmesbury beschreibt es auch [H17]. Die meisten Historiker halten das für richtig; einige meinen, die Geschichte wurde erst später erfunden [H17].', en: 'Right. In the sources: William of Poitiers writes that the Normans did this on purpose twice; William of Malmesbury describes it too [H17]. Most historians accept it; some think the story was invented later [H17].', it: 'Giusto. Nelle fonti: Guglielmo di Poitiers scrive che i normanni lo fecero apposta due volte; anche Guglielmo di Malmesbury lo descrive [H17]. La maggior parte degli storici lo ritiene vero; alcuni pensano che la storia sia stata inventata più tardi [H17].' },
        arrows: { de: 'Hinweis 3: Was passiert mit den Pfeilen?', en: 'Hint 3: what happens to the arrows?', it: 'Suggerimento 3: che cosa succede alle frecce?' },
        uphill: { de: 'Hinweise 1 und 2: Wo stehen sie, und wie dicht?', en: 'Hints 1 and 2: where do they stand, and how close together?', it: 'Suggerimenti 1 e 2: dove stanno, e quanto stretti?' },
        sides: { de: 'Hinweis 1: Was ist an den Seiten?', en: 'Hint 1: what is on the sides?', it: 'Suggerimento 1: che cosa c\'è ai lati?' },
        wrong_how: { de: 'Lies die Hinweise noch einmal.', en: 'Read the hints again.', it: 'Rileggi i suggerimenti.' },
        gaveUp: { de: 'Die Lösung: Pfeile helfen nicht (Hinweis 3), gerade hinauf geht es kaum (Hinweise 1 und 2), die Seiten sind versperrt (Hinweis 1). Aber wer zurückweicht, dem laufen Engländer nach (Hinweis 5), hinunter ins offene Feld, zu Fuß, wo Reiter umkehren können (Hinweis 4).', en: 'The answer: arrows do not help (hint 3), straight up hardly works (hints 1 and 2), the sides are blocked (hint 1). But English soldiers run after men who fall back (hint 5), down into the open, on foot, where horsemen can turn round (hint 4).', it: 'La soluzione: le frecce non aiutano (suggerimento 3), dritto in salita non si passa quasi (suggerimenti 1 e 2), i lati sono chiusi (suggerimento 1). Ma chi indietreggia viene inseguito dagli inglesi (suggerimento 5), giù in campo aperto, a piedi, dove i cavalieri possono voltarsi (suggerimento 4).' }
      },
      reward: {
        unlock: 'feint', byAttempt: [2, 1, 1], onFail: 0,
        text: { de: 'Stufe {feint} von 2. In diesem Spiel: Bei 2 läuft das englische Aufgebot am linken und am rechten Ende der Mauer je einmal einer deiner Figuren nach, die neben ihm stand und dann wegzieht; bei 1 nur das linke; bei 0 bleibt die Mauer oben. In den Quellen: zweimal (Wilhelm von Poitiers), von einigen Historikern bezweifelt [H17].', en: 'Level {feint} of 2. In this game: at 2, the English levy at the left end and at the right end of the wall each once runs after one of your tokens that stood next to it and then moves away; at 1 only the left one; at 0 the wall stays on top. In the sources: twice (William of Poitiers), doubted by some historians [H17].', it: 'Livello {feint} su 2. In questo gioco: con 2 la milizia inglese all\'estremità sinistra e a quella destra del muro insegue una volta ciascuna una tua pedina che le stava accanto e poi si allontana; con 1 solo quella sinistra; con 0 il muro resta in cima. Nelle fonti: due volte (Guglielmo di Poitiers), messo in dubbio da alcuni storici [H17].' }
      }
    },
    {
      id: 'hill',
      type: 'battle',
      title: { de: 'Der Hügel', en: 'The hill', it: 'La collina' },
      intro: {
        de: 'Wilhelms Heer steht unten in drei Teilen: links die Bretonen, in der Mitte die Normannen, rechts die Franzosen [H21]. Oben steht die englische Schildmauer: Huskarle (H) und Aufgebot (A). Huskarle: Krieger, die ständig im Dienst des Königs standen. Aufgebot: Männer, die für den Kriegszug aufgeboten wurden [H15]. In diesem Spiel: 8 Runden, je etwa eine Stunde. In den Quellen: Die Schlacht begann um 9 Uhr und dauerte bis zur Dämmerung [H11]. In diesem Spiel: Der genaue Ort ist umstritten, an der Stelle der späteren Abtei oder am Caldbec Hill [H22]. Die Karte ist vereinfacht. In diesem Spiel: Die Hügelkuppe schützt (Schaden −2), weil Pfeile, die hinauf geschossen werden, abprallen oder darüber fliegen [H14].',
        en: 'William\'s army stands at the bottom in three parts: on the left the Bretons, in the centre the Normans, on the right the French [H21]. At the top stands the English shield wall: housecarls (H) and levy (A). Housecarls: full-time professional soldiers. Levy: men called up for the campaign [H15]. In this game: 8 turns, each about an hour. In the sources: the battle began at 9 a.m. and lasted until dusk [H11]. In this game: the exact site is disputed, the site of the later abbey or Caldbec Hill [H22]. The map is simplified. In this game: the hilltop gives cover (damage −2), because arrows shot uphill bounce off or fly over [H14].',
        it: 'L\'esercito di Guglielmo sta in basso, diviso in tre parti: a sinistra i bretoni, al centro i normanni, a destra i francesi [H21]. In cima c\'è il muro di scudi inglese: huscarli (H) e milizia (A). Huscarli: guerrieri sempre al servizio del re. Milizia: uomini chiamati per la campagna di guerra [H15]. In questo gioco: 8 turni, ognuno di circa un\'ora. Nelle fonti: la battaglia cominciò alle 9 e durò fino al crepuscolo [H11]. In questo gioco: il luogo esatto è discusso, dove poi sorse l\'abbazia oppure sulla Caldbec Hill [H22]. La mappa è semplificata. In questo gioco: la cima della collina protegge (danno −2), perché le frecce tirate in salita rimbalzano o volano oltre [H14].'
      },
      goal: {
        de: 'Ziel: Eine deiner Figuren steht am Ende einer Runde auf dem Feld mit dem englischen Banner (Stern), vor der Dunkelheit. In diesem Spiel: Steht eine deiner Figuren zu Beginn deines Zuges neben dem Aufgebot (A) am linken oder rechten Ende der Mauer und zieht dann weg, läuft es ihr den Hang hinunter nach (wie oft, hängt von Aufgabe 2 ab). Unten steht es ohne den Schutz der Kuppe. In den Quellen: siehe Aufgabe 2 [H17].',
        en: 'Goal: one of your tokens stands on the cell of the English standard (star) at the end of a round, before dark. In this game: if one of your tokens stands next to the levy (A) at the left or right end of the wall at the start of your move and then moves away, the levy runs after it down the slope (how often depends on task 2). Down there it has no cover from the hilltop. In the sources: see task 2 [H17].',
        it: 'Obiettivo: una tua pedina sta sulla casella dello stendardo inglese (stella) alla fine di un turno, prima che faccia buio. In questo gioco: se all\'inizio della tua mossa una tua pedina sta accanto alla milizia (A) all\'estremità sinistra o destra del muro e poi si allontana, la milizia la insegue giù per il pendio (quante volte dipende dal compito 2). Là sotto non ha la protezione della cima. Nelle fonti: vedi il compito 2 [H17].'
      },
      playerSide: 'normans',
      enemySide: 'english',
      minOneStep: true,
      damageSpread: [-1, 1],
      calendar: {
        fromUnlock: 'hillStart', defaultWeek: 1, lastWeek: 8,
        labels: [
          { de: '9 Uhr', en: '9 a.m.', it: 'ore 9' }, { de: '10 Uhr', en: '10 a.m.', it: 'ore 10' }, { de: '11 Uhr', en: '11 a.m.', it: 'ore 11' }, { de: '12 Uhr', en: '12 noon', it: 'ore 12' },
          { de: '13 Uhr', en: '1 p.m.', it: 'ore 13' }, { de: '14 Uhr', en: '2 p.m.', it: 'ore 14' }, { de: '15 Uhr', en: '3 p.m.', it: 'ore 15' }, { de: '16 Uhr', en: '4 p.m.', it: 'ore 16' }
        ],
        weather: [
          { from: 1, to: 7, short: { de: 'Tag', en: 'Day', it: 'Giorno' }, name: { de: 'Tag. In diesem Spiel: Die Uhrzeiten der Runden sind erfunden. In den Quellen: Beginn um 9 Uhr, Ende bei Dämmerung [H11].', en: 'Day. In this game: the times of the turns are made up. In the sources: start at 9 a.m., end at dusk [H11].', it: 'Giorno. In questo gioco: le ore dei turni sono inventate. Nelle fonti: inizio alle 9, fine al crepuscolo [H11].' } },
          { from: 8, to: 8, short: { de: 'Dämmerung', en: 'Dusk', it: 'Crepuscolo' }, name: { de: 'Dämmerung: die letzte Runde [H11].', en: 'Dusk: the last turn [H11].', it: 'Crepuscolo: l\'ultimo turno [H11].' } }
        ]
      },
      map: {
        w: 9, h: 7,
        defaultTerrain: 'open',
        terrainKinds: {
          open: { tile: 'assets/tiles/t_meadow.svg', cost: 1, color: '#d9d3a8', name: { de: 'Offenes Feld', en: 'Open ground', it: 'Campo aperto' } },
          wood: { tile: 'assets/tiles/t_forest.svg', cost: 3, cover: 1, noTags: ['horse'], color: '#5f7f4a', name: { de: 'Wald (keine Reiter)', en: 'Wood (no horsemen)', it: 'Bosco (niente cavalieri)' } },
          marsh: { tile: 'assets/tiles/t_marsh.svg', cost: 3, noTags: ['horse'], color: '#8fa9a0', name: { de: 'Sumpf (keine Reiter)', en: 'Marsh (no horsemen)', it: 'Palude (niente cavalieri)' } },
          slope: { tile: 'assets/tiles/t_steep_slope.svg', cost: 2, color: '#b9a47a', name: { de: 'Steiler Hang (kostet 2)', en: 'Steep slope (costs 2)', it: 'Pendio ripido (costa 2)' } },
          top: { tile: 'assets/tiles/t_meadow.svg', tint: 'rgba(240,225,150,0.5)', cost: 1, cover: 2, rangeBonus: 1, color: '#a88f5e', name: { de: 'Hügelkuppe (schützt: Schaden −2)', en: 'Hilltop (cover: damage −2)', it: 'Cima della collina (protegge: danno −2)' } },
          standard: { tile: 'assets/tiles/t_meadow.svg', tint: 'rgba(235,190,60,0.6)', cost: 1, cover: 2, rangeBonus: 1, color: '#c9a64a', name: { de: 'Englisches Banner (Stern)', en: 'English standard (star)', it: 'Stendardo inglese (stella)' } }
        },
        legend: { '.': 'open', W: 'wood', m: 'marsh', s: 'slope', R: 'top', S: 'standard' },
        rows: [
          'WW.....WW',
          'WmRRSRRmW',
          'Wmsssssm.',
          '.m.....m.',
          '.........',
          '.........',
          '.........'
        ]
      },
      setup: [
        { kind: 'n_foot_br', side: 'normans', group: 'left', cells: [[2, 5]] },
        { kind: 'n_horse', side: 'normans', group: 'left', cells: [[2, 6]] },
        { kind: 'n_foot', side: 'normans', group: 'centre', cells: [[4, 5]] },
        { kind: 'n_horse', side: 'normans', group: 'centre', cells: [[4, 6]] },
        { kind: 'n_arch', side: 'normans', group: 'centre', cells: [[3, 4]] },
        { kind: 'n_foot', side: 'normans', group: 'right', cells: [[6, 5]] },
        { kind: 'n_horse', side: 'normans', group: 'right', cells: [[6, 6]] },
        { kind: 'n_arch', side: 'normans', group: 'right', cells: [[5, 4]] },
        { kind: 'e_huscarl', side: 'english', group: 'wall', cells: [[3, 1], [4, 1], [5, 1]] },
        { kind: 'e_fyrd', side: 'english', group: 'wall', cells: [[4, 0]] },
        { kind: 'e_fyrd', side: 'english', group: 'drawnL', cells: [[2, 1]], when: { var: 'feint', gt: 0 } },
        { kind: 'e_fyrd', side: 'english', group: 'wall', cells: [[2, 1]], when: { var: 'feint', eq: 0 } },
        { kind: 'e_fyrd', side: 'english', group: 'drawnR', cells: [[6, 1]], when: { var: 'feint', eq: 2 } },
        { kind: 'e_fyrd', side: 'english', group: 'wall', cells: [[6, 1]], when: { var: 'feint', lt: 2 } },
        { kind: 'e_fyrd', side: 'english', group: 'late', cells: [[2, 0], [6, 0]], fromUnlock: 'gathered', enterTurn: 2,
          say: { de: 'Weitere Männer des englischen Aufgebots kommen auf den Hügel. In diesem Spiel: eine Gruppe für jeden Fehlversuch in Aufgabe 1. In den Quellen: Harold sammelte unterwegs Kämpfer [H9].', en: 'More men of the English levy reach the hill. In this game: one group for each failed try in task 1. In the sources: Harold gathered fighters on the way [H9].', it: 'Altri uomini della milizia inglese arrivano sulla collina. In questo gioco: un gruppo per ogni tentativo sbagliato nel compito 1. Nelle fonti: Aroldo radunò combattenti lungo la strada [H9].' } }
      ],
      orders: {
        wall: [
          { do: 'hold', say: { de: '9 Uhr. Wilhelms Bogenschützen schießen den Hang hinauf [H11, H14].', en: '9 a.m. William\'s archers shoot up the slope [H11, H14].', it: 'Ore 9. Gli arcieri di Guglielmo tirano su per il pendio [H11, H14].' } },
          { fromTurn: 2, do: 'hold', say: { de: 'Der linke Flügel, die Bretonen, weicht zurück. Ein Gerücht läuft um: Wilhelm sei tot. Wilhelm reitet durch sein Heer und zeigt sein Gesicht [H16, H18]. In diesem Spiel: Die bretonischen Fußkämpfer sind in dieser Runde schwächer (Stärke −1).', en: 'The left wing, the Bretons, falls back. A rumour spreads that William is dead. William rides through his army and shows his face [H16, H18]. In this game: the Breton foot soldiers are weaker this turn (strength −1).', it: 'L\'ala sinistra, i bretoni, indietreggia. Gira una voce: Guglielmo sarebbe morto. Guglielmo cavalca tra il suo esercito e mostra il viso [H16, H18]. In questo gioco: i fanti bretoni in questo turno sono più deboli (forza −1).' } },
          { fromTurn: 3, do: 'hold' },
          { fromTurn: 8, do: 'hold', say: { de: 'Es wird dunkel [H11].', en: 'It is getting dark [H11].', it: 'Si fa buio [H11].' } }
        ],
        late: [{ do: 'advance', to: [[2, 1], [3, 1], [4, 1], [5, 1], [6, 1]] }],
        drawnL: [{ do: 'hold', pursue: { steps: 3, maxTimes: 1, say: { de: 'Deine Figur links weicht zurück. Englische Kämpfer laufen ihr den Hang hinunter nach. In diesem Spiel: Das passiert, wenn eine deiner Figuren neben dem Aufgebot links stand und wegzieht, einmal. In den Quellen: Wilhelm von Poitiers berichtet zwei solche Fluchten mit Absicht; einige Historiker bezweifeln es [H17].', en: 'Your token on the left falls back. English fighters run after it down the slope. In this game: this happens when one of your tokens stood next to the levy on the left and moves away, once. In the sources: William of Poitiers reports two such flights made on purpose; some historians doubt it [H17].', it: 'La tua pedina a sinistra indietreggia. Dei combattenti inglesi la inseguono giù per il pendio. In questo gioco: succede quando una tua pedina stava accanto alla milizia a sinistra e si allontana, una volta. Nelle fonti: Guglielmo di Poitiers racconta due fughe di questo tipo fatte apposta; alcuni storici ne dubitano [H17].' } } }],
        drawnR: [{ do: 'hold', pursue: { steps: 3, maxTimes: 1, say: { de: 'Deine Figur rechts weicht zurück. Englische Kämpfer laufen ihr den Hang hinunter nach. In diesem Spiel: Das passiert, wenn eine deiner Figuren neben dem Aufgebot rechts stand und wegzieht, einmal. In den Quellen: Wilhelm von Poitiers berichtet zwei solche Fluchten mit Absicht; einige Historiker bezweifeln es [H17].', en: 'Your token on the right falls back. English fighters run after it down the slope. In this game: this happens when one of your tokens stood next to the levy on the right and moves away, once. In the sources: William of Poitiers reports two such flights made on purpose; some historians doubt it [H17].', it: 'La tua pedina a destra indietreggia. Dei combattenti inglesi la inseguono giù per il pendio. In questo gioco: succede quando una tua pedina stava accanto alla milizia a destra e si allontana, una volta. Nelle fonti: Guglielmo di Poitiers racconta due fughe di questo tipo fatte apposta; alcuni storici ne dubitano [H17].' } } }]
      },
      kindMods: [{ unlock: 'gathered', kind: 'e_huscarl', stat: 'hp', per: 1 }],
      turnMods: [
        { fromTurn: 2, toTurn: 2, kind: 'n_foot_br', stat: 'str', add: -1 }
      ],
      end: {
        win: [{ type: 'hold', side: 'player', cells: [[4, 1]], rounds: 1 }],
        lose: [{ type: 'eliminate', side: 'player', kinds: ['n_foot', 'n_foot_br', 'n_horse'] }],
        maxTurns: 8, turnLimitResult: 'lose'
      }
    },
    {
      "id": "slope",
      "type": "story",
      "kind": "science",
      "title": {
        "de": "Der Hang (Wissen zu Aufgabe 2)",
        "en": "The slope (science for task 2)",
        "it": "Il pendio (scienze per il compito 2)"
      },
      "text": [
        {
          "de": "Die Engländer standen oben an einem steilen Hang [H12]. Wilhelms Bogenschützen schossen hinauf; ihre Pfeile prallten an den Schilden ab oder flogen über die Köpfe hinweg [H14].",
          "en": "The English stood at the top of a steep slope [H12]. William's archers shot upward; their arrows bounced off the shields or flew over the heads [H14].",
          "it": "Gli inglesi stavano in cima a un pendio ripido [H12]. Gli arcieri di Guglielmo tiravano verso l'alto; le loro frecce rimbalzavano sugli scudi o volavano sopra le teste [H14]."
        },
        {
          "de": "Wer hinauf angreift, muss gegen den Hang ankämpfen [P1]. Wer oben steht, hat ihn auf seiner Seite: Am Ende der Schlacht sammelten sich Engländer auf einer Anhöhe, warfen Speere und rollten Steine auf die Normannen hinunter [H19].",
          "en": "Whoever attacks uphill has to fight the slope [P1]. Whoever stands at the top has it on their side: at the end of the battle some English gathered on a hillock, threw spears and rolled stones down onto the Normans [H19].",
          "it": "Chi attacca in salita deve lottare contro il pendio [P1]. Chi sta in cima lo ha dalla sua parte: alla fine della battaglia alcuni inglesi si radunarono su un'altura, lanciarono giavellotti e fecero rotolare pietre sui normanni sotto di loro [H19]."
        },
        {
          "de": "Der Hang bei Battle ist heute weniger steil als 1066 [H20].",
          "en": "The slope at Battle is less steep today than it was in 1066 [H20].",
          "it": "Oggi il pendio a Battle è meno ripido che nel 1066 [H20]."
        }
      ],
      "example": {
        "de": "Probier es aus: Leg ein Buch schräg auf ein paar andere Bücher. Roll eine Murmel mit einem leichten Stoß hinunter, dann mit demselben Stoß hinauf. Wie weit kommt sie jeweils?",
        "en": "Try it: lean a book on a few other books to make a ramp. Roll a marble down it with a gentle push, then up it with the same push. How far does it get each time?",
        "it": "Prova tu: appoggia un libro inclinato su qualche altro libro. Fai rotolare una biglia giù con una spinta leggera, poi su con la stessa spinta. Quanto lontano arriva ogni volta?"
      }
    },
    {
      id: 'debrief',
      type: 'debrief',
      title: { de: 'Was ist passiert?', en: 'What happened?', it: 'Che cosa è successo?' },
      lines: [
        { when: { var: 'hill_outcome', eq: 'win' }, text: { de: 'Deine Figur stand in Runde {hill_turns} auf dem Feld des Banners.', en: 'Your token stood on the standard\'s cell in turn {hill_turns}.', it: 'La tua pedina stava sulla casella dello stendardo nel turno {hill_turns}.' } },
        { when: { var: 'hill_reason', eq: 'turns' }, text: { de: 'Bis zur Dunkelheit hat die Mauer gehalten. In den Quellen hielt sie nicht.', en: 'The wall held until dark. In the sources it did not.', it: 'Il muro ha tenuto fino al buio. Nelle fonti non ha tenuto.' } },
        { when: { var: 'hill_reason', eq: 'eliminate' }, text: { de: 'In diesem Spiel hatte Wilhelms Heer keine Fußkämpfer und Reiter mehr. In den Quellen hielt die Mauer nicht.', en: 'In this game William\'s army had no foot soldiers and horsemen left. In the sources the wall did not hold.', it: 'In questo gioco all\'esercito di Guglielmo non restavano più fanti né cavalieri. Nelle fonti il muro non ha tenuto.' } },
        { when: { var: 'feint_success', eq: true }, text: { de: 'Du hast herausgefunden: Wer zurückweicht, dem laufen sie nach ({hints_feint}).', en: 'You worked out: they run after those who fall back ({hints_feint}).', it: 'Hai scoperto: inseguono chi indietreggia ({hints_feint}).' } },
        { when: { var: 'feint', eq: 0 }, text: { de: 'In diesem Spiel blieb die ganze Mauer oben auf der Kuppe, weil Aufgabe 2 nicht gelöst war. Die Lösung steckte in den Hinweisen: {hints_feint}.', en: 'In this game the whole wall stayed on the hilltop, because task 2 was not solved. The answer was in the hints: {hints_feint}.', it: 'In questo gioco tutto il muro è rimasto sulla cima, perché il compito 2 non era risolto. La soluzione era nei suggerimenti: {hints_feint}.' } },
        { when: { var: 'gathered_success', eq: true }, text: { de: 'Du hast ausgerechnet: etwa 7 bis 8 Tage Marsch (nach der überlieferten Darstellung; {hints_gathered}).', en: 'You worked out: about 7 to 8 days of marching (according to the traditional account; {hints_gathered}).', it: 'Hai calcolato: circa 7-8 giorni di marcia (secondo il racconto tradizionale; {hints_gathered}).' } },
        { when: { var: 'gathered', gt: 0 }, text: { de: 'In diesem Spiel kamen in Runde 2 noch {gathered} Gruppen des englischen Aufgebots dazu, eine für jeden Fehlversuch in Aufgabe 1, und jede Huskarl-Figur hatte {gathered} Lebenspunkte mehr.', en: 'In this game {gathered} more English levy groups arrived in turn 2, one for each failed try in task 1, and each housecarl token had {gathered} more hit points.', it: 'In questo gioco nel turno 2 sono arrivati altri {gathered} gruppi della milizia inglese, uno per ogni tentativo sbagliato nel compito 1, e ogni pedina di huscarli aveva {gathered} punti vita in più.' } },
        { text: { de: 'Am Morgen zogen Wilhelms Reiter von Hastings aus zur Schlacht gegen König Harold [H8]. Gekämpft wurde von 9 Uhr bis zur Dämmerung [H11].', en: 'In the morning William\'s knights left Hastings for the battle against King Harold [H8]. They fought from 9 a.m. until dusk [H11].', it: 'Al mattino i cavalieri di Guglielmo partirono da Hastings per la battaglia contro re Aroldo [H8]. Si combatté dalle 9 fino al crepuscolo [H11].' } },
        { text: { de: 'König Harold wurde getötet, ebenso seine Brüder Leofwine und Gyrth [H24, H25]. Wie Harold starb, ist umstritten. Wilhelm von Malmesbury schreibt: durch einen Pfeil. Auf dem Teppich von Bayeux steht „Hier wurde König Harold getötet“, aber welche Figur Harold ist, ist unklar. Ein Gedicht, das Carmen, sagt, Wilhelm selbst habe ihn getötet; das halten Historiker für unwahrscheinlich [H24].', en: 'King Harold was killed, and so were his brothers Leofwine and Gyrth [H24, H25]. How Harold died is disputed. William of Malmesbury writes: by an arrow. The Bayeux Tapestry says "Here King Harold was slain", but it is unclear which figure is Harold. A poem, the Carmen, says William himself killed him; historians think that unlikely [H24].', it: 'Re Aroldo fu ucciso, e con lui i suoi fratelli Leofwine e Gyrth [H24, H25]. Come morì Aroldo è discusso. Guglielmo di Malmesbury scrive: da una freccia. Sull\'Arazzo di Bayeux c\'è scritto «Qui fu ucciso re Aroldo», ma non è chiaro quale figura sia Aroldo. Una poesia, il Carmen, dice che lo uccise Guglielmo in persona; gli storici lo ritengono poco probabile [H24].' } },
        { text: { de: 'Einige Engländer sammelten sich danach auf einer Anhöhe und wurden dort überwältigt [H19].', en: 'Afterwards some English gathered on a hillock and were overwhelmed there [H19].', it: 'Dopo, alcuni inglesi si radunarono su un\'altura e lì furono sopraffatti [H19].' } },
        { text: { de: 'Einige Historiker schätzen die Toten: etwa 2.000 aus Wilhelms Heer und etwa doppelt so viele Engländer [H26]. Das englische Heer hatte nach den meisten Schätzungen 7.000 bis 8.000 Mann (andere: 5.000 bis 13.000), Wilhelms Heer 7.000 bis 12.000 [H27].', en: 'Some historians estimate the dead: about 2,000 from William\'s army and about twice as many English [H26]. Most estimates put the English army at 7,000 to 8,000 men (others 5,000 to 13,000), William\'s at 7,000 to 12,000 [H27].', it: 'Alcuni storici stimano i morti: circa 2.000 dell\'esercito di Guglielmo e circa il doppio di inglesi [H26]. Secondo la maggior parte delle stime l\'esercito inglese aveva da 7.000 a 8.000 uomini (altre: da 5.000 a 13.000), quello di Guglielmo da 7.000 a 12.000 [H27].' } },
        { text: { de: 'Nach der Schlacht wurde Edgar Ætheling zum König ausgerufen [H28]. Später ergaben sich die englischen Anführer Wilhelm bei Berkhamsted [H29].', en: 'After the battle Edgar Ætheling was proclaimed king [H28]. Later the English leaders surrendered to William at Berkhamsted [H29].', it: 'Dopo la battaglia Edgar Ætheling fu proclamato re [H28]. Più tardi i capi inglesi si arresero a Guglielmo a Berkhamsted [H29].' } },
        { text: { de: 'Am 25. Dezember 1066 wurde Wilhelm in der Westminster Abbey zum König gekrönt [H30].', en: 'On 25 December 1066 William was crowned king in Westminster Abbey [H30].', it: 'Il 25 dicembre 1066 Guglielmo fu incoronato re nell\'abbazia di Westminster [H30].' } },
        { text: { de: 'Wilhelm gründete auf dem Schlachtfeld eine Abtei, Battle Abbey [H31]. Im Domesday Book von 1086 heißt die Schlacht schon „Schlacht von Hastings“ [H32].', en: 'William founded an abbey on the battlefield, Battle Abbey [H31]. In the Domesday Book of 1086 the battle is already called the "Battle of Hastings" [H32].', it: 'Guglielmo fondò un\'abbazia sul campo di battaglia, la Battle Abbey [H31]. Nel Domesday Book del 1086 la battaglia si chiama già «battaglia di Hastings» [H32].' } },
        { text: { de: 'Vereinfacht im Spiel: eine Runde ist etwa eine Stunde; Heere als wenige Figuren; die Engländer laufen nur nach, wenn eine deiner Figuren neben ihnen wegzieht.', en: 'Simplified in the game: one turn is about an hour; armies as a few tokens; the English run after you only when one of your tokens moves away from next to them.', it: 'Semplificato nel gioco: un turno è circa un\'ora; eserciti come poche pedine; gli inglesi ti inseguono solo quando una tua pedina si allontana da accanto a loro.' } }
      ]
    }
  ],

  parent: {
    title: { de: 'Für Eltern: Hastings, 1066', en: 'For parents: Hastings, 1066', it: 'Per i genitori: Hastings, 1066' },
    checked: { de: 'Die Fakten dieser Episode wurden am 28.11.2026 von einem KI-Agenten gegen die unten aufgeführten Quellen geprüft, nicht von einem Historiker oder Lehrer.', en: 'The facts in this episode were checked on 28.11.2026 by an AI agent against the sources listed below, not by a historian or teacher.', it: 'I fatti di questo episodio sono stati controllati il 28.11.2026 da un agente IA rispetto alle fonti elencate qui sotto, non da uno storico o da un insegnante.' },
    note: { de: 'Status: „read“ = auf der Seite gelesen am 28.11.2026; „snippet“ = nur Suchergebnis; „memory“ = ungeprüft. Quellen: W-Has = en.wikipedia.org/wiki/Battle_of_Hastings; ASC = avalon.law.yale.edu/medieval/ang11.asp (Angelsächsische Chronik); ASC-G = battleoffulford.org.uk/li_chronicles_2.htm (Übersetzung G. N. Garmonsway); BT = en.wikipedia.org/wiki/Bayeux_Tapestry_tituli; WoP-P = penelope.uchicago.edu (Wilhelm von Poitiers, Auszüge, Übersetzer nicht genannt); WoP-S = spartacus-educational.com/MEDpoitiers.htm; WM = sourcebooks.web.fordham.edu/source/1066malmesbury.asp (Wilhelm von Malmesbury); W-Hal = en.wikipedia.org/wiki/Halley%27s_Comet; F24 = france24.com/en/europe/20260321-king-harold-200-mile-march-to-the-battle-of-hastings-was-myth-historian-says (Nachrichtenbericht, gelesen 17.12.2026). Nicht lesbar: Wilhelm von Poitiers bei Fordham (Fehler 500), Angelsächsische Chronik bei Project Gutenberg (503), Historic England (403). Die Quellenspalte steht in allen Sprachen gleich.', en: 'Status: "read" = read on that page on 28.11.2026; "snippet" = search result only; "memory" = unchecked. Sources: W-Has = en.wikipedia.org/wiki/Battle_of_Hastings; ASC = avalon.law.yale.edu/medieval/ang11.asp (Anglo-Saxon Chronicle); ASC-G = battleoffulford.org.uk/li_chronicles_2.htm (translation G. N. Garmonsway); BT = en.wikipedia.org/wiki/Bayeux_Tapestry_tituli; WoP-P = penelope.uchicago.edu (William of Poitiers, fragments, translator not named); WoP-S = spartacus-educational.com/MEDpoitiers.htm; WM = sourcebooks.web.fordham.edu/source/1066malmesbury.asp (William of Malmesbury); W-Hal = en.wikipedia.org/wiki/Halley%27s_Comet; F24 = france24.com/en/europe/20260321-king-harold-200-mile-march-to-the-battle-of-hastings-was-myth-historian-says (news report, read 17.12.2026). Not readable: William of Poitiers at Fordham (error 500), Anglo-Saxon Chronicle at Project Gutenberg (503), Historic England (403). The source column is the same in every language.', it: 'Stato: «read» = letto su quella pagina il 28.11.2026; «snippet» = solo risultato di ricerca; «memory» = non controllato. Fonti: W-Has = en.wikipedia.org/wiki/Battle_of_Hastings; ASC = avalon.law.yale.edu/medieval/ang11.asp (Cronaca anglosassone); ASC-G = battleoffulford.org.uk/li_chronicles_2.htm (traduzione G. N. Garmonsway); BT = en.wikipedia.org/wiki/Bayeux_Tapestry_tituli; WoP-P = penelope.uchicago.edu (Guglielmo di Poitiers, frammenti, traduttore non indicato); WoP-S = spartacus-educational.com/MEDpoitiers.htm; WM = sourcebooks.web.fordham.edu/source/1066malmesbury.asp (Guglielmo di Malmesbury); W-Hal = en.wikipedia.org/wiki/Halley%27s_Comet; F24 = france24.com/en/europe/20260321-king-harold-200-mile-march-to-the-battle-of-hastings-was-myth-historian-says (articolo di cronaca, letto il 17.12.2026). Non leggibili: Guglielmo di Poitiers su Fordham (errore 500), Cronaca anglosassone su Project Gutenberg (503), Historic England (403). La colonna delle fonti è uguale in tutte le lingue.' },
    factHead: ['ID', { de: 'Fakt', en: 'Fact', it: 'Fatto' }, { de: 'Status und Quelle', en: 'Status and source', it: 'Stato e fonte' }, { de: 'Abweichung / Anmerkung', en: 'Disagreement / note', it: 'Divergenza / nota' }],
    facts: [
      ['H1', { de: 'Harold an Epiphanias 1066 zum König geweiht', en: 'Harold consecrated king at Epiphany 1066', it: 'Aroldo consacrato re all\'Epifania del 1066' }, { de: 'read: ASC-G (E)', en: 'read: ASC-G (E)', it: 'read: ASC-G (E)' }, { de: 'Datum von Epiphanias (6. Jan.) aus dem Gedächtnis; Kindertext nennt kein Datum', en: 'date of Epiphany (6 Jan) from memory; child text gives no date', it: 'data dell\'Epifania (6 gen.) a memoria; il testo per il bambino non dà la data' }],
      ['H2', { de: 'Harold besiegte die Norweger bei Stamford Bridge, 25. Sept.', en: 'Harold defeated the Norwegian invaders at Stamford Bridge, 25 Sept', it: 'Aroldo sconfisse i norvegesi a Stamford Bridge, 25 sett.' }, { de: 'read: W-Has; ASC-G', en: 'read: W-Has; ASC-G', it: 'read: W-Has; ASC-G' }, { de: '–', en: '–', it: '–' }],
      ['H3', { de: 'Wilhelm landete bei Pevensey, 28. Sept.', en: 'William landed at Pevensey, 28 Sept', it: 'Guglielmo sbarcò a Pevensey, 28 sett.' }, { de: 'read: W-Has; ASC; BT Szene 38', en: 'read: W-Has; ASC; BT scene 38', it: 'read: W-Has; ASC; BT scena 38' }, { de: '–', en: '–', it: '–' }],
      ['H4', { de: 'Überfahrt verzögert, wegen ungünstigen Wetters oder um der englischen Flotte auszuweichen', en: 'Crossing delayed, by unfavourable weather or to avoid the English fleet', it: 'Traversata rimandata, per il tempo sfavorevole o per evitare la flotta inglese' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'zwei Gründe, keiner gewählt', en: 'two reasons, neither chosen', it: 'due motivi, nessuno scelto' }],
      ['H5', { de: 'Komet („langhaariger Stern“), eine Woche lang jede Nacht', en: 'Comet ("long-haired star"), every night for a week', it: 'Cometa («stella dalla lunga chioma»), ogni notte per una settimana' }, { de: 'read: ASC-G; ASC', en: 'read: ASC-G; ASC', it: 'read: ASC-G; ASC' }, { de: '18. oder 24. April; Kindertext sagt April', en: '18 or 24 April; child text says April', it: '18 o 24 aprile; il testo per il bambino dice aprile' }],
      ['H6', { de: 'Teppich: „Diese Leute bestaunen den Stern“ (Szene 32)', en: 'Tapestry: "These people marvel at the star" (scene 32)', it: 'Arazzo: «Questa gente guarda meravigliata la stella» (scena 32)' }, { de: 'read: BT', en: 'read: BT', it: 'read: BT' }, { de: '–', en: '–', it: '–' }],
      ['H7', { de: 'Halleyscher Komet: etwa 76 Jahre (74–80), 1986, nächstes Mal 2061', en: 'Halley\'s Comet: about 76 years (74–80), 1986, next 2061', it: 'Cometa di Halley: circa 76 anni (74–80), 1986, la prossima nel 2061' }, { de: 'read: W-Hal', en: 'read: W-Hal', it: 'read: W-Hal' }, { de: 'Periode etwa 74,7 Jahre; Kindertext nimmt Halleys 76', en: 'period about 74.7 years; child text uses Halley\'s 76', it: 'periodo circa 74,7 anni; il testo usa i 76 di Halley' }],
      ['H8', { de: 'Teppich: „Hier haben die Ritter Hastings verlassen und sind zur Schlacht gegen König Harold gekommen“ (Szene 48)', en: 'Tapestry: "Here the knights have left Hastings and have come to the battle against King Harold" (scene 48)', it: 'Arazzo: «Qui i cavalieri hanno lasciato Hastings e sono venuti alla battaglia contro re Aroldo» (scena 48)' }, { de: 'read: BT', en: 'read: BT', it: 'read: BT' }, { de: 'die Kundschafter in Aufgabe 1 sind Spielrahmen', en: 'the scouts in task 1 are a game frame', it: 'gli esploratori del compito 1 sono una cornice del gioco' }],
      ['H9', { de: 'Nach der überlieferten Darstellung marschierte Harold schnell nach Süden und sammelte unterwegs Kämpfer, etwa 27 Meilen am Tag, etwa 200 Meilen; ein Historiker bestreitet den Marsch', en: 'According to the traditional account, Harold marched south swiftly, gathering forces as he went, about 27 miles a day, about 200 miles; one historian disputes the march', it: 'Secondo il racconto tradizionale, Aroldo marciò in fretta verso sud radunando forze lungo la strada, circa 27 miglia al giorno, circa 200 miglia; uno storico mette in dubbio la marcia' }, { de: 'read: W-Has (etwa 200 Meilen, etwa 27 Meilen am Tag, etwa eine Woche; Startort dort nicht genannt); F24 (200 Meilen von Stamford Bridge nach Hastings; Tom Licence hält den Marsch für einen Mythos)', en: 'read: W-Has (about 200 miles, about 27 miles a day, about a week; start not named there); F24 (200 miles from Stamford Bridge to Hastings; Tom Licence calls the march a myth)', it: 'read: W-Has (circa 200 miglia, circa 27 miglia al giorno, circa una settimana; punto di partenza lì non indicato); F24 (200 miglia da Stamford Bridge a Hastings; Tom Licence definisce la marcia un mito)' }, { de: 'Schätzung', en: 'estimate', it: 'stima' }],
      ['H10', { de: '„William, however, came against him unawares, ere his army was collected“', en: '"William, however, came against him unawares, ere his army was collected"', it: '«William, however, came against him unawares, ere his army was collected»' }, { de: 'read: ASC', en: 'read: ASC', it: 'read: ASC' }, { de: 'Übersetzer nicht genannt', en: 'translator not named', it: 'traduttore non indicato' }],
      ['H11', { de: '14. Okt. 1066, Beginn 9 Uhr, Kampf bis zur Dämmerung', en: '14 Oct 1066, fighting began at 9 a.m., lasted until dusk', it: '14 ott. 1066, inizio alle 9, combattimento fino al crepuscolo' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'Stundenlabels der Runden sind Spiel', en: 'hour labels of the turns are game', it: 'le ore dei turni sono gioco' }],
      ['H12', { de: 'Engländer dicht gedrängt oben an einem steilen Hang; Flanken durch Wald und sumpfigen Boden geschützt', en: 'English in a small, dense formation at the top of a steep slope; flanks protected by woods and marshy ground', it: 'Inglesi in formazione stretta in cima a un pendio ripido; fianchi protetti da boschi e terreno paludoso' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: '–', en: '–', it: '–' }],
      ['H13', { de: 'Schildmauer; „kaum Platz für die Toten zum Fallen“ (WoP); Schilde vorne aneinander (WM)', en: 'Shield wall; "hardly room for the slain to fall" (WoP); "juncture of their shields" (WM)', it: 'Muro di scudi; «appena lo spazio per i morti per cadere» (WoP); scudi uniti davanti (WM)' }, { de: 'read: W-Has; WoP-P; WM', en: 'read: W-Has; WoP-P; WM', it: 'read: W-Has; WoP-P; WM' }, { de: 'WoP-Übersetzer nicht genannt', en: 'WoP translator not named', it: 'traduttore di WoP non indicato' }],
      ['H14', { de: 'Normannische Bogenschützen schossen bergauf mit wenig Wirkung; Pfeile prallten ab oder flogen darüber', en: 'Norman archers shot uphill to little effect; arrows bounced off shields or overshot', it: 'Gli arcieri normanni tirarono in salita con poco effetto; frecce rimbalzate o oltre' }, { de: 'read: W-Has; WM', en: 'read: W-Has; WM', it: 'read: W-Has; WM' }, { de: 'im Spiel: Deckung 2 auf der Kuppe', en: 'in the game: cover 2 on the hilltop', it: 'nel gioco: protezione 2 sulla cima' }],
      ['H15', { de: 'Englisches Heer nur Fußvolk; Huskarle (Berufskrieger) und Fyrd (Aufgebot)', en: 'English army entirely infantry; housecarls (full-time professionals) and fyrd levies', it: 'Esercito inglese solo fanteria; huscarli (professionisti) e fyrd (milizia)' }, { de: 'read: W-Has; WM', en: 'read: W-Has; WM', it: 'read: W-Has; WM' }, { de: '–', en: '–', it: '–' }],
      ['H16', { de: 'Rückzug auf dem linken Flügel, den Bretonen zugeschrieben; Engländer verfolgten', en: 'Retreat blamed on the Bretons on William\'s left; English pursuing', it: 'Ritirata attribuita ai bretoni sulla sinistra di Guglielmo; inglesi all\'inseguimento' }, { de: 'read: W-Has; WoP-P', en: 'read: W-Has; WoP-P', it: 'read: W-Has; WoP-P' }, { de: '–', en: '–', it: '–' }],
      ['H17', { de: 'Vorgetäuschte Flucht: WoP sagt zweimal; die meisten Historiker akzeptieren es, einige halten es für später erfunden; WM beschreibt sie', en: 'Feigned flights: WoP says twice; most historians accept, some say invented later; WM describes them', it: 'Fughe simulate: WoP dice due volte; la maggior parte degli storici accetta, alcuni dicono inventate dopo; WM le descrive' }, { de: 'read: W-Has; WM. snippet: Beeler „Legende“, Bachrach Gegenrede', en: 'read: W-Has; WM. snippet: Beeler "legend", Bachrach rebuttal', it: 'read: W-Has; WM. snippet: Beeler «leggenda», replica di Bachrach' }, { de: 'zweimal (WoP) oder dreimal (snippet); umstritten', en: 'twice (WoP) or three times (snippet); disputed', it: 'due volte (WoP) o tre (snippet); discusso' }],
      ['H18', { de: 'Gerücht, Wilhelm sei tot; er ritt durch sein Heer und zeigte sein Gesicht', en: 'Rumour William was dead; he rode through his forces showing his face', it: 'Voce che Guglielmo fosse morto; cavalcò tra le sue truppe mostrando il viso' }, { de: 'read: W-Has; WoP-P', en: 'read: W-Has; WoP-P', it: 'read: W-Has; WoP-P' }, { de: 'im Spiel ein Ereignis in Runde 2', en: 'in the game an event in turn 2', it: 'nel gioco un evento nel turno 2' }],
      ['H19', { de: 'Engländer sammelten sich auf einer Anhöhe und wurden überwältigt; WM: warfen Speere, rollten Steine', en: 'English rallied on a hillock before being overwhelmed; WM: javelins and rolled stones', it: 'Inglesi raccolti su un\'altura prima di essere sopraffatti; WM: giavellotti e pietre fatte rotolare' }, { de: 'read: W-Has; WM', en: 'read: W-Has; WM', it: 'read: W-Has; WM' }, { de: '–', en: '–', it: '–' }],
      ['H20', { de: 'Der Hang ist heute viel weniger steil als zur Zeit der Schlacht', en: 'The slope is now much less steep than at the time of the battle', it: 'Il pendio oggi è molto meno ripido che al tempo della battaglia' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'warum: nicht gelesen', en: 'why: not read', it: 'perché: non letto' }],
      ['H21', { de: 'Links Bretonen (mit Männern aus Anjou, Poitou, Maine), Mitte Normannen, rechts Franzosen', en: 'Left: Bretons (with men of Anjou, Poitou, Maine); centre: Normans; right: French', it: 'Sinistra: bretoni (con uomini di Angiò, Poitou, Maine); centro: normanni; destra: francesi' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: '–', en: '–', it: '–' }],
      ['H22', { de: 'Ort: Abteigelände oder Caldbec Hill', en: 'Site: abbey site, or Caldbec Hill', it: 'Luogo: area dell\'abbazia o Caldbec Hill' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'umstritten', en: 'disputed', it: 'discusso' }],
      ['H23', { de: 'Normannisches Heer etwa halb Fußvolk, ein Viertel Reiter, ein Viertel Bogen- oder Armbrustschützen', en: 'Norman army about half infantry, a quarter cavalry, a quarter archers or crossbowmen', it: 'Esercito normanno circa metà fanteria, un quarto cavalleria, un quarto arcieri o balestrieri' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'im Spiel: 3 Fuß, 3 Reiter, 2 Bogen', en: 'in the game: 3 foot, 3 horse, 2 archers', it: 'nel gioco: 3 fanti, 3 cavalieri, 2 arcieri' }],
      ['H24', { de: 'Harolds Tod: WM Pfeil (ins Auge laut W-Has; „Gehirn von einem Pfeil durchbohrt“ bei Fordham); Teppich: Figur unklar; Carmen: Wilhelm, „unwahrscheinlich“', en: 'Harold\'s death: WM arrow (to the eye per W-Has; "brain pierced by an arrow" in Fordham); Tapestry: figure unclear; Carmen: William, "unlikely"', it: 'Morte di Aroldo: WM freccia (nell\'occhio secondo W-Has; «cervello trafitto da una freccia» in Fordham); Arazzo: figura non chiara; Carmen: Guglielmo, «improbabile»' }, { de: 'read: W-Has; WM; BT', en: 'read: W-Has; WM; BT', it: 'read: W-Has; WM; BT' }, { de: 'umstritten; beide genannt, keine gewählt', en: 'disputed; both given, none chosen', it: 'discusso; date entrambe, nessuna scelta' }],
      ['H25', { de: 'Leofwine und Gyrth, Harolds Brüder, fielen', en: 'Leofwine and Gyrth, Harold\'s brothers, fell', it: 'Leofwine e Gyrth, fratelli di Aroldo, caddero' }, { de: 'read: BT Szene 52; ASC', en: 'read: BT scene 52; ASC', it: 'read: BT scena 52; ASC' }, { de: '–', en: '–', it: '–' }],
      ['H26', { de: 'Einige Historiker: etwa 2.000 Tote bei den Eindringlingen, etwa doppelt so viele Engländer', en: 'Some historians: about 2,000 invaders and about twice as many English dead', it: 'Alcuni storici: circa 2.000 morti tra gli invasori, circa il doppio tra gli inglesi' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'nur eine Schätzung', en: 'one estimate only', it: 'una sola stima' }],
      ['H27', { de: 'Engländer 7.000–8.000 (meiste), 5.000–13.000 (Spanne); Normannen 10.000–12.000 oder 7.000–8.000', en: 'English 7,000–8,000 (most), 5,000–13,000 (range); Normans 10,000–12,000 or 7,000–8,000', it: 'Inglesi 7.000–8.000 (la maggior parte), 5.000–13.000 (forbice); normanni 10.000–12.000 o 7.000–8.000' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'Spannen', en: 'ranges', it: 'forbici' }],
      ['H28', { de: 'Edgar Ætheling zum König ausgerufen', en: 'Edgar Ætheling proclaimed king', it: 'Edgar Ætheling proclamato re' }, { de: 'read: W-Has; ASC', en: 'read: W-Has; ASC', it: 'read: W-Has; ASC' }, { de: '–', en: '–', it: '–' }],
      ['H29', { de: 'Englische Anführer ergaben sich Wilhelm bei Berkhamsted', en: 'English leaders surrendered to William at Berkhamsted', it: 'I capi inglesi si arresero a Guglielmo a Berkhamsted' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: '–', en: '–', it: '–' }],
      ['H30', { de: 'Krönung 25. Dez. 1066, Westminster Abbey', en: 'Crowned 25 Dec 1066, Westminster Abbey', it: 'Incoronato il 25 dic. 1066, abbazia di Westminster' }, { de: 'read: W-Has; ASC', en: 'read: W-Has; ASC', it: 'read: W-Has; ASC' }, { de: '–', en: '–', it: '–' }],
      ['H31', { de: 'Battle Abbey von Wilhelm am Ort gegründet', en: 'Battle Abbey founded by William at the site', it: 'Battle Abbey fondata da Guglielmo sul luogo' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: '–', en: '–', it: '–' }],
      ['H32', { de: 'Domesday Book 1086: „bellum Haestingas“', en: 'Domesday Book 1086: "bellum Haestingas"', it: 'Domesday Book 1086: «bellum Haestingas»' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: '–', en: '–', it: '–' }],
      ['H33', { de: 'ASC: die Franzosen behielten das Feld, „wie Gott es ihnen für die Sünden des Volkes gewährte“', en: 'ASC: "the Frenchmen gained the field of battle, as God granted them for the sins of the nation"', it: 'ASC: i francesi ebbero il campo, «come Dio concesse loro per i peccati della nazione»' }, { de: 'read: ASC', en: 'read: ASC', it: 'read: ASC' }, { de: 'nicht im Kindertext (Urteil der Quelle)', en: 'not in child texts (judgement in the source)', it: 'non nei testi per il bambino (giudizio della fonte)' }],
      ['H34', { de: 'Teppich: „Hier fielen Engländer und Franzosen zugleich in der Schlacht“ (53); (56)', en: 'Tapestry: "Here English and French fell at the same time in battle" (53); (56)', it: 'Arazzo: «Qui inglesi e francesi caddero insieme in battaglia» (53); (56)' }, { de: 'read: BT', en: 'read: BT', it: 'read: BT' }, { de: 'nur hier', en: 'parent screen only', it: 'solo qui' }],
      ['H35', { de: 'Malfosse („böser Graben“): was dort geschah und wo, ist unklar', en: 'Malfosse ("evil ditch"): what happened and where is unclear', it: 'Malfosse («fossato maledetto»): cosa successe e dove non è chiaro' }, { de: 'read: W-Has', en: 'read: W-Has', it: 'read: W-Has' }, { de: 'nur hier', en: 'parent screen only', it: 'solo qui' }],
      ['H36', { de: '„Et fuga verterunt Angli“ vielleicht eine Ergänzung des 19. Jahrhunderts (Musset)', en: '"Et fuga verterunt Angli" possibly a 19th-century addition (Musset)', it: '«Et fuga verterunt Angli» forse un\'aggiunta dell\'Ottocento (Musset)' }, { de: 'read: BT', en: 'read: BT', it: 'read: BT' }, { de: 'nur hier', en: 'parent screen only', it: 'solo qui' }],
      ['P1', { de: 'Bergauf arbeitet man gegen die Schwerkraft; ein Stoß trägt eine Kugel eine Rampe weniger weit hinauf als hinunter', en: 'Attacking uphill works against gravity; a push carries a ball less far up a ramp than down', it: 'In salita si lavora contro la gravità; una spinta porta una biglia meno lontano su una rampa che in discesa' }, { de: 'memory (allgemeine Physik)', en: 'memory (general physics)', it: 'memory (fisica generale)' }, { de: 'keine historische Aussage', en: 'not a historical claim', it: 'non è un\'affermazione storica' }]
    ],
    choicesTitle: { de: "Entscheidungen, die nicht neutral sind (aus dem Entwurf, nicht aufgelöst)", en: "Choices that are not neutral (from the draft, not resolved)", it: "Scelte che non sono neutrali (dalla bozza, non risolte)" },
    choices: [
      { de: 'Seite. Das Kind spielt die Seite, die gewonnen hat. Die englische Seite verteidigt ihr eigenes Land und ihren König. Das steht nicht im Kindertext, und es zu sagen wäre auch eine Entscheidung.', en: 'Side. The child plays the side that won. The English side is the one defending its own country and king. That is not said in the child\'s text, and saying it would be a choice too.', it: 'Parte. Il bambino gioca con la parte che ha vinto. La parte inglese è quella che difende il proprio paese e il proprio re. Nel testo per il bambino non c\'è, e dirlo sarebbe anche questa una scelta.' },
      { de: 'Warum Wilhelm kam, fehlt. Sein Anspruch auf den englischen Thron wurde nicht gelesen. Ohne ihn wirkt die Landung unerklärt; mit ihm bräuchte es eine Quelle und eine Seite in einem Streit.', en: 'Why William came is left out. His claim to the English throne was not read. Leaving it out makes the invasion look unexplained; putting it in needs a source and takes a side in a dispute.', it: 'Perché Guglielmo venne non c\'è. La sua pretesa al trono inglese non è stata letta. Senza, lo sbarco sembra senza spiegazione; con, servirebbe una fonte e si prenderebbe posizione in una disputa.' },
      { de: '„Die Normannen“. Wilhelms Heer bestand auch aus Bretonen und Franzosen (H21). Die Seite heißt im Spiel „Wilhelms Heer“; die Schlacht-Einleitung nennt alle drei.', en: '"The Normans". William\'s army included Bretons and French (H21). The side is called "William\'s army" in the game; the battle intro names all three.', it: '«I normanni». L\'esercito di Guglielmo comprendeva anche bretoni e francesi (H21). Nel gioco la parte si chiama «l\'esercito di Guglielmo»; l\'introduzione della battaglia nomina tutti e tre.' },
      { de: 'Die entscheidende Aufgabe beruht auf der vorgetäuschten Flucht, die einige Historiker bestreiten (H17). Der Aufgabentext sagt das, aber das Spiel belohnt das Kind dafür.', en: 'The decisive task rests on the feigned flight, which some historians dispute (H17). The task text says so, but the game rewards the child for it.', it: 'Il compito decisivo si basa sulla fuga simulata, che alcuni storici contestano (H17). Il testo del compito lo dice, ma il gioco premia il bambino per questo.' },
      { de: 'Quellen nach Seiten. Die Chronik ist englisch. Wer Wilhelm von Poitiers war und wer den Teppich machte, wurde nicht gelesen. Nur die Chronik und Malmesbury wurden in voller Übersetzung gelesen.', en: 'Sources by side. The Chronicle is English. Who William of Poitiers was and who made the Tapestry was not read. Only the Chronicle and Malmesbury were read in full translation.', it: 'Fonti per parte. La Cronaca è inglese. Chi fosse Guglielmo di Poitiers e chi abbia fatto l\'Arazzo non è stato letto. Solo la Cronaca e Malmesbury sono state lette in traduzione completa.' },
      { de: 'Wörter. DE „Aufgebot“ für Fyrd, „Huskarle“; EN „levy“; IT „milizia“, „huscarli“. Ausgelassen: der Satz der Chronik „wie Gott es ihnen für die Sünden des Volkes gewährte“ (H33), ein Urteil der Quelle.', en: 'Words. DE "Aufgebot" for fyrd, "Huskarle"; EN "levy"; IT "milizia", "huscarli". Left out: the Chronicle phrase "as God granted them for the sins of the nation" (H33), a judgement in the source.', it: 'Parole. DE «Aufgebot» per fyrd, «Huskarle»; EN «levy»; IT «milizia», «huscarli». Lasciata fuori: la frase della Cronaca «come Dio concesse loro per i peccati della nazione» (H33), un giudizio della fonte.' },
      { de: 'Siegtext „Der Hügel ist genommen“ statt „Sieg“.', en: 'Win screen "The hill is taken" instead of "Victory".', it: 'Testo di vittoria «La collina è presa» invece di «Vittoria».' },
      { de: 'Harolds Tod steht in der Nachbesprechung, nicht auf dem Spielfeld. Das Bild vom Pfeil im Auge ist das bekannteste der Schlacht; die Nachbesprechung sagt, dass es umstritten ist.', en: 'Harold\'s death is in the debrief, not on the board. The arrow-in-the-eye picture is the best-known image of the battle; the debrief says it is disputed.', it: 'La morte di Aroldo è nel resoconto finale, non sul tabellone. La freccia nell\'occhio è l\'immagine più conosciuta della battaglia; il resoconto dice che è discussa.' },
    ],
    disputedTitle: {"de":"Was Legende oder umstritten ist","en":"What is legend or disputed","it":"Che cosa è leggenda o discusso"},
    disputed: [
      {"de":"Umstritten: der Pfeil im Auge. Malmesbury bei Fordham: „Gehirn von einem Pfeil durchbohrt“; die Enzyklopädie gibt Malmesbury als „Pfeil ins Auge“ wieder; die Teppich-Inschrift steht über mehreren Figuren; das Carmen sagt, Wilhelm tötete ihn, „unwahrscheinlich“ (H24).","en":"Disputed: the arrow in the eye. Malmesbury in the Fordham translation: \"his brain pierced by an arrow\"; the encyclopaedia reports Malmesbury as \"an arrow to the eye\"; the Tapestry caption stands over several figures; the Carmen says William killed him, \"unlikely\" (H24).","it":"Discusso: la freccia nell'occhio. Malmesbury nella traduzione Fordham: «cervello trafitto da una freccia»; l'enciclopedia riporta Malmesbury come «una freccia nell'occhio»; la scritta dell'Arazzo sta sopra più figure; il Carmen dice che lo uccise Guglielmo, «improbabile» (H24)."},
      {"de":"Umstritten: die vorgetäuschten Fluchten. Zweimal (Wilhelm von Poitiers, wie berichtet), auch bei Malmesbury; die meisten Historiker akzeptieren sie; einige (Beeler, nur Suchergebnis) nennen sie Legende, andere (Bachrach) antworten, die Taktik sei lange vorher benutzt worden (H17).","en":"Disputed: the feigned flights. Twice (William of Poitiers, as reported), also in Malmesbury; most historians accept them; some (Beeler, search result only) call them legend, others (Bachrach) answer that the tactic was used long before (H17).","it":"Discusso: le fughe simulate. Due volte (Guglielmo di Poitiers, come riportato), anche in Malmesbury; la maggior parte degli storici le accetta; alcuni (Beeler, solo risultato di ricerca) le chiamano leggenda, altri (Bachrach) rispondono che la tattica era usata da molto prima (H17)."},
      {"de":"Umstritten: der Ort (Abteigelände oder Caldbec Hill, H22) und der Malfosse, was dort geschah und wo (H35).","en":"Disputed: the site (abbey site or Caldbec Hill, H22) and the Malfosse, what happened there and where (H35).","it":"Discusso: il luogo (area dell'abbazia o Caldbec Hill, H22) e il Malfosse, cosa vi accadde e dove (H35)."},
      {"de":"Vielleicht später ergänzt: die letzte Teppich-Inschrift „Et fuga verterunt Angli“ („und die Engländer wandten sich zur Flucht“) hält ein Forscher (Musset) für eine Ergänzung bei einer Restaurierung im 19. Jahrhundert (H36).","en":"Possibly added later: the last Tapestry caption \"Et fuga verterunt Angli\" (\"and the English turned in flight\") is thought by one scholar (Musset) to have been added in a 19th-century restoration (H36).","it":"Forse aggiunta dopo: l'ultima scritta dell'Arazzo «Et fuga verterunt Angli» («e gli inglesi si diedero alla fuga») secondo uno studioso (Musset) fu aggiunta in un restauro dell'Ottocento (H36)."}
    ],
    ageTitle: { de: 'Hinweis zum Alter (Fakten)', en: 'Note on age (facts)', it: 'Nota sull\'età (fatti)' },
    age: [
      { de: 'Die Nachbesprechung nennt Tote: den englischen König und seine zwei Brüder, und eine Schätzung von etwa 6.000 Toten an einem Tag (H24, H25, H26).', en: 'The debrief names deaths: the English king and his two brothers, and an estimate of about 6,000 dead in one day (H24, H25, H26).', it: 'Il resoconto finale nomina dei morti: il re inglese e i suoi due fratelli, e una stima di circa 6.000 morti in un giorno (H24, H25, H26).' },
      { de: 'Die Inschriften des Teppichs von Bayeux nennen Gefallene (H25, H34). Wenn Sie ihn zeigen: Er stellt nach der Erinnerung des Entwurfs getötete Menschen und Pferde dar (nicht geprüft).', en: 'The Bayeux Tapestry captions name the fallen (H25, H34). If you show it: by the draft author\'s memory it depicts killed men and horses (not checked).', it: 'Le scritte dell\'Arazzo di Bayeux nominano i caduti (H25, H34). Se lo mostrate: secondo il ricordo dell\'autore della bozza raffigura uomini e cavalli uccisi (non controllato).' },
      { de: 'Im Spiel nur Figuren mit Buchstaben, keine Bilder von Menschen.', en: 'Tokens with letters only; no images of people in the game.', it: 'Nel gioco solo pedine con lettere, nessuna immagine di persone.' }
    ]
  }
};
