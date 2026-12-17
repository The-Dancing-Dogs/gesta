[English](README.md) | **Italiano**

# Gesta

Gesta è un piccolo gioco educativo che si gioca nel browser e racconta battaglie e ciò che le circonda. È pensato per ragazzi tra i 10 e i 13 anni circa. Si legge un breve brano di storia, si risolvono alcuni enigmi partendo da indizi (spesso un po' di matematica o di scienze: perché una zattera galleggia, quanto lontano vola una palla di cannone, perché il sudore rinfresca) e ciò che si scopre cambia la battaglia che segue. Alla fine un resoconto spiega come andò davvero, comprese le perdite e i punti su cui gli storici discutono ancora.

È un **prototipo** (uno "spike"), costruito in pochi giorni per capire se l'idea diverte. Non è un prodotto finito.

## Che cosa abbiamo fatto

Otto episodi giocabili, in ordine cronologico:

1. **Salamina**, settembre 480 a.C.: una flotta greca più piccola in uno stretto.
2. **Annibale**, 218 a.C.: gli elefanti attraverso il Rodano, poi la battaglia della Trebbia.
3. **Zama**, 202 a.C.: i manipoli di Scipione contro gli elefanti di Annibale.
4. **Alesia**, 52 a.C.: i due anelli di fortificazioni di Cesare attorno a una città gallica.
5. **Adrianopoli**, 9 agosto 378: il cerchio di carri dei Goti contro un esercito romano.
6. **Hastings**, 14 ottobre 1066: un muro di scudi su una collina.
7. **Tolone**, 1793: l'assedio e i cannoni portati in cima a una collina.
8. **Stalingrado**, novembre 1942 – febbraio 1943: l'accerchiamento e il ponte aereo.

Ogni episodio ha una parte da leggere (compiti con indizi; in sei episodi anche brevi pagine di racconto), una battaglia a turni su una griglia di caselle e un resoconto finale. In sei degli otto episodi c'è anche una schermata per i genitori con i fatti usati, quanto ciascuno è sostenuto dalle fonti e che cosa è leggenda o è controverso.

- Il gioco è in **tedesco, inglese e italiano** (il tedesco è la lingua iniziale; si cambia con un pulsante).
- Un piccolo motore in JavaScript semplice: **niente build, nessuna dipendenza, nessuna connessione di rete**. Basta aprire un file HTML.
- Le immagini, le icone e le musiche di terzi hanno **licenze libere** o sono di pubblico dominio (dipinti, incisioni, l'Arazzo di Bayeux; icone da game-icons.net; musiche di Bach, Haydn, Satie e Kevin MacLeod). Cinque icone e tutte le undici caselle del terreno sono state disegnate da un agente di intelligenza artificiale per il gioco: il loro stato di diritto d'autore non è chiaro e quelle licenze non le riguardano (si veda [CREDITS.md](CREDITS.md)).
- Una **casella per le note** alla fine di ogni episodio (e dietro un pulsante in alto) permette di mandare un breve commento. Niente nome, niente e-mail. Senza server la nota resta nel browser.

## Come è stato fatto

Codice, testi e verifiche dei fatti sono stati prodotti da agenti di intelligenza artificiale, guidati da una persona che non ha rivisto ogni testo né ogni riga di codice. Finora non ci hanno lavorato né storici, né insegnanti, né traduttori professionisti.

## Linea editoriale

- Solo eventi che chiunque può verificare, con le fonti indicate nella documentazione.
- Dove il gioco inventa qualcosa per poter giocare (mappe, numero delle unità, regole), il testo lo dice: "In questo gioco: ... Nelle fonti: ...".
- Nessuna esaltazione della guerra o di chi vi prese parte, nessun giudizio su popoli o schieramenti, nessun odio verso nessuno. Le perdite sono date in numeri, con un intervallo quando le fonti non concordano.

## Che cosa non va ancora

Da leggere prima di fidarsi di qualsiasi cosa nel gioco.

- **La storia è stata controllata solo da un'IA**, su un numero limitato di fonti (soprattutto autori antichi in traduzioni online, Wikipedia e poche altre opere). Può contenere errori. Si vedano [docs/CONTENT_NOTES.md](docs/CONTENT_NOTES.md) e [docs/notes/](docs/notes/).
- **I testi italiani e inglesi non sono stati riletti da madrelingua**.
- Sul **telefono le pedine sulla griglia sono piccole**.
- Su **tablet veri** è stato provato poco o niente.
- **Alcune icone sono approssimative** (il simbolo libero più vicino, non un'immagine fedele dell'unità).
- **Non ci sono risultati di prove con giocatori veri** da mostrare. Le battaglie sono state bilanciate facendo giocare il computer contro sé stesso.

## Come avviarlo

- Aprire `index.html` in un browser. Tutto qui.
- Facoltativo: un piccolo server in Python che salva anche le note: `python3 server/serve.py 127.0.0.1 8000 <questa cartella> <una cartella per le note, fuori da questa>`, poi aprire `http://127.0.0.1:8000/`.

## Come testarlo

- `node test/run.js` (basta Node.js, nessun pacchetto). Deve finire con `207 passed, 0 failed`.
- `python3 server/test_serve.py <una cartella temporanea>` per il server.

Architettura, come aggiungere o "vestire" un episodio, i campi dei dati e il server: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) (in inglese).

## Contribuire

I contributi sono benvenuti. Ciò che aiuterebbe di più:

- **Correzioni storiche**, ognuna con la sua fonte (libro, edizione e pagina, oppure un link stabile).
- **Revisione linguistica** dei testi italiani e inglesi (e di quelli tedeschi).
- **Prove di gioco** con ragazzi dell'età giusta, e che cosa ne hanno detto.
- **Grafica**: icone delle unità e terreni migliori, leggibili su schermi piccoli.
- **Accessibilità**: gioco da tastiera, lettori di schermo, contrasto.
- **Nuovi episodi**, nel rispetto della linea editoriale.

Le issue sono benvenute fin d'ora: correzioni, idee, segnalazioni di errori. Per una **pull request**, aprite prima una issue, così ci mettiamo d'accordo. È un prototipo fatto nel tempo libero, quindi le risposte possono richiedere tempo. Contribuendo accettate che il vostro codice sia rilasciato con la PolyForm Noncommercial License 1.0.0 e i vostri testi con CC BY-NC-SA 4.0 (si veda Licenza), e che chi mantiene questo repository possa usare il vostro contributo anche a fini commerciali e rilasciarlo in seguito con altre licenze. Il diritto d'autore resta vostro. Ogni modifica alla storia richiede una fonte.

## Licenza

Copyright (C) 2026 the Gesta authors (si veda `NOTICE`).

- **Codice** (`engine/`, `index.html`, `test/`, `server/`, e la struttura dei programmi e i dati di gioco in `episodes/`): [PolyForm Noncommercial License 1.0.0](LICENSE).
- **I nostri testi** (i testi di storia, compiti, bilancio e per i genitori in `episodes/`, i testi dell'interfaccia, e i file in `docs/` e i README): [Creative Commons Attribuzione - Non commerciale - Condividi allo stesso modo 4.0](LICENSES/CC-BY-NC-SA-4.0.txt) (CC BY-NC-SA 4.0).
- **Icone e caselle disegnate dall'IA**: il loro stato di diritto d'autore non è chiaro; sono offerte con CC BY-NC-SA 4.0 nella misura in cui esistano diritti.
- **Immagini, icone, musiche, carattere tipografico e funzione per i numeri casuali di terzi** mantengono le proprie licenze: si veda [CREDITS.md](CREDITS.md).

In parole semplici: si può giocare, studiare, modificare e condividere Gesta per scopi non commerciali. Il testo PolyForm cita l'uso privato (ricerca, studio personale, intrattenimento privato, hobby) e l'uso da parte di organizzazioni di beneficenza, istituti di istruzione, enti di ricerca pubblici, di sicurezza o sanità pubblica, di tutela ambientale e istituzioni pubbliche (quindi anche le scuole). L'uso commerciale non è consentito senza permesso scritto. Per questo Gesta è **source available** (codice consultabile), non open source nel senso consueto del termine.
