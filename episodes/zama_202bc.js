// Episode data: Zama, 202 BC (the child plays Scipio's side). Pure data: no functions; all tasks use the built-in 'match' judge.
// Texts, hints and numbers from an unpublished working draft (not in this repository); [Z..] = fact IDs of that draft's fact table (shown on the parent screen).
// Unit numbers are invented and were tuned AI-vs-AI only (see docs/notes/zama_202bc.md).
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};
Gesta.episodes = Gesta.episodes || {};

Gesta.episodes.zama_202bc = {
  id: "zama_202bc",
  order: -202,
  cover: { src: "assets/covers/zama_map_usma.png", credit: "Battle of Zama, 202 BC, diagram by the Department of History, United States Military Academy (SVG redraw by MagentaGreen), public domain" },
  music: { reading: "assets/music/bach_goldberg_aria.mp3", battle: "assets/music/macleod_prelude_and_action.mp3" },
  credits: [
    { what: "Music (assets/music/bach_goldberg_aria.mp3): J. S. Bach, Goldberg Variations BWV 988, Aria da capo", author: "Kimiko Ishizaka (Open Goldberg Variations)", licence: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_J.S._Bach-_-Open-_Goldberg_Variations,_BWV_988_(Piano)_-_31_Aria_da_Capo_%C3%A8_Fine.mp3" },
    { what: "Music (assets/music/macleod_prelude_and_action.mp3): \"Prelude and Action\"", author: "Kevin MacLeod (incompetech.com)", licence: "CC BY 4.0 (Creative Commons: By Attribution 4.0 License)", url: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Prelude%20and%20Action.mp3" },
    { what: "Terrain tiles (assets/tiles/t_meadow.svg)", author: "drawn by an AI agent for this game", licence: "not taken from any source", url: "" },
    { what: "Roman shield icon (assets/icons/roman-shield.svg)", author: "Delapouite, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/delapouite/roman-shield.html" },
    { what: "Thrown spear icon (assets/icons/thrown-spear.svg)", author: "Lorc, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/lorc/thrown-spear.html" },
    { what: "Horse head icon (assets/icons/horse-head.svg)", author: "Delapouite, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/delapouite/horse-head.html" },
    { what: "Elephant icon (assets/icons/elephant.svg)", author: "Delapouite, game-icons.net", licence: "CC BY 3.0", url: "https://game-icons.net/1x1/delapouite/elephant.html" },
    { what: "Battle of Zama diagram (assets/covers/zama_map_usma.png)", author: "Department of History, United States Military Academy (SVG redraw by MagentaGreen)", licence: "Public domain (US federal government work)", url: "https://commons.wikimedia.org/wiki/File:Battle_of_Zama,_202_BC.svg" }
  ],
  defaultLang: "de",
  languages: ["de", "en", "it"],
  title: { de: "Zama, 202 v. Chr.", en: "Zama, 202 BC", it: "Zama, 202 a.C." },
  summary: { de: "Gassen, Lärm und eine lange Reihe: Elefanten gegen Manipel.", en: "Lanes, noise and a long line: elephants against maniples.", it: "Corridoi, rumore e una lunga fila: elefanti contro manipoli." },

  needs: {
    from: 6,
    note: { de: "Was du vor dem Start wissen solltest. Alles andere steht in den Hinweisen.", en: "What you should know before you start. Everything else is in the hints.", it: "Cosa dovresti sapere prima di cominciare. Tutto il resto è nei suggerimenti." },
    items: [
      { subject: { de: "Gesellschaftswissenschaften", en: "Social studies", it: "Scienze sociali" }, grade: 5,
        topic: { de: "Zeitleiste: Jahre vor Christus", en: "Timeline: years before Christ", it: "Linea del tempo: anni avanti Cristo" },
        recap: { de: "Vor Christi Geburt zählt man die Jahre rückwärts. 218 v. Chr. liegt also vor 202 v. Chr. Je größer die Zahl, desto länger ist es her.", en: "Before the birth of Christ the years are counted backwards. So 218 BC comes before 202 BC. The bigger the number, the longer ago it was.", it: "Prima della nascita di Cristo gli anni si contano all'indietro. Quindi il 218 a.C. viene prima del 202 a.C. Più grande è il numero, più tempo è passato." } },
      { subject: { de: "Gesellschaftswissenschaften", en: "Social studies", it: "Scienze sociali" }, grade: 6,
        topic: { de: "Antike: das Römische Reich", en: "Antiquity: the Roman Empire", it: "Antichità: l'Impero romano" },
        recap: { de: "Rom war zuerst eine Stadt in Italien und wurde dann zu einem großen Reich. Karthago war eine Stadt in Nordafrika, im heutigen Tunesien. Beide wollten über das Meer und die Länder ringsum bestimmen.", en: "Rome was first a city in Italy and then became a large empire. Carthage was a city in North Africa, in today's Tunisia. Both wanted to control the sea and the lands around it.", it: "Roma all'inizio era una città in Italia e poi diventò un grande impero. Cartagine era una città nel Nord Africa, nell'attuale Tunisia. Tutte e due volevano comandare sul mare e sulle terre intorno." } },
      { subject: { de: "Naturwissenschaften", en: "Science", it: "Scienze" }, grade: 6,
        topic: { de: "Verhalten von Tieren: Reiz und Reaktion", en: "Animal behaviour: stimulus and response", it: "Comportamento degli animali: stimolo e reazione" },
        recap: { de: "Tiere reagieren auf das, was sie sehen, hören und riechen. Ein plötzlicher Reiz, zum Beispiel ein lauter Knall, kann ein Tier erschrecken. Viele Tiere laufen dann weg.", en: "Animals react to what they see, hear and smell. A sudden stimulus, for example a loud bang, can startle an animal. Many animals then run away.", it: "Gli animali reagiscono a quello che vedono, sentono e annusano. Uno stimolo improvviso, per esempio un forte botto, può spaventare un animale. Molti animali allora scappano." } },
      { subject: { de: "Mathematik", en: "Maths", it: "Matematica" }, grade: 4,
        topic: { de: "Lage auf Karten beschreiben, Felder abzählen", en: "Describing positions on maps, counting squares", it: "Descrivere posizioni sulle mappe, contare le caselle" },
        recap: { de: "Auf einer Karte mit Feldern findest du einen Ort über Spalte und Zeile. Oben ist Norden. Wie breit etwas ist, siehst du, wenn du die Felder nebeneinander abzählst.", en: "On a map with squares you find a place by its column and row. North is at the top. How wide something is you see by counting the squares side by side.", it: "Su una mappa a caselle trovi un luogo con la colonna e la riga. In alto c'è il nord. Quanto è larga una cosa lo vedi contando le caselle una accanto all'altra." } }
    ]
  },

  expect: { answers: { lanes: { order: "B" }, noise: { act: "B" }, wings: { where: "P2" } }, winSeed: 2 },

  ui: {
    unchecked: { de: "Die Fakten dieser Episode wurden am 28.11.2026 von einem KI-Agenten gegen die aufgeführten Quellen geprüft, nicht von einem Historiker oder Lehrer. Spielregeln, die von den Quellen abweichen, sind im Text markiert. Quellen: Knopf „Für Eltern“.", en: "The facts in this episode were checked on 28.11.2026 by an AI agent against the listed sources, not by a historian or teacher. Game rules that differ from the sources are marked in the text. Sources: button \"For parents\".", it: "I fatti di questo episodio sono stati controllati il 28.11.2026 da un agente IA rispetto alle fonti elencate, non da uno storico o da un insegnante. Le regole del gioco che si discostano dalle fonti sono segnate nel testo. Fonti: pulsante «Per i genitori»." },
    parent: { de: "Für Eltern", en: "For parents", it: "Per i genitori" },
    back: { de: "Zurück zum Spiel", en: "Back to the game", it: "Torna al gioco" },
    next: { de: "Weiter", en: "Next", it: "Avanti" },
    tryIt: { de: "Prüfen", en: "Check", it: "Verifica" },
    attempt: { de: "Versuch", en: "Try", it: "Tentativo" },
    of: { de: "von", en: "of", it: "di" },
    endTurn: { de: "Runde beenden", en: "End round", it: "Finisci il turno" },
    turn: { de: "Runde", en: "Round", it: "Turno" },
    week: { de: "Abschnitt", en: "Phase", it: "Fase" },
    weather: { de: "Boden", en: "Ground", it: "Terreno" },
    events: { de: "Meldungen", en: "Reports", it: "Notizie" },
    yourSide: { de: "Du stehst auf der Seite von", en: "You are on the side of", it: "Sei dalla parte di" },
    restart: { de: "Nochmal von vorn", en: "Start again", it: "Ricomincia da capo" },
    seed: { de: "Zufallszahl", en: "Seed", it: "Numero casuale" },
    hints: { de: "Was du weißt:", en: "What you know:", it: "Quello che sai:" },
    help: { de: "Klick auf eine eigene Figur, dann auf ein grünes Feld (ziehen) oder einen rot umrandeten Gegner (angreifen). Zahl oben: Stärke, unten: Lebenspunkte. Die Veliten (V) werfen Speere 2 Felder weit.", en: "Click one of your tokens, then a green square (move) or an opponent with a red border (attack). Top number: strength, bottom: hit points. The velites (V) throw javelins 2 squares far.", it: "Clicca su una tua pedina, poi su una casella verde (muovere) o su un avversario con il bordo rosso (attaccare). Numero in alto: forza, in basso: punti vita. I veliti (V) lanciano giavellotti a 2 caselle di distanza." },
    outcome: {
      win: { de: "Hannibals Heer ist geschlagen.", en: "Hannibal's army is beaten.", it: "L'esercito di Annibale è sconfitto." },
      lose: { de: "Hannibals Heer ist nicht geschlagen.", en: "Hannibal's army is not beaten.", it: "L'esercito di Annibale non è sconfitto." },
      partial: { de: "Noch nicht entschieden.", en: "Not decided yet.", it: "Non ancora deciso." },
      undecided: { de: "Am Abend ist noch nichts entschieden.", en: "By evening nothing is decided.", it: "A sera non è ancora deciso niente." }
    }
  },

  sides: {
    rome: { name: { de: "Scipio (Rom)", en: "Scipio (Rome)", it: "Scipione (Roma)" }, color: "#a33a2a" },
    carth: { name: { de: "Hannibal (Karthago)", en: "Hannibal (Carthage)", it: "Annibale (Cartagine)" }, color: "#4a4a4a" }
  },

  unitKinds: {
    r_hast: { side: "rome", mark: "#ffd23a", letter: "H", icon: "assets/icons/roman-shield.svg", name: { de: "Hastati", en: "Hastati", it: "Astati" }, hp: 10, str: 4, move: 1, range: 1, tags: ["infantry"] },
    r_princ: { side: "rome", mark: "#ffffff", letter: "P", icon: "assets/icons/roman-shield.svg", name: { de: "Principes", en: "Principes", it: "Principi" }, hp: 10, str: 3, move: 1, range: 1, tags: ["infantry"] },
    r_tri: { side: "rome", mark: "#33d6e0", letter: "T", icon: "assets/icons/roman-shield.svg", name: { de: "Triarier", en: "Triarii", it: "Triari" }, hp: 10, str: 4, move: 1, range: 1, tags: ["infantry"] },
    r_vel: { side: "rome", letter: "V", icon: "assets/icons/thrown-spear.svg", name: { de: "Veliten (Leichtbewaffnete)", en: "Velites (light troops)", it: "Veliti (truppe leggere)" }, hp: 5, str: 1, move: 2, range: 2, accuracy: 0.6, tags: ["light"], bonusVs: { elephant: 1 } },
    r_cav: { side: "rome", mark: "#ffffff", letter: "R", icon: "assets/icons/horse-head.svg", name: { de: "Reiter (Laelius, Masinissa)", en: "Cavalry (Laelius, Masinissa)", it: "Cavalieri (Lelio, Masinissa)" }, hp: 8, str: 4, move: 3, range: 1, tags: ["cavalry"] },
    c_ele: { side: "carth", letter: "E", icon: "assets/icons/elephant.svg", name: { de: "Elefant", en: "Elephant", it: "Elefante" }, hp: 10, str: 7, move: 2, range: 1, tags: ["elephant"], bonusVs: { infantry: 2 } },
    c_merc: { side: "carth", letter: "S", name: { de: "Söldner", en: "Mercenaries", it: "Mercenari" }, hp: 7, str: 4, move: 1, range: 1, tags: ["infantry"] },
    c_afr: { side: "carth", letter: "A", name: { de: "Karthager und Afrikaner", en: "Carthaginians and Africans", it: "Cartaginesi e Africani" }, hp: 7, str: 3, move: 1, range: 1, tags: ["infantry"] },
    c_vet: { side: "carth", letter: "I", name: { de: "Hannibals Veteranen aus Italien", en: "Hannibal's veterans from Italy", it: "Veterani di Annibale dall'Italia" }, hp: 11, str: 4, move: 1, range: 1, tags: ["infantry"] },
    c_cav: { side: "carth", mark: "#f0a030", letter: "K", icon: "assets/icons/horse-head.svg", name: { de: "Reiter", en: "Cavalry", it: "Cavalieri" }, hp: 6, str: 2, move: 3, range: 1, tags: ["cavalry"] }
  },

  stages: [
    {
      id: "lanes",
      type: "task",
      title: { de: "Wie stehen die Manipel?", en: "How do the maniples stand?", it: "Come stanno i manipoli?" },
      intro: {
        de: "Von 218 bis 201 v. Chr. kämpfen Rom und Karthago im Zweiten Punischen Krieg [Z21]. Hannibal aus Karthago ist mit seinem Heer und Elefanten über die Pyrenäen und die Alpen nach Italien gezogen [Z21]. 204 v. Chr. landet ein römisches Heer unter Scipio in Afrika, bei Utica; 203 v. Chr. besiegt es ein Heer aus Karthagern und Numidern, und Karthago ruft Hannibal aus Italien zurück [Z20]. Jetzt, 202 v. Chr., stehen Hannibal und Scipio sich bei Zama gegenüber, fünf Tagesmärsche westlich von Karthago [Z01, Z19]. Vor der Schlacht haben sich die beiden Feldherren getroffen, nur mit einem Dolmetscher [Z05]. Du stehst auf der Seite Scipios. Mit ihm ist Masinissa, ein numidischer Fürst, mit 6.000 Fußsoldaten und 4.000 Reitern [Z02].",
        en: "From 218 to 201 BC Rome and Carthage fight the Second Punic War [Z21]. Hannibal of Carthage has marched his army and elephants over the Pyrenees and the Alps into Italy [Z21]. In 204 BC a Roman army under Scipio lands in Africa, near Utica; in 203 BC it defeats an army of Carthaginians and Numidians, and Carthage calls Hannibal back from Italy [Z20]. Now, in 202 BC, Hannibal and Scipio face each other near Zama, five days' march west of Carthage [Z01, Z19]. Before the battle the two commanders met, with only an interpreter [Z05]. You are on Scipio's side. With him is Masinissa, a Numidian prince, with 6,000 foot soldiers and 4,000 horsemen [Z02].",
        it: "Dal 218 al 201 a.C. Roma e Cartagine combattono la seconda guerra punica [Z21]. Annibale di Cartagine ha portato il suo esercito e i suoi elefanti oltre i Pirenei e le Alpi fino in Italia [Z21]. Nel 204 a.C. un esercito romano guidato da Scipione sbarca in Africa, vicino a Utica; nel 203 a.C. sconfigge un esercito di Cartaginesi e Numidi, e Cartagine richiama Annibale dall'Italia [Z20]. Adesso, nel 202 a.C., Annibale e Scipione si trovano uno di fronte all'altro vicino a Zama, a cinque giorni di marcia a ovest di Cartagine [Z01, Z19]. Prima della battaglia i due comandanti si sono incontrati, solo con un interprete [Z05]. Tu sei dalla parte di Scipione. Con lui c'è Masinissa, un principe numida, con 6.000 soldati a piedi e 4.000 cavalieri [Z02]."
      },
      hints: [
        { text: { de: "Hannibal stellt seine Elefanten ganz nach vorn. Es sind mehr als 80. [Z07]", en: "Hannibal puts his elephants right at the front. There are more than 80. [Z07]", it: "Annibale mette i suoi elefanti proprio davanti. Sono più di 80. [Z07]" }, short: { de: "Elefanten ganz vorn", en: "elephants at the front", it: "elefanti davanti" } },
        { text: { de: "Hannibal will mit den Elefanten die Reihen des Gegners durcheinanderbringen und aufbrechen. [Z16]", en: "Hannibal wants the elephants to throw the opponent's rows into confusion and break them. [Z16]", it: "Annibale vuole che gli elefanti mettano in disordine le file dell'avversario e le spezzino. [Z16]" }, short: { de: "Elefanten sollen Reihen aufbrechen", en: "elephants are meant to break rows", it: "gli elefanti devono spezzare le file" } },
        { text: { de: "Gewöhnlich stellen die Römer die Manipel der zweiten Reihe genau hinter die Lücken der ersten Reihe, wie die Felder auf einem Schachbrett. [Z06]", en: "Usually the Romans place the maniples of the second row exactly behind the gaps of the first row, like the squares of a chessboard. [Z06]", it: "Di solito i Romani mettono i manipoli della seconda fila proprio dietro i vuoti della prima fila, come le caselle di una scacchiera. [Z06]" }, short: { de: "sonst Schachbrett", en: "usually a chessboard", it: "di solito a scacchiera" } },
        { text: { de: "In diesem Spiel läuft ein Elefant im Angriff geradeaus, Feld für Feld. Steht etwas im Weg, rennt er hinein. In den Quellen: Einige Elefanten liefen durch die Lücken, andere zur Seite [Z09].", en: "In this game a charging elephant runs straight ahead, cell by cell. If something is in the way, it runs into it. In the sources: some elephants ran through the gaps, others to the side [Z09].", it: "In questo gioco un elefante che carica corre dritto, casella dopo casella. Se trova qualcosa sulla strada, ci va addosso. Nelle fonti: alcuni elefanti passarono per i vuoti, altri di lato [Z09]." }, short: { de: "Elefant läuft geradeaus", en: "elephant runs straight", it: "l'elefante corre dritto" } }
      ],
      answerFrom: [1, 2, 3],
      explain: {
        de: "Ein römisches Heer steht in drei Reihen: vorn die Hastati, dahinter die Principes, ganz hinten die Triarier. Jede Reihe besteht aus Blöcken, den Manipeln. Zwischen den Manipeln sind Lücken. Du bestimmst, wo die Manipel der zweiten Reihe stehen. Die Felder auf der Karte zeigen die Wahl. Du hast {tries} Versuche.",
        en: "A Roman army stands in three rows: in front the hastati, behind them the principes, at the back the triarii. Each row is made of blocks, the maniples. Between the maniples there are gaps. You decide where the maniples of the second row stand. The squares on the map show the choice. You have {tries} tries.",
        it: "Un esercito romano sta su tre file: davanti gli astati, dietro di loro i principi, in fondo i triari. Ogni fila è fatta di blocchi, i manipoli. Tra i manipoli ci sono dei vuoti. Tu decidi dove stanno i manipoli della seconda fila. Le caselle sulla mappa mostrano la scelta. Hai {tries} tentativi."
      },
      pickMap: "battle",
      variables: [
        { id: "order", label: { de: "Aufstellung", en: "Formation", it: "Schieramento" }, options: [
          { id: "A", cells: [[2, 6], [4, 6], [4, 7]], label: { de: "A: Schachbrett (Principes hinter den Lücken)", en: "A: Chessboard (principes behind the gaps)", it: "A: Scacchiera (principi dietro i vuoti)" } },
          { id: "B", cells: [[3, 6], [5, 6], [3, 7]], label: { de: "B: Gassen (Principes direkt hinter den Hastati)", en: "B: Lanes (principes directly behind the hastati)", it: "B: Corridoi (principi proprio dietro gli astati)" } },
          { id: "C", cells: [[3, 6], [4, 6], [5, 6]], label: { de: "C: Geschlossen (keine Lücken)", en: "C: Closed (no gaps)", it: "C: Chiuso (nessun vuoto)" } }
        ] }
      ],
      constants: { tries: 3 },
      judge: "match",
      answer: { order: "B" },
      wrong: { order: { A: "chess", C: "closed" } },
      maxAttempts: 3,
      feedback: {
        right: { de: "Richtig. So hat Scipio aufgestellt: die Principes nicht hinter die Lücken, sondern direkt hinter die Manipel der ersten Reihe, wegen der vielen Elefanten. In die Gassen stellte er die Leichtbewaffneten, die Veliten. Sie sollten zuerst kämpfen und dann durch die Gassen nach hinten laufen [Z06].", en: "Right. That is how Scipio drew up his army: the principes not behind the gaps but directly behind the maniples of the first row, because of the many elephants. In the lanes he placed the light troops, the velites. They were to fight first and then run back through the lanes [Z06].", it: "Giusto. Scipione schierò così il suo esercito: i principi non dietro i vuoti, ma proprio dietro i manipoli della prima fila, a causa dei tanti elefanti. Nei corridoi mise le truppe leggere, i veliti. Dovevano combattere per primi e poi correre indietro attraverso i corridoi [Z06]." },
        chess: { de: "Folge mit dem Finger einer Lücke in der vorderen Reihe geradeaus nach hinten (Hinweise 3 und 4). Wo kommt der Elefant an?", en: "Follow a gap in the front row straight back with your finger (hints 3 and 4). Where does the elephant end up?", it: "Segui con il dito un vuoto della prima fila dritto verso il fondo (suggerimenti 3 e 4). Dove arriva l'elefante?" },
        closed: { de: "Lies Hinweis 2 noch einmal. Was will Hannibal mit einer geschlossenen Reihe machen?", en: "Read hint 2 again. What does Hannibal want to do to a closed row?", it: "Rileggi il suggerimento 2. Che cosa vuole fare Annibale con una fila chiusa?" },
        gaveUp: { de: "Die Lösung: B, Gassen. Die Elefanten sollen Reihen aufbrechen (Hinweis 2); eine geschlossene Reihe ist genau das, was sie aufbrechen können. Beim Schachbrett führt jede Lücke vorn geradeaus in einen Manipel der zweiten Reihe (Hinweise 3 und 4). Nur wenn die Manipel hintereinander stehen, führt eine gerade Gasse durch das ganze Heer [Z06]. Dein Heer steht jetzt wie gewöhnlich: als Schachbrett.", en: "The answer: B, lanes. The elephants are meant to break rows (hint 2); a closed row is exactly what they can break. In the chessboard every gap in front leads straight into a maniple of the second row (hints 3 and 4). Only when the maniples stand one behind another does a straight lane lead through the whole army [Z06]. Your army now stands as usual: as a chessboard.", it: "La soluzione: B, corridoi. Gli elefanti devono spezzare le file (suggerimento 2); una fila chiusa è proprio quello che possono spezzare. Nella scacchiera ogni vuoto davanti porta dritto in un manipolo della seconda fila (suggerimenti 3 e 4). Solo se i manipoli stanno uno dietro l'altro, un corridoio dritto attraversa tutto l'esercito [Z06]. Il tuo esercito ora sta come al solito: a scacchiera." }
      },
      reward: {
        unlock: "lanes", byAttempt: [1, 1, 1], onFail: 0,
        text: { de: "Gassen: {lanes} von 1. In diesem Spiel: Bei 1 stehen deine Manipel in Gassen, und der Elefant in der Mitte läuft die Gasse hinunter, ohne anzugreifen. Bei 0 stehen sie wie ein Schachbrett, und der Elefant greift deine Hastati an, in den Runden 1 und 2 mit +2 Stärke. In den Quellen: Einige Elefanten entkamen durch die Lücken, die Scipio gelassen hatte [Z09].", en: "Lanes: {lanes} of 1. In this game: at 1 your maniples stand in lanes, and the elephant in the centre runs down the lane without attacking. At 0 they stand as a chessboard, and the elephant attacks your hastati, with +2 strength in rounds 1 and 2. In the sources: some elephants escaped through the gaps Scipio had left [Z09].", it: "Corridoi: {lanes} su 1. In questo gioco: con 1 i tuoi manipoli stanno in corridoi, e l'elefante al centro corre lungo il corridoio senza attaccare. Con 0 stanno a scacchiera, e l'elefante attacca i tuoi astati, con +2 di forza nei turni 1 e 2. Nelle fonti: alcuni elefanti scapparono attraverso i vuoti lasciati da Scipione [Z09]." }
      }
    },
    {
      id: "noise",
      type: "task",
      title: { de: "Was macht einem Elefanten Angst?", en: "What frightens an elephant?", it: "Che cosa fa paura a un elefante?" },
      intro: { de: "Die Elefanten stehen bereit. Gleich lässt Hannibal sie angreifen. Was sollen deine Soldaten in diesem Moment tun?", en: "The elephants are ready. Hannibal will soon send them in. What should your soldiers do at that moment?", it: "Gli elefanti sono pronti. Tra poco Annibale li manda all'attacco. Che cosa devono fare i tuoi soldati in quel momento?" },
      hints: [
        { text: { de: "Hannibal hat seine Elefanten in Eile zusammengebracht. [Z16]", en: "Hannibal brought his elephants together in a hurry. [Z16]", it: "Annibale ha radunato i suoi elefanti in fretta. [Z16]" }, short: { de: "Elefanten in Eile gesammelt", en: "elephants gathered in a hurry", it: "elefanti radunati in fretta" } },
        { text: { de: "Heute weiß man nicht genau, warum Karthago keine fertig ausgebildeten Kriegselefanten hatte. Ein Forscher meint, manche Tiere waren jung und hatten noch nie eine Schlacht erlebt. [Z22]", en: "Today nobody knows exactly why Carthage had no fully trained war elephants. One researcher thinks some of the animals were young and had never been in a battle. [Z22]", it: "Oggi non si sa con precisione perché Cartagine non avesse elefanti da guerra del tutto addestrati. Uno studioso pensa che alcuni animali fossero giovani e non avessero mai visto una battaglia. [Z22]" }, short: { de: "junge Tiere ohne Schlacht-Erfahrung", en: "young animals never in battle", it: "animali giovani mai stati in battaglia" } },
        { text: { de: "Pferde fliehen, wenn sie Angst haben oder erschrecken. Bei Feuerwerk rennen manche dabei in Zäune hinein. [Z27]", en: "Horses run away when they are afraid or startled. With fireworks some of them run into fences as they flee. [Z27]", it: "I cavalli scappano quando hanno paura o si spaventano. Con i fuochi d'artificio alcuni, scappando, finiscono contro i recinti. [Z27]" }, short: { de: "erschreckte Tiere fliehen", en: "startled animals flee", it: "gli animali spaventati scappano" } },
        { text: { de: "Ein römisches Heer hat Trompeten und Hörner. Damit gibt es in der Schlacht Befehle. [Z12, Z09]", en: "A Roman army has trumpets and horns. It uses them to give orders in battle. [Z12, Z09]", it: "Un esercito romano ha trombe e corni. Li usa per dare ordini in battaglia. [Z12, Z09]" }, short: { de: "Trompeten und Hörner", en: "trumpets and horns", it: "trombe e corni" } }
      ],
      answerFrom: [0, 1, 2, 3],
      explain: { de: "Wähle eine Antwort und prüfe. Du hast {tries} Versuche.", en: "Choose an answer and check. You have {tries} tries.", it: "Scegli una risposta e verifica. Hai {tries} tentativi." },
      variables: [
        { id: "act", label: { de: "Deine Soldaten", en: "Your soldiers", it: "I tuoi soldati" }, options: [
          { id: "A", label: { de: "A: Ganz still stehen", en: "A: Stand completely still", it: "A: Stare completamente fermi e zitti" } },
          { id: "B", label: { de: "B: Alle Trompeten und Hörner blasen und schreien", en: "B: Sound every trumpet and horn and shout", it: "B: Suonare tutte le trombe e i corni e gridare" } },
          { id: "C", label: { de: "C: Die Gassen schließen", en: "C: Close the lanes", it: "C: Chiudere i corridoi" } }
        ] }
      ],
      constants: { tries: 3 },
      judge: "match",
      answer: { act: "B" },
      wrong: { act: { A: "still", C: "close" } },
      maxAttempts: 3,
      feedback: {
        right: { de: "Richtig, im Spiel. In diesem Spiel: Du gibst den Befehl zu blasen. In den Quellen: „Trompeten und Hörner“ erklangen „von allen Seiten“, und einige Elefanten erschraken, drehten um und rannten in Hannibals eigene numidische Reiter. Ob Scipio das so befohlen hatte, steht dort nicht [Z09].", en: "Right, in the game. In this game: you give the order to blow. In the sources: \"trumpets and bugles\" sounded \"from all sides\", and some elephants took fright, turned round and ran into Hannibal's own Numidian horsemen. Whether Scipio ordered it is not said [Z09].", it: "Giusto, nel gioco. In questo gioco: sei tu a dare l'ordine di suonare. Nelle fonti: «trombe e corni» suonarono «da tutte le parti», e alcuni elefanti si spaventarono, si girarono e corsero contro i cavalieri numidi di Annibale stesso. Se Scipione l'avesse ordinato, lì non è scritto [Z09]." },
        still: { de: "Lies Hinweis 3. Was bringt ein Tier dazu, wegzulaufen?", en: "Read hint 3. What makes an animal run away?", it: "Leggi il suggerimento 3. Che cosa fa scappare un animale?" },
        close: { de: "Denk an Aufgabe 1: Wofür waren die Gassen da?", en: "Think of task 1: what were the lanes for?", it: "Pensa al compito 1: a che cosa servivano i corridoi?" },
        gaveUp: { de: "Die Lösung: B. Die Elefanten sind die Schlacht nicht gewohnt (Hinweise 1 und 2); ein Tier, das erschrickt, läuft weg (Hinweis 3); das lauteste plötzliche Geräusch, das das Heer hat, sind seine Trompeten und Hörner (Hinweis 4).", en: "The answer: B. The elephants are not used to battle (hints 1 and 2); an animal that is startled runs away (hint 3); the loudest sudden thing the army has is its trumpets and horns (hint 4).", it: "La soluzione: B. Gli elefanti non sono abituati alla battaglia (suggerimenti 1 e 2); un animale che si spaventa scappa (suggerimento 3); la cosa più forte e improvvisa che l'esercito ha sono le sue trombe e i suoi corni (suggerimento 4)." }
      },
      reward: {
        unlock: "noise", byAttempt: [1, 1, 1], onFail: 0,
        text: {
          de: "Lärm: {noise} von 1. In diesem Spiel: Bei 1 dreht der östliche Elefant um und läuft nach Norden vom Feld, und die numidischen Reiter Hannibals im Osten beginnen mit 3 Lebenspunkten weniger. Bei 0 greift auch dieser Elefant deine Hastati an.",
          en: "Noise: {noise} of 1. In this game: at 1 the eastern elephant turns round and runs north off the field, and Hannibal's Numidian horsemen in the east start with 3 hit points less. At 0 this elephant also attacks your hastati.",
          it: "Rumore: {noise} su 1. In questo gioco: con 1 l'elefante a est si gira e corre verso nord fuori dal campo, e i cavalieri numidi di Annibale a est cominciano con 3 punti vita in meno. Con 0 anche questo elefante attacca i tuoi astati."
        }
      }
    },
    {
      "id": "elephants",
      "type": "story",
      "kind": "science",
      "title": {
        "de": "Kriegselefanten, und warum Tiere vor Lärm fliehen",
        "en": "War elephants, and why animals flee from noise",
        "it": "Elefanti da guerra, e perché gli animali scappano dal rumore"
      },
      "text": [
        {
          "de": "Woher: Karthagos Elefanten waren wahrscheinlich Nordafrikanische Elefanten. Sie waren etwa 2,5 Meter hoch an der Schulter, kleiner als die großen Elefanten der Savanne. Ob sie eine eigene Art waren, ist bis heute nicht geklärt [Z23]. Auch Könige in Ägypten hielten Kriegselefanten; sie bekamen sie aus dem Reich Kusch im heutigen Sudan [Z23].",
          "en": "Where from: Carthage's elephants were probably North African elephants. They stood about 2.5 metres at the shoulder, smaller than the big elephants of the savanna. Whether they were a species of their own is still not settled [Z23]. Kings in Egypt kept war elephants too; they got them from the kingdom of Kush in today's Sudan [Z23].",
          "it": "Da dove: gli elefanti di Cartagine erano probabilmente elefanti nordafricani. Erano alti circa 2,5 metri alla spalla, più piccoli dei grandi elefanti della savana. Se fossero una specie a sé non è ancora chiarito [Z23]. Anche i re d'Egitto avevano elefanti da guerra; li ricevevano dal regno di Kush, nell'attuale Sudan [Z23]."
        },
        {
          "de": "Was danach: Im Frieden von 201 v. Chr. musste Karthago seine Kriegselefanten abgeben [Z24]. Die Nordafrikanischen Elefanten starben in der Römerzeit aus, etwa im 4. Jahrhundert n. Chr. Als Gründe werden die Jagd und die Tierkämpfe in den römischen Arenen genannt [Z23].",
          "en": "What came after: in the peace of 201 BC Carthage had to give up its war elephants [Z24]. The North African elephants died out in Roman times, around the 4th century AD. Hunting and the animal fights in the Roman arenas are given as the reasons [Z23].",
          "it": "Che cosa venne dopo: con la pace del 201 a.C. Cartagine dovette consegnare i suoi elefanti da guerra [Z24]. Gli elefanti nordafricani si estinsero in epoca romana, verso il IV secolo d.C. Come cause si indicano la caccia e i combattimenti di animali nelle arene romane [Z23]."
        }
      ],
      "example": {
        "de": "Heute: Ein Tier, das plötzlich erschrickt, läuft weg, oft ohne zu schauen wohin. In der Silvesternacht fliehen manche Pferde vor dem Knallen des Feuerwerks und rennen dabei in Zäune. Darum raten Tierschützer, Pferde vorher an solche Geräusche zu gewöhnen [Z27].",
        "en": "Today: an animal that is suddenly startled runs away, often without looking where. On New Year's Eve some horses flee from the bangs of fireworks and run into fences. That is why animal welfare groups advise getting horses used to such sounds beforehand [Z27].",
        "it": "Oggi: un animale che si spaventa all'improvviso scappa, spesso senza guardare dove va. La notte di Capodanno alcuni cavalli scappano dai botti dei fuochi d'artificio e finiscono contro i recinti. Per questo le associazioni per la protezione degli animali consigliano di abituare prima i cavalli a questi rumori [Z27]."
      }
    },
    {
      id: "battle",
      type: "battle",
      title: { de: "Die Schlacht bei Zama", en: "The battle of Zama", it: "La battaglia di Zama" },
      intro: {
        de: "Oben (Norden) steht Hannibal, unten (Süden) Scipio. In diesem Spiel: ein paar Figuren statt Zehntausender, zwei Elefanten (E) statt über 80, eine Runde ist ein Abschnitt des Tages, 8 Runden; die Zahlen auf den Figuren sind erfunden. In den Quellen: mehr als 80 Elefanten [Z07]; Polybios nennt keine Uhrzeiten. Hannibals Reihen: vorn die Söldner (S), dahinter Karthager und Afrikaner (A), weit hinten seine Veteranen aus Italien (I) [Z07, Z08]. Seine Reiter (K) stehen auf den Flügeln, die Numider im Osten [Z08]. Deine Reiter (R): Laelius im Westen, Masinissa im Osten [Z06].",
        en: "At the top (north) stands Hannibal, at the bottom (south) Scipio. In this game: a few tokens instead of tens of thousands, two elephants (E) instead of more than 80, a round is a phase of the day, 8 rounds; the numbers on the tokens are invented. In the sources: more than 80 elephants [Z07]; Polybius gives no hours. Hannibal's lines: in front the mercenaries (S), behind them Carthaginians and Africans (A), far back his veterans from Italy (I) [Z07, Z08]. His cavalry (K) stands on the wings, the Numidians in the east [Z08]. Your cavalry (R): Laelius in the west, Masinissa in the east [Z06].",
        it: "In alto (nord) sta Annibale, in basso (sud) Scipione. In questo gioco: poche pedine invece di decine di migliaia, due elefanti (E) invece di più di 80, un turno è una parte della giornata, 8 turni; i numeri sulle pedine sono inventati. Nelle fonti: più di 80 elefanti [Z07]; Polibio non dice le ore. Le file di Annibale: davanti i mercenari (S), dietro Cartaginesi e Africani (A), molto più indietro i suoi veterani dall'Italia (I) [Z07, Z08]. I suoi cavalieri (K) stanno sulle ali, i Numidi a est [Z08]. I tuoi cavalieri (R): Lelio a ovest, Masinissa a est [Z06]."
      },
      goal: {
        de: "Ziel: Schlage alle Fußtruppen Hannibals (S, A, I), bevor die 8. Runde endet. Du verlierst, wenn alle deine Fußtruppen (H, P, T) geschlagen sind oder wenn nach der 8. Runde noch Fußtruppen Hannibals auf dem Feld stehen. In diesem Spiel ist das die Regel. In den Quellen: Die meisten Soldaten Hannibals fielen dort, wo sie standen, als die Reiter von hinten kamen [Z13].",
        en: "Goal: beat all of Hannibal's foot soldiers (S, A, I) before round 8 ends. You lose if all your foot soldiers (H, P, T) are beaten, or if any of Hannibal's foot soldiers are still on the field after round 8. In this game that is the rule. In the sources: most of Hannibal's soldiers fell where they stood when the cavalry came from behind [Z13].",
        it: "Obiettivo: sconfiggi tutti i soldati a piedi di Annibale (S, A, I) prima che finisca il turno 8. Perdi se tutti i tuoi soldati a piedi (H, P, T) sono sconfitti, oppure se dopo il turno 8 sul campo ci sono ancora soldati a piedi di Annibale. In questo gioco questa è la regola. Nelle fonti: la maggior parte dei soldati di Annibale cadde là dove stava, quando i cavalieri arrivarono da dietro [Z13]."
      },
      playerSide: "rome",
      enemySide: "carth",
      minOneStep: true,
      damageSpread: [-1, 1],
      calendar: {
        fromUnlock: "phase", defaultWeek: 1, lastWeek: 8,
        labels: [
          { de: "Elefanten", en: "Elephants", it: "Elefanti" }, { de: "Erste Reihen", en: "First lines", it: "Prime file" }, { de: "Erste Reihen", en: "First lines", it: "Prime file" },
          { de: "Rutschiger Boden", en: "Slippery ground", it: "Terreno scivoloso" }, { de: "Dritte Reihe", en: "Third line", it: "Terza fila" },
          { de: "Letzter Kampf", en: "Last fight", it: "Ultimo scontro" }, { de: "Letzter Kampf", en: "Last fight", it: "Ultimo scontro" },
          { de: "Letzter Kampf", en: "Last fight", it: "Ultimo scontro" }
        ],
        weather: [
          { from: 1, to: 3, short: { de: "fest", en: "firm", it: "solido" }, name: { de: "Der Boden in der Mitte ist fest.", en: "The ground in the middle is firm.", it: "Il terreno in mezzo è solido." } },
          { from: 4, to: 8, short: { de: "rutschig", en: "slippery", it: "scivoloso" }, name: { de: "Zwischen den Reihen liegen Tote, der Boden ist rutschig [Z12]. In diesem Spiel: Die Mitte kostet 2 Bewegungspunkte.", en: "The dead lie between the lines, the ground is slippery [Z12]. In this game: the middle costs 2 movement points.", it: "Tra le file ci sono i morti, il terreno è scivoloso [Z12]. In questo gioco: il centro costa 2 punti movimento." }, terrain: { mid: { cost: 2 } } }
        ]
      },
      map: {
        w: 9, h: 8,
        defaultTerrain: "plain",
        terrainKinds: {
          plain: { tile: "assets/tiles/t_meadow.svg", tint: "rgba(217,190,120,0.5)", cost: 1, color: "#e8dcb8", name: { de: "Ebene", en: "Plain", it: "Pianura" } },
          band: { tile: "assets/tiles/t_meadow.svg", tint: "rgba(190,150,90,0.55)", cost: 1, color: "#d9c79a", name: { de: "Ebene; hier steht Hannibals dritte Reihe, 5 Felder breit (in diesem Spiel)", en: "Plain; Hannibal's third line stands here, 5 squares wide (in this game)", it: "Pianura; qui sta la terza fila di Annibale, larga 5 caselle (in questo gioco)" } },
          mid: { tile: "assets/tiles/t_meadow.svg", tint: "rgba(200,170,110,0.55)", cost: 1, color: "#d8c8a0", name: { de: "Mitte zwischen den Reihen", en: "Middle between the lines", it: "Centro tra le file" } }
        },
        legend: { ".": "plain", "v": "band", "m": "mid" },
        rows: [
          "..vvvvv..",
          ".........",
          ".........",
          "mmmmmmmmm",
          "mmmmmmmmm",
          ".........",
          ".........",
          "........."
        ]
      },
      setup: [
        { kind: "r_hast", side: "rome", group: "hast", cells: [[3, 5], [5, 5]] },
        { kind: "r_princ", side: "rome", group: "reserve", cells: [[3, 6], [5, 6]], when: { var: "lanes", eq: 1 } },
        { kind: "r_princ", side: "rome", group: "reserve", cells: [[4, 6], [2, 6]], when: { var: "lanes", eq: 0 } },
        { kind: "r_tri", side: "rome", group: "reserve", cells: [[3, 7]], when: { var: "lanes", eq: 1 } },
        { kind: "r_tri", side: "rome", group: "reserve", cells: [[4, 7]], when: { var: "lanes", eq: 0 } },
        { kind: "r_vel", side: "rome", group: "vel", cells: [[3, 4]], when: { var: "lanes", eq: 0 } },
        { kind: "r_vel", side: "rome", group: "vel", cells: [[5, 7]], when: { var: "lanes", eq: 1 } },
        { kind: "r_cav", side: "rome", group: "cav", cells: [[0, 5], [8, 5]] },
        { kind: "c_vet", side: "carth", group: "vet", cells: [[3, 0], [5, 0]] },
        { kind: "c_afr", side: "carth", group: "afr", cells: [[4, 1]] },
        { kind: "c_merc", side: "carth", group: "merc", cells: [[4, 2]] },
        { kind: "c_cav", side: "carth", cells: [[0, 2]] },
        { kind: "c_cav", side: "carth", cells: [[8, 2]], hpLoss: { unlock: "noise", over: 0, per: 3 } },
        { kind: "c_ele", side: "carth", group: "eleLane", cells: [[4, 7]], enterTurn: 1, when: { var: "lanes", eq: 1 },
          say: { de: "Die Veliten laufen durch die Gasse nach hinten. Ein Elefant rennt hindurch, ohne die Manipel zu treffen [Z06, Z09].", en: "The velites run back through the lane. An elephant runs through it without hitting the maniples [Z06, Z09].", it: "I veliti corrono indietro lungo il corridoio. Un elefante lo attraversa di corsa senza colpire i manipoli [Z06, Z09]." } },
        { kind: "c_ele", side: "carth", group: "eleCharge", cells: [[4, 3]], when: { var: "lanes", eq: 0 } },
        { kind: "c_ele", side: "carth", group: "eleBack", cells: [[6, 3]], enterTurn: 1, when: { var: "noise", eq: 1 },
          say: { de: "Trompeten und Hörner erklingen. Ein Elefant dreht um und rennt in die eigenen numidischen Reiter [Z09].", en: "Trumpets and horns sound. An elephant turns round and runs into its own side's Numidian horsemen [Z09].", it: "Suonano trombe e corni. Un elefante si gira e corre contro i cavalieri numidi della sua stessa parte [Z09]." } },
        { kind: "c_ele", side: "carth", group: "eleCharge", cells: [[6, 3]], when: { var: "noise", eq: 0 } }
      ],
      orders: {
        eleLane: [{ do: "hold", attack: false }],
        eleCharge: [{ do: "advance", to: "group:hast" }, { fromTurn: 3, do: "hold", attack: false }],
        eleBack: [{ do: "advance", to: [[8, 0]], attack: false }, { fromTurn: 2, do: "hold", attack: false }],
        merc: [{ do: "advance", to: "group:hast,reserve,vel",
          say: { de: "Die numidischen Reiter beider Seiten plänkeln. Hannibal befiehlt den Elefantenführern anzugreifen [Z09].", en: "The Numidian horsemen of both sides skirmish. Hannibal orders the elephant drivers to charge [Z09].", it: "I cavalieri numidi delle due parti si scontrano in piccole scaramucce. Annibale ordina ai conducenti degli elefanti di caricare [Z09]." } }],
        afr: [{ do: "hold" }, { fromTurn: 3, do: "advance", to: "group:hast,reserve,vel",
          say: { de: "Deine Reiter: In den Quellen jagten Laelius und Masinissa die Reiter Karthagos vom Feld und kamen dann zurück [Z10, Z13]. In diesem Spiel entscheidest du, wann sie umkehren.", en: "Your cavalry: in the sources Laelius and Masinissa chased Carthage's horsemen off the field and then came back [Z10, Z13]. In this game you decide when they turn round.", it: "I tuoi cavalieri: nelle fonti Lelio e Masinissa cacciarono i cavalieri di Cartagine dal campo e poi tornarono [Z10, Z13]. In questo gioco decidi tu quando tornano indietro." } }],
        vet: [
          { do: "hold" },
          { fromTurn: 2, do: "hold", say: { de: "Die Fußtruppen gehen langsam aufeinander zu. Hannibals Italiener bleiben stehen [Z11].", en: "The foot soldiers move slowly towards each other. Hannibal's Italians stay where they are [Z11].", it: "I soldati a piedi avanzano lentamente gli uni verso gli altri. Gli Italici di Annibale restano dove sono [Z11]." } },
          { fromTurn: 4, do: "advance", to: "group:hast,reserve,vel", say: { de: "Der Boden in der Mitte ist rutschig geworden [Z12].", en: "The ground in the middle has become slippery [Z12].", it: "Il terreno al centro è diventato scivoloso [Z12]." } },
          { fromTurn: 5, do: "advance", to: "group:hast,reserve,vel", say: { de: "Hannibals dritte Reihe greift an [Z08].", en: "Hannibal's third line attacks [Z08].", it: "La terza fila di Annibale attacca [Z08]." } }
        ]
      },
      turnMods: [
        { toTurn: 2, kind: "c_ele", stat: "bonusVs.infantry", add: 2, when: { var: "lanes", eq: 0 } },
        { fromTurn: 5, kind: "r_princ", stat: "str", add: 1, when: { var: "wings", eq: 1 } },
        { fromTurn: 5, kind: "r_tri", stat: "str", add: 1, when: { var: "wings", eq: 1 } },
        { fromTurn: 5, kind: "c_vet", stat: "bonusVs.infantry", add: 2, when: { var: "wings", eq: 0 } }
      ],
      end: {
        win: [{ type: "eliminate", side: "enemy", kinds: ["c_merc", "c_afr", "c_vet"] }],
        lose: [{ type: "eliminate", side: "player", kinds: ["r_hast", "r_princ", "r_tri"] }],
        maxTurns: 8,
        turnLimitResult: "lose"
      }
    },
    {
      id: "wings",
      type: "task",
      trigger: { onTurn: 4, battle: "battle" },
      title: { de: "Die dritte Reihe wartet", en: "The third line is waiting", it: "La terza fila aspetta" },
      intro: { de: "Die ersten Reihen haben gekämpft. Hannibals Söldner und Karthager weichen. Dahinter steht noch eine Reihe, die bis jetzt nicht gekämpft hat.", en: "The first lines have fought. Hannibal's mercenaries and Carthaginians are giving way. Behind them is one more line that has not fought yet.", it: "Le prime file hanno combattuto. I mercenari e i Cartaginesi di Annibale stanno cedendo. Dietro di loro c'è ancora una fila che finora non ha combattuto." },
      hints: [
        { text: { de: "Zwischen den Reihen liegen Tote. Der Boden ist rutschig vom Blut, man kommt nur langsam hinüber. [Z12]", en: "Between the lines lie the dead. The ground is slippery with blood; crossing it is slow. [Z12]", it: "Tra le file ci sono i morti. Il terreno è scivoloso di sangue; attraversarlo è lento. [Z12]" }, short: { de: "Boden langsam zu überqueren", en: "ground slow to cross", it: "terreno lento da attraversare" } },
        { text: { de: "Hannibal hat seine erfahrensten und standhaftesten Soldaten weit hinten aufgestellt, mehr als ein Stadion (ein griechisches Längenmaß) hinter den anderen. Sie sind noch frisch. [Z08, Z16]", en: "Hannibal placed his most experienced and steadiest soldiers far back, more than a stade (a Greek measure of length) behind the others. They are still fresh. [Z08, Z16]", it: "Annibale ha messo i suoi soldati più esperti e più saldi molto indietro, a più di uno stadio (una misura di lunghezza greca) dietro gli altri. Sono ancora freschi. [Z08, Z16]" }, short: { de: "frische dritte Reihe", en: "fresh third line", it: "terza fila fresca" } },
        { text: { de: "In diesem Spiel: Auf der Karte ist Hannibals dritte Reihe 5 Felder breit (der dunklere Streifen oben). Deine Hastati vorn sind 2 Felder breit.", en: "In this game: on the map Hannibal's third line is 5 squares wide (the darker strip at the top). Your hastati in front are 2 squares wide.", it: "In questo gioco: sulla mappa la terza fila di Annibale è larga 5 caselle (la striscia più scura in alto). I tuoi astati davanti sono larghi 2 caselle." }, short: { de: "5 Felder gegen 2", en: "5 squares against 2", it: "5 caselle contro 2" } },
        { text: { de: "Mit dem Horn kann Scipio Einheiten zurückrufen und neu aufstellen, auch mitten in der Schlacht. [Z12]", en: "With the horn Scipio can call units back and draw them up again, even in the middle of the battle. [Z12]", it: "Con il corno Scipione può richiamare i reparti e schierarli di nuovo, anche nel mezzo della battaglia. [Z12]" }, short: { de: "Hornsignal zum Umstellen", en: "horn signal to re-form", it: "segnale di corno per ri-schierarsi" } }
      ],
      answerFrom: [0, 1, 2, 3],
      explain: { de: "Wo sollen Principes und Triarier hin? Klick auf der Karte oder auf einen Knopf. Du hast {tries} Versuche; die Schlacht wartet so lange.", en: "Where should the principes and triarii go? Click on the map or on a button. You have {tries} tries; the battle waits until then.", it: "Dove devono andare i principi e i triari? Clicca sulla mappa o su un pulsante. Hai {tries} tentativi; la battaglia aspetta fino ad allora." },
      pickMap: "battle",
      variables: [
        { id: "where", label: { de: "Principes und Triarier", en: "Principes and triarii", it: "Principi e triari" }, options: [
          { id: "P1", cells: [[4, 5], [3, 6], [5, 6]], label: { de: "P1: Hinter die Mitte", en: "P1: Behind the centre", it: "P1: Dietro il centro" } },
          { id: "P2", cells: [[2, 4], [6, 4], [1, 4], [7, 4]], label: { de: "P2: Auf beide Flügel", en: "P2: On both wings", it: "P2: Su tutte e due le ali" } },
          { id: "P3", cells: [[6, 3], [7, 3], [8, 3]], label: { de: "P3: Alle auf einen Flügel", en: "P3: All on one wing", it: "P3: Tutti su un'ala" } }
        ] }
      ],
      constants: { tries: 2 },
      judge: "match",
      answer: { where: "P2" },
      wrong: { where: { P1: "centre", P3: "oneWing" } },
      maxAttempts: 2,
      feedback: {
        right: { de: "Richtig. So stellte Scipio um: die Hastati in die Mitte, die Principes und Triarier auf beide Flügel [Z12].", en: "Right. That is how Scipio re-formed: the hastati in the centre, the principes and triarii on both wings [Z12].", it: "Giusto. Scipione si ri-schierò così: gli astati al centro, i principi e i triari su tutte e due le ali [Z12]." },
        centre: { de: "Schau auf die Karte (Hinweis 3): Wie weit reicht Hannibals Reihe links und rechts über deine hinaus?", en: "Look at the map (hint 3): how far does Hannibal's line reach beyond yours on the left and on the right?", it: "Guarda la mappa (suggerimento 3): quanto va oltre la tua la fila di Annibale, a sinistra e a destra?" },
        oneWing: { de: "Zähle die Enden deiner Reihe, an denen niemand neben dir steht (Hinweis 3).", en: "Count the ends of your line where nobody stands beside you (hint 3).", it: "Conta le estremità della tua fila dove nessuno ti sta accanto (suggerimento 3)." },
        gaveUp: { de: "Die Lösung: P2. Die frische Reihe ist breiter als deine Front (Hinweise 2 und 3); eine kürzere Reihe lässt ihre Enden an den Seiten offen. Weil man über den Boden nur langsam kommt (Hinweis 1) und das Horn Einheiten umstellen kann (Hinweis 4), bleibt Zeit, die Reihe zu verlängern [Z12].", en: "The answer: P2. The fresh line is wider than your front (hints 2 and 3); a shorter line leaves its ends open at the sides. Because the ground is slow to cross (hint 1) and the horn can move units (hint 4), there is time to lengthen the line [Z12].", it: "La soluzione: P2. La fila fresca è più larga del tuo fronte (suggerimenti 2 e 3); una fila più corta lascia aperte le sue estremità ai lati. Siccome il terreno si attraversa lentamente (suggerimento 1) e il corno può spostare i reparti (suggerimento 4), c'è tempo per allungare la fila [Z12]." }
      },
      reward: {
        unlock: "wings", byAttempt: [1, 1], onFail: 0, onSkip: 0,
        text: { de: "Flügel: {wings} von 1. In diesem Spiel: Bei 1 ziehen Principes und Triarier auf die freien Felder der Flügel und kämpfen ab Runde 5 mit +1 Stärke. Bei 0 ziehen sie auf die freien Felder der Stelle, die du zuletzt gewählt hast, und Hannibals Veteranen bekommen ab Runde 5 +2 gegen Fußtruppen, weil sie um deine Enden herumreichen. In den Quellen: Scipio schickte Principes und Triarier über die Toten auf beide Flügel [Z12].", en: "Wings: {wings} of 1. In this game: at 1 the principes and triarii move to the free squares on the wings and fight with +1 strength from round 5. At 0 they move to the free squares of the place you chose last, and Hannibal's veterans get +2 against foot soldiers from round 5, because they reach round your ends. In the sources: Scipio sent the principes and triarii over the dead to both wings [Z12].", it: "Ali: {wings} su 1. In questo gioco: con 1 i principi e i triari vanno sulle caselle libere delle ali e dal turno 5 combattono con +1 di forza. Con 0 vanno sulle caselle libere del posto che hai scelto per ultimo, e dal turno 5 i veterani di Annibale hanno +2 contro i soldati a piedi, perché arrivano intorno alle tue estremità. Nelle fonti: Scipione mandò i principi e i triari sopra i morti su tutte e due le ali [Z12]." }
      },
      regroup: { group: "reserve", fromVar: "where",
        say: { de: "Hornsignal: Principes und Triarier ziehen an die Stelle, die du gewählt hast.", en: "Horn signal: the principes and triarii move to the place you chose.", it: "Segnale di corno: i principi e i triari vanno nel posto che hai scelto." } }
    },
    {
      id: "debrief",
      type: "debrief",
      title: { de: "Was ist passiert?", en: "What happened?", it: "Che cosa è successo?" },
      lines: [
        { when: { var: "battle_outcome", eq: "win" }, text: { de: "Hannibals Heer ist geschlagen, in Runde {battle_turns}.", en: "Hannibal's army is beaten, in round {battle_turns}.", it: "L'esercito di Annibale è sconfitto, nel turno {battle_turns}." } },
        { when: { all: [{ var: "battle_outcome", eq: "lose" }, { var: "battle_reason", eq: "eliminate" }] }, text: { de: "Deine Fußtruppen sind geschlagen.", en: "Your foot soldiers are beaten.", it: "I tuoi soldati a piedi sono sconfitti." } },
        { when: { all: [{ var: "battle_outcome", eq: "lose" }, { var: "battle_reason", eq: "turns" }] }, text: { de: "Nach der 8. Runde standen noch Fußtruppen Hannibals auf dem Feld. In diesem Spiel zählt das als verloren.", en: "After round 8 some of Hannibal's foot soldiers were still on the field. In this game that counts as a loss.", it: "Dopo il turno 8 sul campo c'erano ancora soldati a piedi di Annibale. In questo gioco questo conta come sconfitta." } },
        { when: { var: "lanes_success", eq: true }, text: { de: "Du hast herausgefunden (Gassen): {hints_lanes}.", en: "You worked out (lanes): {hints_lanes}.", it: "Hai scoperto (corridoi): {hints_lanes}." } },
        { when: { var: "noise_success", eq: true }, text: { de: "Du hast herausgefunden (Lärm): {hints_noise}.", en: "You worked out (noise): {hints_noise}.", it: "Hai scoperto (rumore): {hints_noise}." } },
        { when: { var: "wings_success", eq: true }, text: { de: "Du hast herausgefunden (Flügel): {hints_wings}.", en: "You worked out (wings): {hints_wings}.", it: "Hai scoperto (ali): {hints_wings}." } },
        { text: { de: "Was in den Quellen steht:", en: "What the sources say:", it: "Che cosa dicono le fonti:" } },
        { text: { de: "Die Gassen in der römischen Aufstellung ließen viele Elefanten durch. Andere erschraken vor Trompeten und Hörnern und rannten in Hannibals eigene Reiter oder zur Seite vom Feld [Z06, Z09].", en: "The lanes in the Roman order let many elephants through. Others were frightened by trumpets and horns and ran into Hannibal's own horsemen or off the field to the side [Z06, Z09].", it: "I corridoi nello schieramento romano lasciarono passare molti elefanti. Altri si spaventarono per le trombe e i corni e corsero contro i cavalieri di Annibale stesso o di lato fuori dal campo [Z06, Z09]." } },
        { text: { de: "Laelius und Masinissa schlugen die Reiter Karthagos in die Flucht [Z10].", en: "Laelius and Masinissa put Carthage's horsemen to flight [Z10].", it: "Lelio e Masinissa misero in fuga i cavalieri di Cartagine [Z10]." } },
        { text: { de: "Scipio stellte Principes und Triarier auf die Flügel. Der Kampf gegen Hannibals dritte Reihe dauerte lange, keine Seite kam voran [Z12, Z37].", en: "Scipio moved principes and triarii to the wings. The fight against Hannibal's third line went on for a long time, with neither side gaining [Z12, Z37].", it: "Scipione mise principi e triari sulle ali. Lo scontro con la terza fila di Annibale durò a lungo, e nessuna delle due parti riusciva ad avanzare [Z12, Z37]." } },
        { text: { de: "Dann kamen Masinissa und Laelius von der Verfolgung zurück und griffen Hannibals Heer von hinten an. Die meisten seiner Soldaten fielen dort, wo sie standen [Z13].", en: "Then Masinissa and Laelius came back from the pursuit and attacked Hannibal's army from behind. Most of his soldiers fell where they stood [Z13].", it: "Poi Masinissa e Lelio tornarono dall'inseguimento e attaccarono l'esercito di Annibale alle spalle. La maggior parte dei suoi soldati cadde là dove stava [Z13]." } },
        { text: { de: "Nach Polybios und Livius fielen auf römischer Seite mehr als 1.500 Mann. Auf karthagischer Seite fielen etwa 20.000, fast ebenso viele wurden gefangen. Die Zahl der Verwundeten ist nicht überliefert [Z14].", en: "According to Polybius and Livy more than 1,500 men fell on the Roman side. On the Carthaginian side about 20,000 fell, and almost as many were taken prisoner. The number of wounded is not recorded [Z14].", it: "Secondo Polibio e Livio dalla parte romana caddero più di 1.500 uomini. Dalla parte cartaginese ne caddero circa 20.000, e quasi altrettanti furono fatti prigionieri. Il numero dei feriti non è stato tramandato [Z14]." } },
        { text: { de: "Wie groß die Heere waren, ist unsicher: Scipio etwa 23.000 bis 30.000, Hannibal etwa 40.000 bis 50.000, je nach Quelle [Z17]. 11 Elefanten wurden gefangen [Z30].", en: "How large the armies were is uncertain: Scipio about 23,000 to 30,000, Hannibal about 40,000 to 50,000, depending on the source [Z17]. 11 elephants were captured [Z30].", it: "Quanto fossero grandi gli eserciti non è sicuro: Scipione circa da 23.000 a 30.000, Annibale circa da 40.000 a 50.000, a seconda della fonte [Z17]. Furono catturati 11 elefanti [Z30]." } },
        { text: { de: "Hannibal entkam mit wenigen Reitern nach Hadrumetum [Z15].", en: "Hannibal escaped with a few horsemen to Hadrumetum [Z15].", it: "Annibale fuggì con pochi cavalieri ad Adrumeto [Z15]." } },
        { text: { de: "Wo genau die Schlacht war, weiß man nicht sicher; wahrscheinlich in der Nähe des heutigen Siliana in Tunesien [Z18].", en: "Exactly where the battle was is not known for certain; probably near today's Siliana in Tunisia [Z18].", it: "Dove fu esattamente la battaglia non si sa con certezza; probabilmente vicino all'attuale Siliana, in Tunisia [Z18]." } },
        { text: { de: "Vereinfacht im Spiel: wenige Figuren statt Zehntausender; zwei Elefanten statt über 80; die Elefanten laufen geradeaus; eine Runde ist ein Abschnitt des Tages.", en: "Simplified in the game: a few tokens instead of tens of thousands; two elephants instead of more than 80; elephants run straight; a turn is a phase of the day.", it: "Semplificato nel gioco: poche pedine invece di decine di migliaia; due elefanti invece di più di 80; gli elefanti corrono dritti; un turno è una parte della giornata." } },
        { text: { de: "Danach:", en: "After that:", it: "Dopo:" } },
        { text: { de: "Im Frühjahr 201 v. Chr. schlossen Rom und Karthago Frieden. Karthago verlor alle Gebiete außerhalb Afrikas, musste in 50 Jahren 10.000 Talente Silber zahlen, 100 Geiseln stellen, seine Kriegselefanten abgeben und durfte nur 10 Kriegsschiffe behalten. Krieg führen durfte es nur noch mit Roms Erlaubnis [Z24].", en: "In spring 201 BC Rome and Carthage made peace. Carthage lost all its lands outside Africa, had to pay 10,000 talents of silver over 50 years, hand over 100 hostages, give up its war elephants and keep only 10 warships. It could make war only with Rome's permission [Z24].", it: "Nella primavera del 201 a.C. Roma e Cartagine fecero la pace. Cartagine perse tutte le sue terre fuori dall'Africa, dovette pagare 10.000 talenti d'argento in 50 anni, consegnare 100 ostaggi, cedere i suoi elefanti da guerra e poté tenere solo 10 navi da guerra. Poteva fare guerra solo con il permesso di Roma [Z24]." } },
        { text: { de: "Scipio bekam den Beinamen „Africanus“ [Z25].", en: "Scipio was given the name \"Africanus\" [Z25].", it: "Scipione ricevette il soprannome di «Africano» [Z25]." } },
        { text: { de: "146 v. Chr., nach einem dritten Krieg, zerstörte Rom Karthago. Etwa 50.000 Überlebende wurden als Sklaven verkauft. Das Gebiet wurde die römische Provinz Africa [Z26].", en: "In 146 BC, after a third war, Rome destroyed Carthage. About 50,000 survivors were sold as slaves. The land became the Roman province of Africa [Z26].", it: "Nel 146 a.C., dopo una terza guerra, Roma distrusse Cartagine. Circa 50.000 sopravvissuti furono venduti come schiavi. Il territorio diventò la provincia romana d'Africa [Z26]." } }
      ]
    }
  ],

  parent: {
    title: { de: "Für Eltern: Zama, 202 v. Chr.", en: "For parents: Zama, 202 BC", it: "Per i genitori: Zama, 202 a.C." },
    checked: { de: "Die Fakten dieser Episode wurden am 28.11.2026 von einem KI-Agenten gegen die aufgeführten Quellen geprüft, nicht von einem Historiker oder Lehrer.", en: "The facts in this episode were checked on 28.11.2026 by an AI agent against the listed sources, not by a historian or teacher.", it: "I fatti di questo episodio sono stati controllati il 28.11.2026 da un agente IA rispetto alle fonti elencate, non da uno storico o da un insegnante." },
    note: {
      de: "Quellen: P15 = Polybios, Historien, Buch 15 (Übers. Paton, LacusCurtius); L30 = Livius, Buch 30 (Übers. Roberts 1905, Wikisource); W-Zam = Wikipedia (en) „Battle of Zama“; E-Zam = EBSCO Research Starter „Battle of Zama“ (Buller 2022); W-NAE = Wikipedia (en) „North African elephant“; RSPCA = RSPCA, Feuerwerk und Tiere. Livius folgt weitgehend Polybios; die beiden sind nicht unabhängig.",
      en: "Sources: P15 = Polybius, Histories, book 15 (tr. Paton, LacusCurtius); L30 = Livy, book 30 (tr. Roberts 1905, Wikisource); W-Zam = Wikipedia (en) \"Battle of Zama\"; E-Zam = EBSCO Research Starter \"Battle of Zama\" (Buller 2022); W-NAE = Wikipedia (en) \"North African elephant\"; RSPCA = RSPCA, fireworks and animals. Livy largely follows Polybius; the two are not independent.",
      it: "Fonti: P15 = Polibio, Storie, libro 15 (trad. Paton, LacusCurtius); L30 = Livio, libro 30 (trad. Roberts 1905, Wikisource); W-Zam = Wikipedia (en) «Battle of Zama»; E-Zam = EBSCO Research Starter «Battle of Zama» (Buller 2022); W-NAE = Wikipedia (en) «North African elephant»; RSPCA = RSPCA, fuochi d'artificio e animali. Livio segue in gran parte Polibio; i due non sono indipendenti."
    },
    factHead: [
      { de: "ID", en: "ID", it: "ID" },
      { de: "Fakt", en: "Fact", it: "Fatto" },
      { de: "Quelle (gelesen am 28.11.2026)", en: "Source (read on 28.11.2026)", it: "Fonte (letta il 28.11.2026)" },
      { de: "Abweichung / Spanne", en: "Disagreement / range", it: "Differenze / intervallo" }
    ],
    facts: [
      [{ de: "Z01", en: "Z01", it: "Z01" }, { de: "Zama: fünf Tagesmärsche westlich von Karthago", en: "Zama: five days' journey west of Carthage", it: "Zama: cinque giorni di marcia a ovest di Cartagine" }, { de: "P15 15.5.3", en: "P15 15.5.3", it: "P15 15.5.3" }, { de: "E-Zam: etwa 97 km südwestlich", en: "E-Zam: about 97 km south-west", it: "E-Zam: circa 97 km a sud-ovest" }],
      [{ de: "Z02", en: "Z02", it: "Z02" }, { de: "Masinissa kam mit 6.000 Fußsoldaten und 4.000 Reitern", en: "Masinissa came with 6,000 foot and 4,000 horse", it: "Masinissa arrivò con 6.000 fanti e 4.000 cavalieri" }, { de: "P15 15.5.12-13", en: "P15 15.5.12-13", it: "P15 15.5.12-13" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z03", en: "Z03", it: "Z03" }, { de: "Hannibal hatte wenig Reiterei; Tychaios kam mit 2.000 Reitern (nur für die Spielzahlen)", en: "Hannibal was poorly off for cavalry; Tychaeus came with 2,000 horse (game numbers only)", it: "Annibale aveva poca cavalleria; Tichea arrivò con 2.000 cavalieri (solo per i numeri del gioco)" }, { de: "P15", en: "P15", it: "P15" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z05", en: "Z05", it: "Z05" }, { de: "Die Feldherren trafen sich, zuletzt allein mit einem Dolmetscher", en: "The commanders met, at last alone with an interpreter", it: "I comandanti si incontrarono, alla fine da soli con un interprete" }, { de: "P15 15.6.3; L30 30.30", en: "P15 15.6.3; L30 30.30", it: "P15 15.6.3; L30 30.30" }, { de: "Inhalt der Reden: siehe oben", en: "Content of the speeches: see above", it: "Contenuto dei discorsi: vedi sopra" }],
      [{ de: "Z06", en: "Z06", it: "Z06" }, { de: "Principes nicht hinter den Lücken, sondern direkt hinter den Hastati, wegen der vielen Elefanten; Veliten in den Gassen; Laelius links, Masinissa rechts", en: "Principes not behind the intervals but directly behind the hastati, because of the many elephants; velites in the lanes; Laelius left, Masinissa right", it: "Principi non dietro i vuoti ma proprio dietro gli astati, per i molti elefanti; veliti nei corridoi; Lelio a sinistra, Masinissa a destra" }, { de: "P15 15.9.6-10; L30 30.33", en: "P15 15.9.6-10; L30 30.33", it: "P15 15.9.6-10; L30 30.33" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z07", en: "Z07", it: "Z07" }, { de: "Mehr als 80 Elefanten vorn; dahinter etwa 12.000 Söldner", en: "Over 80 elephants in front; about 12,000 mercenaries behind", it: "Più di 80 elefanti davanti; dietro circa 12.000 mercenari" }, { de: "P15 15.11.1; W-Zam, E-Zam: 80", en: "P15 15.11.1; W-Zam, E-Zam: 80", it: "P15 15.11.1; W-Zam, E-Zam: 80" }, { de: "Livius' Zahl auf der Seite abgeschnitten", en: "Livy's number cut off on the page", it: "Il numero di Livio è tagliato sulla pagina" }],
      [{ de: "Z08", en: "Z08", it: "Z08" }, { de: "Libyer und Karthager hinter den Söldnern; die Italiener mehr als ein Stadion dahinter; Numider links, karthagische Reiter rechts", en: "Libyans and Carthaginians behind the mercenaries; the Italians more than a stade behind; Numidians on the left, Carthaginian horse on the right", it: "Libici e Cartaginesi dietro i mercenari; gli Italici a più di uno stadio dietro; Numidi a sinistra, cavalieri cartaginesi a destra" }, { de: "P15 15.11.2-3", en: "P15 15.11.2-3", it: "P15 15.11.2-3" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z09", en: "Z09", it: "Z09" }, { de: "Trompeten und Hörner von allen Seiten; einige Elefanten drehten um in die Numider, andere liefen durch die Lücken oder zur Seite vom Feld", en: "Trumpets and bugles from all sides; some elephants turned back on the Numidians, others went through the gaps or off the field to the side", it: "Trombe e corni da tutte le parti; alcuni elefanti si girarono contro i Numidi, altri passarono per i vuoti o uscirono di lato dal campo" }, { de: "P15 15.12.1-4; L30 30.33; E-Zam", en: "P15 15.12.1-4; L30 30.33; E-Zam", it: "P15 15.12.1-4; L30 30.33; E-Zam" }, { de: "Keine Quelle sagt, die Trompeten seien befohlen worden, um die Elefanten zu erschrecken", en: "No source says the trumpets were ordered to scare the elephants", it: "Nessuna fonte dice che le trombe furono ordinate per spaventare gli elefanti" }],
      [{ de: "Z10", en: "Z10", it: "Z10" }, { de: "Laelius und Masinissa schlugen die karthagische Reiterei in die Flucht", en: "Laelius and Masinissa put the Carthaginian cavalry to flight", it: "Lelio e Masinissa misero in fuga la cavalleria cartaginese" }, { de: "P15 15.12.2, 15.12.5-6; E-Zam", en: "P15 15.12.2, 15.12.5-6; E-Zam", it: "P15 15.12.2, 15.12.5-6; E-Zam" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z11", en: "Z11", it: "Z11" }, { de: "Die Linien rückten langsam vor; die Italiener blieben stehen; die Söldner waren zuerst überlegen", en: "The lines advanced slowly; the Italians held their position; the mercenaries at first prevailed", it: "Le linee avanzarono lentamente; gli Italici restarono fermi; all'inizio i mercenari ebbero la meglio" }, { de: "P15 15.12.7-8, 15.13.1", en: "P15 15.12.7-8, 15.13.1", it: "P15 15.12.7-8, 15.13.1" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z12", en: "Z12", it: "Z12" }, { de: "Rutschiger, blutiger Boden; Hastati per Signal zurückgerufen und in die Mitte gestellt, Principes und Triarier auf beide Flügel", en: "Slippery, bloodstained ground; hastati recalled by bugle and placed in the centre, principes and triarii to both wings", it: "Terreno scivoloso e insanguinato; astati richiamati con il segnale e messi al centro, principi e triari su tutte e due le ali" }, { de: "P15 15.14.2-3; L30 30.34", en: "P15 15.14.2-3; L30 30.34", it: "P15 15.14.2-3; L30 30.34" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z13", en: "Z13", it: "Z13" }, { de: "Masinissa und Laelius kamen von der Verfolgung zurück, griffen von hinten an; die meisten fielen, wo sie standen", en: "Masinissa and Laelius came back from the pursuit and attacked the rear; most fell where they stood", it: "Masinissa e Lelio tornarono dall'inseguimento e attaccarono alle spalle; la maggior parte cadde dove stava" }, { de: "P15 15.14.7-8; L30 30.35; E-Zam", en: "P15 15.14.7-8; L30 30.35; E-Zam", it: "P15 15.14.7-8; L30 30.35; E-Zam" }, { de: "Polybios: „providentially“ (glücklich zur rechten Zeit), kein Plan", en: "Polybius: \"providentially\", not a plan", it: "Polibio: «providenzialmente», non un piano" }],
      [{ de: "Z14", en: "Z14", it: "Z14" }, { de: "Rom: mehr als 1.500 Gefallene; Karthago: etwa 20.000 Gefallene, fast ebenso viele Gefangene; Verwundete nicht überliefert", en: "Rome: more than 1,500 dead; Carthage: about 20,000 dead, almost as many prisoners; wounded not recorded", it: "Roma: più di 1.500 caduti; Cartagine: circa 20.000 caduti, quasi altrettanti prigionieri; feriti non tramandati" }, { de: "P15 15.14.9; L30 30.35; W-Zam; E-Zam", en: "P15 15.14.9; L30 30.35; W-Zam; E-Zam", it: "P15 15.14.9; L30 30.35; W-Zam; E-Zam" }, { de: "Polybios „mehr als 1.500“, Livius „1500“", en: "Polybius \"more than 1,500\", Livy \"1500\"", it: "Polibio «più di 1.500», Livio «1500»" }],
      [{ de: "Z15", en: "Z15", it: "Z15" }, { de: "Hannibal floh mit wenigen Reitern nach Hadrumetum", en: "Hannibal fled with a few horsemen to Hadrumetum", it: "Annibale fuggì con pochi cavalieri ad Adrumeto" }, { de: "P15 15.15.3; L30 30.35", en: "P15 15.15.3; L30 30.35", it: "P15 15.15.3; L30 30.35" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z16", en: "Z16", it: "Z16" }, { de: "Elefanten in Eile gesammelt und vorn aufgestellt, um die Reihen zu verwirren und aufzubrechen; die tüchtigsten Truppen mit Abstand dahinter", en: "Elephants hastily collected and placed in front to confuse and break the ranks; the most efficient troops placed behind at a distance", it: "Elefanti raccolti in fretta e messi davanti per confondere e spezzare le file; le truppe migliori dietro, a distanza" }, { de: "P15 15.16", en: "P15 15.16", it: "P15 15.16" }, { de: "Polybios' Lob Hannibals im selben Kapitel nicht verwendet", en: "Polybius's praise of Hannibal in the same chapter not used", it: "La lode di Polibio ad Annibale nello stesso capitolo non è usata" }],
      [{ de: "Z17", en: "Z17", it: "Z17" }, { de: "Heeresgrößen: Rom etwa 23.000-30.000, Karthago etwa 40.000-50.000", en: "Army sizes: Rome about 23,000-30,000, Carthage about 40,000-50,000", it: "Dimensioni: Roma circa 23.000-30.000, Cartagine circa 40.000-50.000" }, { de: "W-Zam; E-Zam", en: "W-Zam; E-Zam", it: "W-Zam; E-Zam" }, { de: "Groß: Bagnall 40.000 Römer, Appian 34.500 Römer und 50.000 Karthager", en: "Wide: Bagnall 40,000 Romans, Appian 34,500 Romans and 50,000 Carthaginians", it: "Ampio: Bagnall 40.000 Romani, Appiano 34.500 Romani e 50.000 Cartaginesi" }],
      [{ de: "Z18", en: "Z18", it: "Z18" }, { de: "Ort: wahrscheinlich nahe dem heutigen Siliana; Draa el Metnan „meist, aber nicht von allen“ angenommen", en: "Site: probably near modern Siliana; Draa el Metnan \"generally, but not universally\"", it: "Luogo: probabilmente vicino all'attuale Siliana; Draa el Metnan «in genere, ma non da tutti»" }, { de: "W-Zam", en: "W-Zam", it: "W-Zam" }, { de: "siehe Z01", en: "see Z01", it: "vedi Z01" }],
      [{ de: "Z19", en: "Z19", it: "Z19" }, { de: "Jahr 202 v. Chr.", en: "Year 202 BC", it: "Anno 202 a.C." }, { de: "W-Zam; E-Zam", en: "W-Zam; E-Zam", it: "W-Zam; E-Zam" }, { de: "Tag unsicher (siehe oben)", en: "Day uncertain (see above)", it: "Giorno incerto (vedi sopra)" }],
      [{ de: "Z20", en: "Z20", it: "Z20" }, { de: "204 v. Chr. Landung bei Utica; 203 v. Chr. Sieg auf den Großen Ebenen; Karthago ruft Hannibal zurück", en: "204 BC landing near Utica; 203 BC Battle of the Great Plains; Carthage recalls Hannibal", it: "204 a.C. sbarco vicino a Utica; 203 a.C. battaglia dei Campi Magni; Cartagine richiama Annibale" }, { de: "W-Zam", en: "W-Zam", it: "W-Zam" }, { de: "Jahr der Rückberufung nicht auf der gelesenen Seite", en: "Year of the recall not on the page read", it: "Anno del richiamo non sulla pagina letta" }],
      [{ de: "Z21", en: "Z21", it: "Z21" }, { de: "Zweiter Punischer Krieg 218-201 v. Chr.; Hannibal mit Elefanten über Pyrenäen und Alpen", en: "Second Punic War 218-201 BC; Hannibal with elephants over the Pyrenees and Alps", it: "Seconda guerra punica 218-201 a.C.; Annibale con gli elefanti oltre Pirenei e Alpi" }, { de: "W-NAE", en: "W-NAE", it: "W-NAE" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z22", en: "Z22", it: "Z22" }, { de: "Unklar, warum Karthago keine fertig ausgebildeten Kriegselefanten hatte; Edwards: manche jung und ohne Schlacht-Erfahrung", en: "Unclear why Carthage had no fully trained war elephants; Edwards: some young and inexperienced at battle", it: "Non è chiaro perché Cartagine non avesse elefanti da guerra del tutto addestrati; Edwards: alcuni giovani e senza esperienza di battaglia" }, { de: "W-Zam", en: "W-Zam", it: "W-Zam" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z23", en: "Z23", it: "Z23" }, { de: "Nordafrikanischer Elefant: etwa 2,5 m Schulterhöhe; Art oder Unterart ungeklärt; Kusch lieferte Kriegselefanten nach Ägypten; ausgestorben um das 4. Jh. n. Chr. (Jagd, Arenen)", en: "North African elephant: about 2.5 m at the shoulder; species or subspecies unsettled; Kush supplied war elephants to Egypt; extinct around the 4th century AD (hunting, arenas)", it: "Elefante nordafricano: circa 2,5 m alla spalla; specie o sottospecie non chiarito; Kush forniva elefanti da guerra all'Egitto; estinto verso il IV secolo d.C. (caccia, arene)" }, { de: "W-NAE; W-Zam", en: "W-NAE; W-Zam", it: "W-NAE; W-Zam" }, { de: "Zahl 3.500 getöteter Elefanten unter Augustus ohne Beleg: nicht verwendet", en: "Figure of 3,500 elephants killed under Augustus unsourced: not used", it: "Cifra di 3.500 elefanti uccisi sotto Augusto senza fonte: non usata" }],
      [{ de: "Z24", en: "Z24", it: "Z24" }, { de: "Frieden Frühjahr 201 v. Chr.: Gebiete außerhalb Afrikas verloren; 10.000 Talente in 50 Jahren; 100 Geiseln; Kriegselefanten verboten; 10 Kriegsschiffe; Krieg nur mit Roms Erlaubnis", en: "Peace, spring 201 BC: lands outside Africa lost; 10,000 talents over 50 years; 100 hostages; war elephants banned; 10 warships; war only with Rome's permission", it: "Pace, primavera 201 a.C.: terre fuori dall'Africa perse; 10.000 talenti in 50 anni; 100 ostaggi; elefanti da guerra vietati; 10 navi da guerra; guerra solo con il permesso di Roma" }, { de: "W-Zam; L30 30.37; E-Zam", en: "W-Zam; L30 30.37; E-Zam", it: "W-Zam; L30 30.37; E-Zam" }, { de: "Livius' Satz zu den Elefanten mehrdeutig", en: "Livy's elephant clause ambiguous", it: "La frase di Livio sugli elefanti è ambigua" }],
      [{ de: "Z25", en: "Z25", it: "Z25" }, { de: "Scipio erhielt einen Triumph und den Beinamen „Africanus“", en: "Scipio given a triumph and the name \"Africanus\"", it: "Scipione ebbe un trionfo e il soprannome «Africano»" }, { de: "W-Zam", en: "W-Zam", it: "W-Zam" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z26", en: "Z26", it: "Z26" }, { de: "146 v. Chr. Karthago zerstört; etwa 50.000 Überlebende als Sklaven verkauft; Provinz Africa", en: "146 BC Carthage destroyed; about 50,000 survivors sold into slavery; province of Africa", it: "146 a.C. Cartagine distrutta; circa 50.000 sopravvissuti venduti come schiavi; provincia d'Africa" }, { de: "W-Zam", en: "W-Zam", it: "W-Zam" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z27", en: "Z27", it: "Z27" }, { de: "Pferde fliehen bei Angst oder Schreck, oft gegen Zäune; Rat: Pferde nach und nach an Feuerwerk gewöhnen", en: "Horses take flight when afraid or startled, often colliding with fences; advice: get horses used to fireworks gradually", it: "I cavalli scappano per paura o spavento, spesso contro i recinti; consiglio: abituarli poco a poco ai fuochi d'artificio" }, { de: "RSPCA", en: "RSPCA", it: "RSPCA" }, { de: "Daten zur Angst von Pferden meist aus Halter-Umfragen (nur Suchergebnis)", en: "Horse fear data mostly owner surveys (snippet only)", it: "Dati sulla paura dei cavalli per lo più da sondaggi tra proprietari (solo risultato di ricerca)" }],
      [{ de: "Z28", en: "Z28", it: "Z28" }, { de: "Polybios befragte Beteiligte beider Seiten und begünstigte die Familie des Scipio Aemilianus; Livius stützt sich auf Polybios", en: "Polybius interviewed participants on both sides and favoured the family of Scipio Aemilianus; Livy relied on Polybius", it: "Polibio interrogò partecipanti di entrambe le parti e favorì la famiglia di Scipione Emiliano; Livio si basò su Polibio" }, { de: "W-Zam", en: "W-Zam", it: "W-Zam" }, { de: "Hauptquelle nicht neutral", en: "Main source not neutral", it: "Fonte principale non neutrale" }],
      [{ de: "Z30", en: "Z30", it: "Z30" }, { de: "11 Elefanten gefangen", en: "11 elephants captured", it: "11 elefanti catturati" }, { de: "L30 30.35; W-Zam", en: "L30 30.35; W-Zam", it: "L30 30.35; W-Zam" }, { de: "–", en: "–", it: "–" }],
      [{ de: "Z37", en: "Z37", it: "Z37" }, { de: "Der letzte Kampf war lang und ausgeglichen", en: "The last clash was long and evenly matched", it: "L'ultimo scontro fu lungo ed equilibrato" }, { de: "P15 15.14.5-6 (zusammengefasst, nicht wörtlich)", en: "P15 15.14.5-6 (summarised, not verbatim)", it: "P15 15.14.5-6 (riassunto, non alla lettera)" }, { de: "–", en: "–", it: "–" }]
    ],
    choicesTitle: { de: "Entscheidungen, die nicht neutral sind", en: "Choices that are not neutral", it: "Scelte che non sono neutrali" },
    choices: [
      { de: "Die Seite: Das Kind spielt Rom, weil Rom gewonnen hat. Hannibal ist vielen Kindern der bekanntere Name; die Episode macht ihn zum Gegner.", en: "The side: the child plays Rome because Rome won. Hannibal is the better-known name to many children; the episode makes him the opponent.", it: "La parte: il bambino gioca con Roma perché Roma ha vinto. Per molti bambini Annibale è il nome più conosciuto; l'episodio ne fa l'avversario." },
      { de: "Polybios' Urteil ist weggelassen: In 15.16 lobt er Hannibals Aufstellung und gibt dem Schicksal die Schuld. Der Name „Africanus“ steht als Tatsache da, ohne zu sagen, dass er eine Ehrung ist.", en: "Polybius's judgement is left out: in 15.16 he praises Hannibal's arrangements and blames Fortune. The name \"Africanus\" is given as a fact, without saying it is an honour.", it: "Il giudizio di Polibio è lasciato fuori: in 15.16 loda lo schieramento di Annibale e dà la colpa alla Fortuna. Il nome «Africano» è dato come fatto, senza dire che è un onore." },
      { de: "Polybios stand der Familie des Scipio Aemilianus nahe, des Adoptivenkels Scipios, und begünstigte sie (Z28). Die Hauptquelle ist nicht neutral; Livius folgt ihr weitgehend.", en: "Polybius was close to the family of Scipio Aemilianus, Scipio's adoptive grandson, and favoured it (Z28). The main source is not neutral; Livy largely follows it.", it: "Polibio era vicino alla famiglia di Scipione Emiliano, nipote adottivo di Scipione, e la favorì (Z28). La fonte principale non è neutrale; Livio la segue in gran parte." },
      { de: "Aufgabe 2 legt die Trompeten als Befehl in die Hand des Kindes. Die Quellen sagen nicht, dass sie befohlen waren. Die Zeile „In diesem Spiel / In den Quellen“ sagt das, aber die Aufgabe legt trotzdem einen Plan nahe.", en: "Task 2 puts the trumpets in the child's hands as an order. The sources do not say they were an order. The \"In this game / In the sources\" line says so, but the task still suggests a plan.", it: "Il compito 2 mette le trombe nelle mani del bambino come un ordine. Le fonti non dicono che fossero un ordine. La riga «In questo gioco / Nelle fonti» lo dice, ma il compito suggerisce comunque un piano." },
      { de: "Die Rückkehr der Reiter: Polybios sagt „providentially“, also Glück. Das Spiel gibt dem Kind die Wahl des Zeitpunkts und macht so aus Glück Können. Die Meldung in Runde 3 und die Nachbesprechung sagen, was die Quellen sagen.", en: "The cavalry return: Polybius says \"providentially\": luck. The game gives the child control of the timing, which turns luck into the player's skill. The round-3 report and the debrief say what the sources say.", it: "Il ritorno dei cavalieri: Polibio dice «providenzialmente», cioè fortuna. Il gioco lascia al bambino la scelta del momento e così trasforma la fortuna in abilità. La notizia del turno 3 e il resoconto finale dicono cosa dicono le fonti." },
      { de: "Hinweis 1 der dritten Aufgabe (Tote auf rutschigem Boden) ist der Grund der Quelle, warum das Umstellen langsam war. Er bringt den Tod in einen Hinweis, nicht nur in die Nachbesprechung.", en: "Hint 1 of the third task (the dead on slippery ground) is the source's own reason why re-forming was slow. It brings death into a hint, not only into the debrief.", it: "Il suggerimento 1 del terzo compito (morti sul terreno scivoloso) è il motivo dato dalla fonte per cui il ri-schieramento fu lento. Porta la morte in un suggerimento, non solo nel resoconto finale." },
      { de: "Die Elefanten: Polybios sagt, sie fügten viel Schaden zu und erlitten viel. Das Spiel zeigt sie als Figuren, die weglaufen, nicht verletzt.", en: "The elephants: Polybius says they \"inflicted and suffered much loss\". The game shows them as tokens that run away, not hurt.", it: "Gli elefanti: Polibio dice che «inflissero e subirono molte perdite». Il gioco li mostra come pedine che scappano, non ferite." },
      { de: "Der Teil „Danach“ nennt 146 v. Chr. und 50.000 als Sklaven verkaufte Menschen. Es ist ein nachprüfbares Ereignis; es wegzulassen wäre auch eine Entscheidung.", en: "The \"After that\" part names 146 BC and 50,000 people sold as slaves. It is a verifiable event; leaving it out would also be a choice.", it: "La parte «Dopo» nomina il 146 a.C. e 50.000 persone vendute come schiave. È un fatto verificabile; lasciarlo fuori sarebbe anche questa una scelta." },
      { de: "Numider auf beiden Seiten: Masinissas Numider mit Rom, die des Tychaios mit Hannibal. Die Texte sagen für beide „numidisch“.", en: "Numidians on both sides: Masinissa's with Rome, Tychaeus's with Hannibal. The texts say \"Numidian\" for both.", it: "Numidi da tutte e due le parti: quelli di Masinissa con Roma, quelli di Tichea con Annibale. I testi dicono «numidi» per entrambi." },
      { de: "Text bei Gewinn: „Hannibals Heer ist geschlagen“ statt „Sieg“.", en: "Win text: \"Hannibal's army is beaten\" instead of \"Victory\".", it: "Testo di vittoria: «L'esercito di Annibale è sconfitto» invece di «Vittoria»." }
    ],
    disputedTitle: {"de":"Legende oder strittig","en":"Legend or disputed","it":"Leggenda o discusso"},
    disputed: [
      {"de":"Der Tag der Schlacht ist unsicher (oft 19. Oktober genannt, auch September; nur Suchergebnisse), das Spiel nennt nur das Jahr.","en":"the day of the battle is uncertain (often given as 19 October, also September; search snippets only); the game gives only the year.","it":"il giorno della battaglia è incerto (spesso si dice il 19 ottobre, anche settembre; solo risultati di ricerca); il gioco dice solo l'anno."},
      {"de":"Der Ort ist nicht sicher (Z01, Z18).","en":"The site is not certain (Z01, Z18).","it":"Il luogo non è sicuro (Z01, Z18)."},
      {"de":"Die Heeresgrößen schwanken stark (Z17).","en":"Army sizes vary widely (Z17).","it":"Le dimensioni degli eserciti variano molto (Z17)."},
      {"de":"Ob die Elefanten eine eigene Art waren, ist strittig (Z23); Livius' Elefantenzahl war auf der gelesenen Seite abgeschnitten.","en":"Whether the elephants were a species of their own is disputed (Z23); Livy's elephant number was cut off on the page read.","it":"Se gli elefanti fossero una specie a sé è discusso (Z23); il numero di elefanti di Livio era tagliato sulla pagina letta."},
      {"de":"Hannibals erste Reihe: Polybios sagt Söldner, die Enzyklopädie sagt überwiegend Veteranen von Magos Feldzug (Z07, Z35); das Spiel folgt Polybios.","en":"Hannibal's first line: Polybius says mercenaries, the encyclopaedia says largely veterans of Mago's expedition (Z07, Z35); the game follows Polybius.","it":"La prima fila di Annibale: Polibio dice mercenari, l'enciclopedia dice in gran parte veterani della spedizione di Magone (Z07, Z35); il gioco segue Polibio."},
      {"de":"Die Reden beim Treffen der Feldherren werden nicht verwendet, nur dass das Treffen stattfand (Z05).","en":"The speeches at the commanders' meeting are not used, only that the meeting took place (Z05).","it":"I discorsi all'incontro dei comandanti non sono usati, solo il fatto che l'incontro ci fu (Z05)."},
      {"de":"„Rom streute Salz auf Karthago“ (146 v. Chr.) gilt als spätere Legende und kommt nicht vor.","en":"\"Rome salted the earth of Carthage\" (146 BC) is held to be a later legend and does not appear.","it":"«Roma cosparse di sale la terra di Cartagine» (146 a.C.) è ritenuta una leggenda posteriore e non compare."},
      {"de":"Beim Friedensvertrag liest sich Livius' Satz zu Schiffen und Elefanten mehrdeutig; der Kindertext folgt der Enzyklopädie (Z24).","en":"In the peace treaty Livy's sentence on ships and elephants reads ambiguously; the child text follows the encyclopaedia (Z24).","it":"Nel trattato di pace la frase di Livio su navi ed elefanti si legge in modo ambiguo; il testo per i bambini segue l'enciclopedia (Z24)."}
    ],
    ageTitle: { de: "Zum Alter (Fakten, ohne Kommentar)", en: "On age (facts, no comment)", it: "Sull'età (fatti, senza commento)" },
    age: [
      { de: "Zahlen der Toten für das Kind: mehr als 1.500 Römer, etwa 20.000 Karthager, fast ebenso viele Gefangene (Nachbesprechung).", en: "Numbers of dead shown to the child: more than 1,500 Roman, about 20,000 Carthaginian, almost as many captured (debrief).", it: "Numeri dei morti mostrati al bambino: più di 1.500 Romani, circa 20.000 Cartaginesi, quasi altrettanti prigionieri (resoconto finale)." },
      { de: "Ein Hinweis (Aufgabe 3) sagt, dass Tote zwischen den Reihen liegen und der Boden rutschig vom Blut ist.", en: "One hint (task 3) says the dead lie between the lines and the ground is slippery with blood.", it: "Un suggerimento (compito 3) dice che tra le file ci sono i morti e il terreno è scivoloso di sangue." },
      { de: "Danach: 146 v. Chr. 50.000 Menschen als Sklaven verkauft.", en: "After that: in 146 BC 50,000 people sold as slaves.", it: "Dopo: nel 146 a.C. 50.000 persone vendute come schiave." },
      { de: "Keine Bilder von Menschen, nur Figuren mit Buchstaben. Elefanten werden laufend gezeigt, nicht verletzt.", en: "No pictures of people, only tokens with letters. Elephants are shown running, not hurt.", it: "Nessuna immagine di persone, solo pedine con lettere. Gli elefanti sono mostrati mentre corrono, non feriti." },
      { de: "Das Alltagsbeispiel im Wissensteil (Feuerwerk und Pferde) erwähnt Pferde, die in Zäune rennen.", en: "The everyday example in the science part (fireworks and horses) mentions horses running into fences.", it: "L'esempio quotidiano nella parte di scienze (fuochi d'artificio e cavalli) parla di cavalli che finiscono contro i recinti." }
    ]
  }
};
