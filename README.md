# Progetto A – Metodo Integrale

Web app personale di allenamento: scacchi, scenari, cultura, piani, difesa, logica, memoria, influenza ed estetica, con un quadro generale (esagoni abilità) che si aggiorna con i risultati.

## Avvio

Serve Node.js. Dalla cartella del progetto:

```powershell
node local-server.js
```

Poi apri **http://localhost:8765** (non aprire `index.html` con doppio click: Stockfish funziona solo dal server locale).

## Modulo scacchi

| File | Cosa fa |
|---|---|
| `engine/` | Stockfish 17.1 Lite (WASM, licenza GPL). Due motori separati: uno per il bot, uno per l'analisi. |
| `vendor/chess.js` | Regole degli scacchi, notazione, patta per ripetizione/50 mosse (chess.js, BSD-2). |
| `chess/opening-book.js` | Libro aperture (circa 3.900 aperture con nome, dal database CC0 di Lichess). |
| `chess/analysis-core.js` | Probabilità di vittoria, precisione (metodo Lichess), classificazione mosse, pattern di errore, commenti del coach. |
| `chess/bot.js` | I 19 livelli del bot (da 250 a 3600 Elo, su scala umana) e la scelta delle mosse. |
| `chess/review.js` | Revisione della partita: analizza ogni posizione e costruisce il report. |
| `chess/board-view.js` | Scacchiera: pezzi animati (si alzano e si appoggiano con l'ombra, il cavallo salta, il pezzo catturato cade con un taglio cremisi, il re trema allo scacco e cade allo scacco matto) ed effetti speciali in stile Classroom disattivabili (scie color ghiaccio, luce su traversa e colonna, mirino, linee di velocita' sulle catture, lampo in bianco e nero allo scacco); tocco-tocco o trascinamento (anche su telefono), premosse in fila mentre il bot pensa, come su chess.com (fino a 8; la scacchiera le mostra già fatte con le case in rosso; si gioca la prima appena il bot muove, poi le altre una per mossa del bot; se una non è più legale si annullano tutte; tasto destro, tocco su una casa vuota o "Annulla premosse" per toglierle; donna automatica in promozione; a tempo costano 0,1 secondi), frecce, promozione, temi di colore, suoni. |
| `chess/chess-ui.js` | Pagina scacchi: schede, scelta del bot, barre dei giocatori, coach, suggerimenti, fine partita. |
| `chess/coach.js` | Coach in allenamento: pezzi in presa, matti in una, minacce del bot, consigli d'apertura. |
| `chess/lessons.js` | 58 lezioni per grado (11 D, 13 C, 13 B, 11 A, 10 S): teoria in più parti con piani, schemi ricorrenti ed errori tipici, punti chiave, esempi guidati (anche partite celebri: l'Opera di Morphy, la Sempreverde, Lasker – Bauer, Réti – Tartakower, lo studio di Saavedra) ed esercizi controllati con Stockfish. |
| `chess/trainer.js` | Esercizi sulla scacchiera principale (lezioni, puzzle, errori delle tue partite). |
| `chess/learn-ui.js` / `chess/grade-ui.js` | Schede Lezioni e Grado. |
| `chess/rating.js` | Rating Glicko contro i bot e sugli esercizi, rating separati di Lampo e Blitz, requisiti dei gradi E-S. |
| `chess/clock.js` | Orologi delle partite a tempo: Lampo (1 minuto a testa) e Blitz (3 minuti). Partono con la prima mossa del Bianco, si basano sull'ora reale (continuano anche a schermo spento), decimi sotto i 10 secondi; tempo scaduto = sconfitta, ma patta se l'avversario non può dare matto. Il bot gestisce il suo tempo come una persona (meno in apertura e quando ne ha poco) con la stessa forza. |
| `chess/skills.js` | Profilo di gioco a 6 categorie: eventi per mossa (errori e mosse buone) e aggiornamento dopo ogni partita. |
| `chess/puzzles.json` | 4.070 esercizi dal database Lichess (CC0), da 400 a 2600 di rating. |
| `assets/pieces/` | Set "Classroom" (predefinito, originale, disegnato in stile anime Classroom of the Elite), "Elite 3D" (stessi pezzi, resa realistica) e set di lichess.org (licenze in `assets/pieces/LICENSE.md`). |
| `tools/pieces3d/` | Generatore 3D dei set Classroom ed Elite 3D (three.js): forme, materiali, cel shading anime, rendering in WebP. |
| `app.js` | Logica della partita, revisione e quadro. |

### Grado E-S: come si misura
Il grado non e' una stima a occhio: e' **certificato** solo quando tutti i requisiti sono soddisfatti.
- **Rating partite**: Glicko-1 contro i bot (ogni bot ha un Elo fisso su scala umana, vedi "Come gioca il bot"). Contano solo le partite *valutate* (niente suggerimenti, niente mosse annullate) di almeno 8 mosse.
- **Rating esercizi**: Glicko-1 sui puzzle Lichess, che hanno un rating noto. Conta solo il primo tentativo.
- **Precisione**: media delle ultime 5 partite valutate, calcolata da Stockfish.
- **Partite a tempo**: Lampo (1 minuto) e Blitz (3 minuti) hanno ciascuna un rating Glicko separato, come sui siti di scacchi, e non contano per il grado (che si misura senza tempo). A tempo non si annullano mosse e il coach non ferma il bot.
- **Requisiti per grado**: numero di partite, rating minimo, una vittoria contro un bot di quel livello, rating esercizi, precisione e lezioni del grado completate.

| Grado | Elo | Partite | Esercizi | Vittoria contro | Precisione |
|---|---|---|---|---|---|
| E | sotto 600 | - | - | - | - |
| D | 600+ | 5 | 800 (15) | 550 | 60% |
| C | 1000+ | 10 | 1200 (30) | 1000 | 70% |
| B | 1400+ | 15 | 1600 (50) | 1450 | 76% |
| A | 1800+ | 20 | 2000 (75) | 1800 | 81% |
| S | 2200+ | 25 | 2400 (100) | 2200 | 85% |

Per certificare un grado serve anche il **profilo di gioco** (D 45, C 60, B 70, A 80, S 90).

### Profilo di gioco (6 categorie)
Ogni mossa analizzata da Stockfish genera eventi con una categoria e dei punti:

| Categoria | Toglie punti | Aggiunge punti |
|---|---|---|
| Concentrazione | blunder, pezzo lasciato in presa | 10 mosse di fila senza errori |
| Calcolo | variante calcolata male, errori in posizioni critiche | mosse brillanti e "grandi", migliore in posizione critica |
| Strategia | sviluppo lento, mosse senza piano, errori nel finale, imprecisioni | mosse precise in posizioni tranquille |
| Visione minacce | minaccia non vista, occasione mancata | punire l'errore del bot |
| Sicurezza re | re esposto, scacco matto subito | arrocco entro la decima mossa |
| Controllo impulso | errori giocati in meno di 5 secondi | pensare almeno 8 secondi nei momenti critici |

Vittoria +1,5, patta +0,5, sconfitta -1 a tutte. I punti valgono di piu' contro bot forti e di meno contro bot deboli; massimo 12 punti per categoria a partita; le partite di allenamento contano meno. Il totale e' la media delle 6 categorie (anche nel quadro). La scheda Lezioni ha un **reparto errori** per categoria con le tue posizioni sbagliate, esercizi mirati e le lezioni collegate.

### Come gioca il bot
Stockfish trova le mosse migliori e le valuta. Per ogni mossa il bot decide, con probabilità fissate per il suo livello, se giocare bene oppure commettere un'imprecisione, un errore o un blunder; l'errore viene scelto tra le mosse che perdono proprio quella quota di probabilità di vittoria.

Gli errori sono **a budget**: ogni mossa aggiunge al conto del bot la sua probabilità di errore e, quando il conto arriva a 1, il bot sbaglia. In media sbaglia come con un tiro a caso a ogni mossa, ma in ogni partita fa quasi lo stesso numero di errori: lo stesso bot non è fortissimo in una partita e debolissimo in quella dopo. A ogni partita nuova anche il motore del bot riparte pulito. Il conto degli errori fa parte della partita come la posizione: se annulli una mossa (in allenamento) torna com'era, e se annulli mentre il bot pensa la sua mossa scartata non conta. Così il bot non si indebolisce mai: niente difficoltà che scende dopo le sconfitte, il livello lo cambi solo tu.

Gli errori sono **credibili**: dai livelli intermedi in su il bot sbaglia solo con mosse che sembrano buone a un calcolo corto (la sua "visione", da 1 a 6 mezze mosse) ma perdono a un calcolo più lungo. È la svista tipica di una persona: non lascia un pezzo in presa senza motivo, manca la tattica che non ha visto. I principianti invece lasciano anche pezzi in presa. Con la partita già vinta il bot sbaglia meno e chiude. I livelli 18 e 19 giocano a piena forza.

**Taratura (ottobre 2026).** Ogni livello ha giocato contro Stockfish 17.1 completo con forza limitata (`UCI_LimitStrength` / `UCI_Elo`): è la scala Elo ufficiale di Stockfish, da 1320 a 3190, tarata dagli sviluppatori sulla lista CCRL Blitz; sotto 1320 i livelli sono misurati a catena, uno contro l'altro. Strumento: `tools/calibrate.js`. Le misure danno la curva che lega la forza interna del bot all'Elo sulla scala di Stockfish.

**Elo scritto = scala umana (29 ottobre 2026).** A parità di numero la scala di Stockfish è più forte di un giocatore vero: un bot da "1300 Stockfish" gioca come una persona da 1600 circa, e infatti chi è sui 1300 lo trovava più forte di quanto diceva. Il ponte tra le due scale viene dai bot della prima versione: i loro Elo erano tarati sulla precisione tipica dei giocatori umani e chi ci giocava li trovava giusti; misurati contro Stockfish stavano su una curva regolare (adattamento di secondo grado, scarto medio 67 punti). Ogni livello ha quindi un Elo umano fisso (250, 400, ... 3000) e la forza interna che sulla scala di Stockfish corrisponde a quell'Elo: il 1300 umano vale circa 1000 su Stockfish, il 2000 circa 1760, il 2600 circa 2570. Prova: contro Stockfish 1320 il nuovo "1300" ha vinto 3 partite su 24 (13%, quello che ci si aspetta da un 1000 di quella scala), il vecchio 5 su 8. Al primo avvio il rating delle partite già giocate si ricalcola con l'Elo umano dei bot affrontati (di solito sale), il grado raggiunto resta. Il controllo migliore resta il tuo: dopo una decina di partite valutate il rating dell'app deve avvicinarsi al tuo Elo vero.

Le partite di taratura partono dalla posizione iniziale, come nell'app (il bot gioca anche la sua apertura).

Misure della prima taratura (Elo sulla scala di Stockfish; oggi sono la curva da cui si ricava la forza interna):

| Livello | Elo scritto allora | Misurato | Come |
|---|---|---|---|
| 1-5 | 250, 400, 550, 700, 850 | circa come scritto (±100) | a catena, 50 partite tra livelli vicini |
| 6-8 | 1000, 1150, 1300 | 900, 1260, 1275 | 24 partite contro Stockfish 1320 |
| 9-12 | 1450, 1600, 1800, 2000 | 1480, 1645, 1890, 2000 | 24 partite contro Stockfish allo stesso Elo |
| 13-15 | 2200, 2400, 2600 | 2230, 2520, 2600 | come sopra |
| 16-17 | 2800, 3000 | 2910, 3045 | 16 partite contro Stockfish allo stesso Elo |
| 18 | 3200 | oltre 3200 | 10 vinte su 10 contro Stockfish 3000 |
| 19 | 3600 | non misurabile | sopra la scala di Stockfish, è il più forte |

Con 24 partite l'incertezza è di circa ±100 punti. La forza interna di ogni livello viene da una curva costruita su tutte le partite giocate (più di 3500).

I bot di prima (fino al 21 ottobre 2026) erano più deboli dell'Elo scritto e ogni tanto regalavano un pezzo anche ai livelli alti. Misurati allo stesso modo: il "1300" valeva circa 870, il "2000" circa 1790, il "3000" circa 2650. Al primo avvio dopo l'aggiornamento il rating delle partite già giocate viene ricalcolato con la loro forza vera (i dati vecchi restano salvati) e le statistiche per livello ripartono da zero.

### Come viene giudicata una mossa
- **Precisione**: formula pubblica di Lichess sulla probabilità di vittoria persa, media pesata sui momenti critici. Nessuna correzione manuale.
- **Classificazione**: soglie "expected points" di chess.com (Ottima ≤ 2 punti persi, Buona ≤ 5, Imprecisione ≤ 10, Errore ≤ 20, Blunder oltre). Libro = posizione nel libro aperture. Grande = unica mossa buona. Brillante = sacrificio corretto. Mancata = non hai sfruttato un errore dell'avversario quando la partita era ancora aperta.
- **Pattern**: pezzo in presa, minaccia ignorata, sicurezza del re, calcolo, sviluppo, finale, mancanza di piano, impulsività (errore giocato in meno di 5 secondi).

## Modulo scenari: esami speciali

La pagina Scenari (cartella `scenarios/`) allena le situazioni sociali e di lavoro in stile *Classroom of the Elite*.

| File | Cosa fa |
|---|---|
| `scenarios/exams.js` | Gli esami speciali: fascicolo (situazione, persone, obiettivo), 3 round da 4 mosse, la frase da scrivere, la verità nascosta, il principio e la tecnica da riusare. |
| `scenarios/free.js` | Scenari per la risposta libera, con risposta modello ed elementi chiave. |
| `scenarios/engine.js` | Valutazione: punteggio dell'esame, frase scritta, profilo, classi, punti privati, consigli. Senza DOM, testato in `tests/scenarios.test.js`. |
| `scenarios/ui.js`, `scenarios/scenarios.css` | La pagina: schede Esami, Risposta libera, Profilo. |

**Esame**: ogni round ha una mossa migliore, mosse buone, deboli ed errori; ogni mossa ha la sua conseguenza e la spiegazione. Se sbagli, il round dopo parte da una situazione peggiorata. In un momento chiave scrivi la frase esatta: viene valutata su tre elementi attesi dalla scena e su segnali di comunicazione (accuse, minacce, troppe scuse, prima persona, richiesta concreta). Voto = mosse 80% + frase 20% (S ≥ 92, A ≥ 80, B ≥ 65, C ≥ 50).

**Profilo (6 categorie)**: Lettura, Autocontrollo, Assertività, Empatia, Strategia, Etica. Partono da 40; ogni mossa sposta alcune categorie, la somma è pesata per difficoltà (gli esami avanzati fanno guadagnare di più e perdere meno), massimo 8 punti per categoria a esame. Le ripetizioni contano un quarto e non danno punti privati. La risposta libera pesa il 60% perché il testo è valutato automaticamente. Il totale è la media delle 6 categorie.

**Classi**: D di partenza; C con profilo ≥ 50 e 4 esami; B con profilo ≥ 65 e 10 esami (3 avanzati); A con profilo ≥ 80, 18 esami (6 avanzati) e tutte le categorie provate. La classe può anche scendere se il profilo cala.

## Modulo cultura: biblioteca e ripasso distanziato

La pagina Cultura (cartella `culture/`) è una biblioteca di schede brevi da capire e ricordare.

| File | Cosa fa |
|---|---|
| `culture/cards.js` | Le schede: 8 aree (storia, geopolitica, diritto, economia, tecnologia, scienza, filosofia e psicologia, arte e letteratura), con testo, fatti da ricordare, collegamenti, 5 domande con spiegazione e "spiegalo con parole tue". |
| `culture/engine.js` | Ripasso distanziato (scatole di Leitner), statistiche e profilo. Senza DOM, testato in `tests/culture.test.js`. |
| `culture/ui.js`, `culture/culture.css` | La pagina: Biblioteca, Ripasso, Università, Profilo. |
| `culture/university.js` | I 14 corsi della mini università (182 lezioni) in 12 facoltà: psicologia, neuroscienze, economia (micro e macro), finanza, strategia e teoria dei giochi, filosofia, filosofia politica, storia (Europa moderna e Grecia antica), informatica, matematica, fisica, astronomia. Ognuno è costruito su un corso aperto e gratuito (MIT OpenCourseWare, Open Yale Courses, Harvard): link alle lezioni originali, spiegazioni in italiano scritte per l'app (riassunti, non traduzioni), punti chiave, glossario, quiz, "spiegalo con parole tue" ed esercizio pratico. |
| `culture/uni-engine.js` | Motore dell'università: lezioni superate dal 60%, ripasso distanziato, esame finale in trentesimi, libretto. Senza DOM, testato in `tests/university.test.js`. |
| `culture/uni-ui.js` | La scheda Università: corsi, lezione (video originale, spiegazione, verifica, spiegalo tu), ripasso, esame, libretto. |

**Studio**: leggi la scheda, rispondi a 5 domande (dato, comprensione, applicazione, collegamento) con la spiegazione subito dopo, poi scrivi la spiegazione con parole tue e la confronti con il modello. Con 4 o 5 risposte giuste la scheda torna in ripasso dopo 3 giorni, altrimenti il giorno dopo.

**Ripasso**: ogni scheda in scadenza propone 2 domande (prima quelle sbagliate in passato). Tutte giuste: il ripasso successivo si allontana (1, 3, 7, 16, 35 giorni); tutte sbagliate: torna al giorno dopo.

**Università**: ogni lezione si apre con il link alla lezione originale (video o appunti, in inglese), poi la spiegazione in italiano, i punti chiave e il glossario; la verifica (4-6 domande con la spiegazione subito dopo) si supera con il 60%, poi si scrive la spiegazione con parole proprie e si confronta con i punti chiave. Le lezioni superate tornano in ripasso (2 domande) dopo 1, 3, 7, 16, 35 giorni. Finite le lezioni di un corso si dà l'esame: 12 domande da tutte le lezioni, senza aiuti, voto in trentesimi (8 giuste su 12 valgono 18, ogni risposta in più 3 punti, tutto giusto 30 e lode); si può ripetere e sul libretto resta il voto migliore, con crediti e media.

**Profilo (6 categorie, calcolato dalle risposte)**: Comprensione, Collegamenti e Applicazione = percentuale di risposte giuste a quel tipo di domanda (con una partenza prudente al 35%); Memoria = risposte giuste nei ripassi, cala se lasci scadere i ripassi da più di una settimana; Ampiezza = schede consolidate e aree coperte; Costanza = ripassi fatti in tempo e giorni di studio nelle ultime due settimane. Rifare la verifica di una scheda già studiata non cambia le statistiche.

## Sul telefono (app installabile)

Il sito è una web app installabile (`manifest.webmanifest`, icone in `icons/`, `sw.js` per usarla anche senza rete).

1. Pubblicazione con GitHub Pages: nel repository, Settings → Pages → "Deploy from a branch" → `main` e cartella `/ (root)` → Save. Dopo un minuto il sito è su https://azzo2211.github.io/progetto-a/ e si aggiorna da solo a ogni push su `main`.
2. Sul telefono apri quell'indirizzo e installa: su Android con Chrome, menu ⋮ → "Installa app" (o "Aggiungi a schermata Home"); su iPhone con Safari, Condividi → "Aggiungi alla schermata Home".
3. I dati restano nel dispositivo. Per portare i progressi dal computer al telefono: Quadro → "I tuoi dati" → "Esporta i dati" sul computer, poi "Importa da file" sul telefono.

Il service worker usa prima la rete: con internet carichi sempre l'ultima versione, senza internet la copia dell'ultima visita.

## Modulo mira (Valorant)

Pagina **Mira** (cartella `aim/`): allenamento della mira in prima persona e ricerca della sensibilità, pensati per Valorant.

| File | Cosa fa |
|---|---|
| `aim/engine.js` | Calcoli della sensibilità come in Valorant (0,07 gradi per unità di movimento a sens 1, campo visivo orizzontale 103 gradi, eDPI, cm/360), calibrazione del mouse, proiezione 3D e colpi, gli 8 scenari con 3 livelli (Gridshot, Precisione, Linea della testa, Counter-strafe, Peek dagli angoli, Duelli ADAD, Tracking ADAD, Riflessi), i 4 esercizi da cecchino (Flick con lo scope, Tieni l'angolo, Marshal alla testa, Quickscope) con i dati di Operator, Marshal e Outlaw, più la Prova sensibilità a tre fasi, l'analisi dei flick, i dati di ogni partita, i consigli automatici, i riepiloghi per i progressi, la ricerca della sens, lo stato. Senza DOM, testato in `tests/aim.test.js`. |
| `aim/game.js` | Il gioco: stanza 3D disegnata su canvas, mouse bloccato con input grezzo (Pointer Lock con `unadjustedMovement` dove il browser lo permette), A/D o frecce per muoversi nel counter-strafe, scope con il tasto destro (campo visivo diviso per lo zoom, sens nello scope = sens × moltiplicatore / zoom, caricamento tra un colpo e l'altro), mirino in stile Valorant, HUD, fasi della prova sens, suoni; misura del giro di 360 gradi. |
| `aim/ui.js`, `aim/aim.css` | La pagina: Allenamento (livelli per esercizio, routine del giorno di 7 esercizi, circa 9 minuti), Cecchino (routine di 4 esercizi, sens nello scope, confronto dei fucili con le fonti, consigli), risultato con tutti i dati, Trova la sens, Progressi (calendario, abilità, grafici per ogni dato, analisi, confronto per sens, tutte le partite), Impostazioni (DPI, sens, mirino, colori, suoni). |

**Sensibilità identica al gioco**: ogni unità di movimento letta dal browser gira la visuale di sens × 0,07 gradi. Con Chrome o Edge l'accelerazione del sistema viene disattivata; per essere sicuri c'è la verifica del 360: si fa un giro completo in Valorant segnando il tappetino, poi lo stesso movimento qui, e l'app corregge lo scarto.

**Dati di ogni partita**: precisione, colpi mancati, tempi (media, mediana, migliore, irregolarità), come arrivi sul bersaglio (flick puliti, oltre e corretti, corti e corretti; colpi mancati oltre, corti o di lato), flick per distanza (corti, medi, lunghi), punto medio dei colpi rispetto al centro, andamento dentro la partita; in più per esercizio: errore in altezza, colpi in movimento e tempo da fermo allo sparo, colpi sul muro, duelli persi e colpi dietro/davanti, tempo addosso, dietro/davanti e riaggancio nel tracking, partenze anticipate.

**Livelli**: Base, Avanzato, Pro (bersagli più piccoli, più lontani, tempi più stretti). Record e medie sono separati per livello; quando le ultime 3 partite superano la soglia (precisione 90%, riusciti 85%, tempo addosso 65%) l'app propone di salire.

**Trova la sens**: confronti a coppie alla cieca (Sens 1 e Sens 2, valori svelati dopo la scelta) su scala logaritmica attorno alla sens attuale (da ÷1,6 a ×1,6), 4 turni; a ogni turno si tiene la metà con la sens migliore. Ogni prova dura 40 secondi in tre fasi (flick lunghi e corti, precisione su bersagli piccoli, tracking) con la stessa sequenza di bersagli per le due sens. Versione precisa (ordine 1-2-2-1, ogni sens provata due volte) o rapida; riscaldamento iniziale che non conta. Il consiglio unisce punteggio (pesa di più), sensazione (vince quella giudicata giusta contro una lenta o veloce) e come arrivi sul bersaglio (vince quella con le correzioni più equilibrate, non sempre oltre o sempre corte), senza svelare quale sens è la più alta; sceglie l'utente. Le ricerche fatte restano salvate e l'app propone la media delle ultime 3, calcolata sull'eDPI (vale anche se cambi i DPI).

**Cecchino**: tasto destro per lo scope (a scatti come in Valorant: con l'Operator il primo clic è 2,5x, il secondo 5x, il terzo esce; oppure tenendo premuto). Il campo visivo con lo zoom è 103° diviso l'ingrandimento e la sens nello scope è sens × moltiplicatore / zoom, come in Valorant con lo Scoped Sensitivity Multiplier (1 = predefinito). Dopo ogni colpo si esce dallo scope e il fucile si ricarica (Operator 0,6 colpi al secondo, Marshal 1,5). Senza scope il colpo va quasi a caso; nell'app lo scope entra in 0,15 secondi e un colpo sparato prima è storto. I nemici hanno 150 punti: l'Operator uccide con testa o busto (gambe 120), il Marshal solo con la testa (busto 101, due colpi bastano). Danni, prezzi e zoom controllati a ottobre 2026, con le fonti nella pagina.

**Dati importati**: allo stato della mira (anche da un file di backup) restano solo numeri e valori previsti, così nella pagina non può finire codice.

## Modulo difesa: arti marziali "metodo Johan Seong"

La scheda **Arti marziali** è la parte principale della pagina Difesa. Il tema è Johan Seong di Lookism, che copia una tecnica dopo averla vista una volta: qui diventa un metodo reale in quattro passi (osserva, copia, ripeti, fallo tuo). I riferimenti al webtoon sono solo testi con fatti verificati, niente immagini dei personaggi.

| File | Cosa fa |
|---|---|
| `defense/martial-data.js` | 9 discipline (boxe, muay thai, taekwondo, karate, capoeira, lotta, Wing Chun, systema, sambo), 6 livelli ciascuna. Ogni livello: riscaldamento, 3 sessioni (impara, ripeti, prova del livello), defaticamento. Ogni esercizio: obiettivo, cosa guardare nel video, passi, punti chiave, errori tipici con la correzione, criterio di "riuscito" misurabile, versione più facile e più difficile, cosa fare senza sacco, note di sicurezza, preparatori prima delle tecniche difficili o di flessibilità, round con un compito per round, ricerca video su YouTube. |
| `defense/martial-lookism.js` | Riferimenti a Lookism: il metodo, chi usa quale stile nel webtoon e cosa copiarne, la scheda "In Lookism" degli stili, i ranghi. |
| `defense/martial.js` | Settimana a rotazione, livelli, rotazione delle sessioni, storico, motivi degli esercizi non riusciti e punti deboli. Senza DOM, testato in `tests/martial.test.js`. |
| `defense/martial-fix.js` | Esercizi correttivi: per ogni motivo (forza, flessibilità, coordinazione, equilibrio, fiato) un esercizio per parte del corpo (calci e gambe, pugni e braccia, lotta e prese, corpo intero) in tre gradi legati al livello; per la tecnica, il ripasso lento dell'esercizio non riuscito. |
| `defense/martial-ui.js`, `defense/martial.css` | Le viste Oggi, Settimana, Stili, Lookism, Progressi. |
| `defense/figure3d.js` | L'omino 3D: scheletro con cinematica inversa a due ossa (gomiti e ginocchia piegati verso una direzione), quattro viste (3/4, lato, fronte, da dietro), disegno SVG con il lato vicino chiaro, quello lontano più scuro e la parte che lavora in ambra, frecce del movimento, sacco e compagno; il lettore animato (riproduci, passo per passo, ripeti un passo, al rallentatore, trascina per girare l'omino); il controllo delle pose impossibili. |
| `defense/moves.js` | Il costruttore delle pose (guardie, colpi dritti, ganci, montanti, gomitate, parate, calci con caricamento ed estensione, posizioni a terra, specchio per l'altro lato), le posizioni di base dei 9 stili e il registro dei movimenti; da una lista di passi crea la dimostrazione e sceglie le immagini della sequenza. |
| `defense/moves/*.js` | I movimenti: `comuni.js` (riscaldamento, condizionamento, allungamenti, respirazione, cadute) e uno per stile. |
| `defense/martial-demos.js` | Per ogni esercizio, una riga per passo: didascalia e movimenti da mostrare. |

**Settimana**: di base 5 giorni (lunedì-venerdì, modificabili). Ogni giorno uno stile diverso; le discipline cambiano di settimana in settimana (prima quelle che non fai da più tempo). Lo stile di oggi si cambia con un tocco dalla vista Oggi, gli altri giorni dal loro menu nel calendario. Gli stili si possono togliere dalla rotazione.

**Allenamento**: le sessioni del livello ruotano (impara → ripeti → prova); oggi puoi sceglierne un'altra con un tocco. Ogni esercizio ha il timer (serie a tempo o a ripetizioni, recupero, cambio lato, compito del round annunciato a voce, segnali casuali per shadow e sacco). Per ogni esercizio segni "Riuscito" o "Non ancora". Con "Non ancora" l'app chiede **che cosa è mancato** (forza, tecnica, flessibilità, coordinazione, equilibrio, fiato; anche più di uno, si può correggere dal riepilogo). Ogni motivo resta aperto finché quell'esercizio non ti riesce, pesa la metà dopo 3 settimane e il 30% in meno a ogni correttivo fatto bene; gli allenamenti dopo aggiungono fino a 2 **correttivi** per i motivi più pesanti (tecnica, coordinazione ed equilibrio dopo il riscaldamento, forza, flessibilità e fiato alla fine). La vista Oggi mostra i punti deboli e che cosa aggiunge il prossimo allenamento; si possono segnare come risolti. Nei Progressi l'esagono "Dove fai fatica" conta i motivi degli ultimi 60 giorni. Dopo la prova l'app consiglia di salire se hai almeno l'80% riuscito, ma decidi sempre tu; puoi salire anche dopo una sessione normale. All'ultimo livello si può dichiarare lo stile "copiato al 100%". Il livello si cambia con un tocco anche dalla scheda dello stile.

**L'omino che mostra come si fa**: in ogni esercizio, sotto "Come si fa", c'è il video dell'omino che esegue tutti i passi uno dopo l'altro, con la didascalia del passo; accanto a ogni passo c'è la sequenza di immagini delle mosse (tocca un'immagine per fermare il video lì, tocca ▶ per ripetere solo quel passo). L'omino si guarda da quattro lati o si gira trascinandolo. Con "riduci movimento" attivo nel sistema il video non parte da solo.

**Progressi**: settimana in corso, settimane complete di fila, allenamenti e minuti, quanto hai copiato di ogni stile, prove superate, calendario delle ultime 8 settimane, cambi di livello e ultimi allenamenti. Il rango (vista Lookism) è la media di quanto hai copiato di tutti gli stili. Gli allenamenti contano anche per Tecnica e Costanza nel profilo della Difesa.

## Modulo difesa: programma, riflessi, situazioni

La pagina Difesa (cartella `defense/`) parte da un principio: prima si evita, poi si calma, poi si esce. La tecnica serve a proteggersi e ad andarsene.

| File | Cosa fa |
|---|---|
| `defense/program.js` | 17 tecniche (postura a mani aperte, guardia, passi, distanza, parate, coperture, liberazioni dalle prese, caduta, rialzarsi, sequenza di uscita) con passi, punti chiave, errori comuni, come allenarle da soli o con un partner; riscaldamento; 12 sessioni in 4 fasi. |
| `defense/situations.js` | 36 situazioni decisionali in 6 aree (prevenzione, confini e calma, uscire, oggetti e rapine, la legge, il dopo). Ogni opzione ha un voto e una nota; le note legali citano le fonti. |
| `defense/figure.js`, `defense/scenes.js` | Manichino SVG con cinematica inversa: ogni tecnica ha i suoi fotogrammi animati (tu in ambra, il partner in grigio). Anteprima di tutte le pose: `tools/defense/preview.html`. |
| `defense/engine.js` | Sblocco delle sessioni, prove di riflessi, ripasso delle situazioni, profilo. Senza DOM, testato in `tests/defense.test.js`. |
| `defense/ui.js`, `defense/defense.css` | La pagina: Programma, Riflessi, Situazioni, Profilo. |

**Sessione guidata**: riscaldamento a tempo, le tecniche della sessione (figura animata con i fotogrammi da scorrere), alcuni round in cui l'app chiama i comandi ad alta voce (voce e suoni si possono spegnere), autovalutazione finale (Sì / A volte / No). Una sessione conta solo se fai davvero almeno il 70% dei round (chiuderli prima non vale); la successiva si sblocca con un'autovalutazione almeno del 40%. Le cadute non vengono mai chiamate nei round.

**Riflessi**: tre prove a protocollo fisso, così i numeri sono confrontabili nel tempo. Semaforo (24 prove: al verde rispondi, al rosso resti fermo), Direzione (20 frecce, rispondi con la stessa direzione), Periferica (fissi il centro, un lampo mostra una forma e un punto ai bordi: il lampo si accorcia quando rispondi giusto). Risposte sotto i 120 ms sono anticipi. Una prova conta per i Riflessi e per il record solo se valida (Semaforo: almeno 12 verdi presi su 18 e al massimo 2 risposte al rosso; Direzione: almeno 70% di risposte giuste); interromperla dopo metà la registra come non valida.

**Situazioni**: turni da 6. Si legge con calma, poi si aprono le opzioni e parte il tempo. Rifare lo stesso giorno situazioni già viste è pratica e non cambia il profilo. Le risposte sbagliate tornano il giorno dopo, quelle giuste sempre più di rado (1, 3, 8, 21, 45 giorni).

**Profilo (6 categorie, calcolato dai dati)**: Prevenzione (situazioni di prevenzione e uscita + Periferica), Decisione (le altre situazioni, il tempo scaduto conta come errore), Riflessi (tempo mediano nelle ultime prove), Controllo (risposte al rosso, anticipi, direzioni sbagliate), Tecnica (sessioni completate e media delle ultime autovalutazioni, cala dopo 10 giorni di stop), Costanza (giorni di allenamento nelle ultime due settimane). Aprire una pagina o rispondere a caso non gonfia nulla.

## Modulo memoria: percorso, ripasso, tecniche, discipline da gara

La pagina Memoria (cartella `memory/`) ha nove schede: **Oggi** (memoria attuale, livello, serie, missioni, il programma del giorno e l'allenamento extra), **Personaggio** (forme, scrigni, evocazioni, equipaggiamento e collezione), **Percorso** (sei settimane guidate), **Ripasso** (i tuoi mazzi con FSRS), **Usala** (studio, scacchi, lingue, pianoforte, vita quotidiana), **Tecniche**, **Discipline**, **Misura** (test con valori di riferimento pubblicati) e **Progressi**.

| File | Cosa fa |
|---|---|
| `memory/data.js` | 401 parole concrete italiane, nomi e cognomi, le 100 immagini del sistema fonetico 00-99 (ognuna controllata con la conversione fonetica). |
| `memory/faces.js` | Volti SVG generati da un numero (sempre lo stesso volto per lo stesso numero). |
| `memory/images.js` | Immagini astratte SVG generate da un numero (12 famiglie di forme), per la disciplina Immagini. |
| `memory/srs.js` | FSRS, l'algoritmo di ripasso adottato da Anki: 19 parametri con i valori di partenza, stabilità e difficoltà per scheda, obiettivo di ricordo 90%, 95% o 97%. |
| `memory/content.js` | 22 lezioni con le fonti (come funziona la memoria, le tecniche, studio, lingue, scacchi, pianoforte, vita quotidiana), testi da imparare a memoria, aperture di scacchi, eventi per le date, lista della spesa. |
| `memory/course.js` | Il percorso: 6 settimane, 42 giornate, ognuna con lezione, compiti e consiglio. |
| `memory/engine.js` | Test, valori di riferimento, discipline e punteggio, palazzi, sistemi (fonetico, carte, persona-azione-oggetto), mazzi, testi, esercizi di scacchi, percorso, programma del giorno, profilo. Senza DOM, testato in `tests/memory.test.js` e `tests/memory-plus.test.js`. |
| `memory/game.js` | Il gioco, senza DOM: punti e livelli, tre stelle per piano, sfide e guardiani, missioni del giorno, serie con gli scudi, memoria attuale, tempo di allenamento, allenamento extra. Si aggancia al motore con `E.hooks`; testato in `tests/memory-game.test.js`. |
| `memory/gacha.js` | Il personaggio, senza DOM: 66 oggetti (64 da trovare in sei categorie e cinque rarità, più i due iniziali), probabilità, garanzie, scrigni, polvere di stelle e forgia, equipaggiamento, collezione, le sette forme. Testato in `tests/memory-gacha.test.js`. |
| `memory/art.js` | I disegni SVG originali del personaggio, delle sue forme e di ogni oggetto, con le animazioni leggere (ferme con il movimento ridotto). |
| `memory/ui.js`, `memory/ui-plus.js`, `memory/ui-game.js`, `memory/ui-character.js`, `memory/memory.css` | La pagina; `ui-plus.js` aggiunge Percorso, Ripasso, Usala, carte, persone e azioni, testi e scacchi, `ui-game.js` la Torre, il quadro di Oggi, le missioni e gli avvisi, `ui-character.js` la scheda Personaggio e l'apertura degli scrigni, tramite `window.MemoryUIKit`. |

**Percorso**: sul modello dello studio di Dresler e colleghi (Neuron 2017: persone comuni, 30 minuti al giorno per 40 giorni con il metodo dei loci, da circa 26-30 a 62 parole su 72). Le settimane: fondamenta, palazzi, numeri, carte e immagini, uso reale (studio, testi, lingue, scacchi, pianoforte, persona-azione-oggetto), velocità e prova finale. Una giornata al giorno: quando è finita, la successiva si apre il giorno dopo (il sonno fa parte del metodo); i giorni saltati non si perdono. I compiti si spuntano da soli quando li fai nell'app (il registro tiene tipo e misura di ogni esercizio), quelli fuori dall'app li segni tu. Test il primo giorno, al 21° e alla fine, con il confronto tra primo e ultimo risultato, e un controllo a quattro mesi.

**Il gioco, la Torre della Memoria**: i 42 giorni sono 42 piani. Ogni piano ha tre stelle: completato (i compiti), preciso (almeno il 90% in ogni esercizio con punteggio del giorno, vale il tentativo migliore finché il piano è aperto) e sfida (l'esercizio principale più difficile: circa un quarto di elementi in più, o il palazzo più lungo, da superare al 90%; si può rigiocare quando vuoi). Ogni sette piani un guardiano, una prova vera con il punteggio delle gare: 20 parole nel palazzo, 40 parole a due per luogo, 40 cifre in 3 minuti, mezzo mazzo in 3 minuti, 20 nomi e volti, 60 parole nel palazzo; batterlo dà un sigillo, un titolo e uno scudo. Punti solo ricordando (risposte giuste, turni riusciti, stelle, missioni), mai per il tempo o i clic; livelli sempre più lunghi. Tre missioni al giorno (il ripasso se c'è qualcosa in scadenza, il tuo tempo, una a sorte tra turno perfetto, record, sfida, fonetico, carte, persone, testo, posizione lampo, palazzo, formato da un minuto). La serie dei giorni si protegge con gli scudi (uno all'inizio, uno per ogni guardiano e ogni tre giorni con tutte le missioni, al massimo tre): un giorno saltato si copre quando torni ad allenarti. Al centro la **memoria attuale**: la media della probabilità di ricordo (FSRS, e per il fonetico l'intervallo della scatola) di tutto quello che hai imparato, con l'obiettivo scelto nel Ripasso. Il tempo al giorno si sceglie (30, 45, 60, 90, 120 minuti) e conta il tempo vero con la pagina in uso; oltre i compiti del piano arriva l'allenamento extra: ripassi, la sfida o il guardiano, il punto debole degli ultimi 14 giorni, l'allenamento della settimana, le stelle mancanti, i livelli da gara. Il piano nuovo arriva comunque il giorno dopo.

**Il personaggio**: un mnemonista incappucciato che cambia forma con i livelli (Ombra, Viandante al 5, Guardia al 10, Cavaliere al 15, Veggente al 20, Alato al 30, Incoronato al 40). I cristalli arrivano solo allenandosi: 10 per un piano completato (con uno scrigno), 15 per il piano preciso, 25 per la sfida, 100 e uno scrigno del guardiano (almeno epico) per un guardiano, 50 a livello e uno scrigno d'oro (almeno raro) ogni 5 livelli, 10 per missione e 25 per tutte e tre, 10 per un record. Un'evocazione costa 100 cristalli, dieci insieme 900 con almeno un epico. Rarità e probabilità scritte nella pagina: comune 55%, raro 30%, epico 11%, leggendario 3,5%, mitico 0,5%; un epico garantito entro 10 evocazioni e un leggendario entro 60. I doppioni diventano polvere di stelle, che forgia l'oggetto che vuoi. Gli oggetti: 12 mantelli, 8 aure, 12 emblemi, 12 compagni, 8 sfondi e 12 reliquie, che raccontano un fatto vero della storia della memoria (le tavolette di cera e la Rhetorica ad Herennium, i quipu, i consigli di Tommaso d'Aquino, le ruote di Lullo e di Giordano Bruno, lo zodiaco di Metrodoro, la Phoenix di Pietro da Ravenna, il palazzo di Matteo Ricci, la fonte di Mnemosine delle laminette orfiche, il teatro di Giulio Camillo, la sala di Simonide). Niente soldi veri; le statistiche del personaggio sono il profilo vero della memoria. Al primo avvio un regalo (100 cristalli e uno scrigno); chi aveva già livelli e stelle riceve i premi arretrati, una volta sola.

**Ripasso**: mazzi di quattro tipi (studio domanda-risposta, vocaboli ripassati nei due sensi, persone, sezioni dei brani), schede scritte a mano o incollate da un foglio (`davanti | dietro | nota`), mazzo pronto con 19 aperture di scacchi. Voti Di nuovo, Difficile, Bene, Facile con l'intervallo mostrato prima di scegliere; una scheda sbagliata torna dopo 10 minuti; un secondo ripasso nello stesso giorno non cambia stabilità e difficoltà. Obiettivo generale o per mazzo, schede nuove al giorno a scelta, e la ritenzione vera degli ultimi 30 giorni confrontata con quella prevista. Anche i testi a memoria, le carte e le persone-azioni usano FSRS.

**Usala**: per ogni area le lezioni e gli strumenti collegati. Testi a memoria in sei passi (leggi e capisci, iniziali, un quarto, metà e tre quarti di parole nascoste, richiamo completo confrontato parola per parola); il richiamo completo entra nel ripasso. Scacchi: colori delle case, salti del cavallo, posizione lampo (una posizione delle lezioni di scacchi vista per 20, 10 o 5 secondi, poi le domande). Vita quotidiana: numero di telefono e lista della spesa.

**Tecniche**: raggruppare, storia, palazzo della memoria (editor e allenamento, anche due parole per luogo), sistema fonetico italiano (0 S/Z/SC dolce, 1 T/D, 2 N/GN, 3 M, 4 R, 5 L/GL, 6 C/G dolci, 7 C/G dure/Q/K, 8 F/V, 9 P/B; conta il suono, le doppie valgono una), nomi e volti, sistema delle carte (seme = prima cifra: picche 9, fiori 8, cuori 7, quadri 1; valore = seconda, 10 = 0; figure re 4, donna 2, fante 6 più il seme: 52 codici diversi del fonetico), persona-azione-oggetto (iniziali del sistema Dominic, persone e azioni scelte da te, oggetto = immagine del fonetico), date, immagini astratte, ripasso distanziato, più la biblioteca delle lezioni. Le 100 immagini del fonetico si imparano 10 al giorno con le scatole di Leitner (1, 2, 4, 8, 16, 32 giorni; una sbagliata torna dopo 10 minuti); le carte 13 al giorno, le persone 10.

**Misura**: span di cifre in avanti e all'indietro (da 2 cifre, 2 sequenze per lunghezza, basta una giusta per salire: la procedura delle norme italiane del 2025, 225 adulti, media 5,30 ± 1,16 in avanti e 4,54 ± 1,23 all'indietro); blocchi di Corsi in avanti e all'indietro (un blocco al secondo acceso per mezzo secondo, come eCorsi di Brunetti e colleghi 2014: adulti giovani 6,11 ± 0,80 e 5,29 ± 1,20, anziani a parte; tavola con la disposizione approssimata dell'originale presa dal plugin corsi-blocks di jsPsych); lista di 15 parole sul modello della prova di Rey (5 prove, lista di disturbo, richiamo della prima lista, richiamo dopo 20 minuti; confronto con Magalhães e Hamdan 2010 e Alviarez-Schulze e colleghi 2022, per fascia d'età se la inserisci). Il risultato è un percentile con la fonte e le differenze di procedura scritte accanto (cifre lette invece che ascoltate, liste di parole diverse da quella originale): è un termometro, non una diagnosi.

**Discipline**: numeri, parole, carte, nomi e volti, immagini astratte (come in Memory League: l'ordine delle immagini, riga per riga) e date (eventi inventati e anni da 1000 a 2099, come nelle gare IAM), 10 livelli ciascuna; l'ultimo livello di numeri, parole, carte, nomi e immagini è il formato di Memory League (1 minuto per memorizzare). Numeri e parole si contano con la regola delle gare IAM a righe da 10 (riga perfetta = tutti i punti, un errore = metà arrotondata per eccesso, due o più = zero; i buchi in una riga completa sono errori; l'ultima riga scritta vale fino all'ultima risposta). Le altre: un punto per risposta giusta. Il livello successivo si sblocca con il 90% e sei tu a decidere quando salire. Dopo ogni turno l'app mostra i record per avere un'idea della scala. I turni del percorso hanno misure proprie e non sbloccano livelli.

**Profilo (6 categorie)**: Memoria di lavoro (percentile medio degli span di cifre fatti), Memoria visiva (Corsi, più le immagini astratte allenate), Richiamo verbale (lista di parole e richiamo differito), Tecnica (immagini del fonetico, carte, persone e azioni, palazzi), Discipline (livello raggiunto), Ritenzione (quanto ricordi davvero nei ripassi delle schede già imparate, con i giorni di allenamento; finché i ripassi sono pochi conta il richiamo differito delle parole). Senza misure né allenamenti le categorie partono basse. Allenare la memoria migliora i compiti allenati; le meta-analisi (Melby-Lervåg e colleghi 2013 e 2016) non trovano effetti sull'intelligenza generale, e la pagina lo dice.

## Modulo influenza: persuasione, trattativa, manipolazione

La pagina Influenza (cartella `influence/`) insegna la psicologia della persuasione con gli esperimenti originali, la allena con esercizi misurabili e insegna a riconoscere la manipolazione. Persuasione, negoziazione e strategia si allenano per usarle; le tattiche manipolative (gaslighting, DARVO, love bombing, isolamento…) si studiano solo per riconoscerle e neutralizzarle quando le usano su di te.

| File | Cosa fa |
|---|---|
| `influence/tactics.js` | Catalogo di 36 leve e tattiche in quattro famiglie (leve di persuasione, cornici e bias, negoziazione, manipolazione), ognuna con definizione e contromossa. |
| `influence/data.js` | Il manuale: 7 capitoli (le leve del sì, le tecniche in sequenza, cornici e bias, trattare, leggere le persone, strategia sociale, manipolazione e difesa), con gli esperimenti, i numeri e le fonti. |
| `influence/deals.js` | Gli scenari della trattativa (gres per un cantiere, magazzino, furgone, fornitore, parquet, container per Jakarta, stipendio), le 5 controparti e le loro battute. |
| `influence/drills.js` | Gli esercizi: messaggi in cui riconoscere la tattica e casi a scelta (lavoro, vita di tutti i giorni, esami speciali, difesa). |
| `influence/engine.js` | Simulatore di trattativa, schede a ripasso distanziato, riconoscimento, casi, programma del giorno, profilo. Senza DOM, testato in `tests/influence.test.js`. |
| `influence/ui.js`, `influence/influence.css` | La pagina: Oggi, Manuale, Allenamento, Trattativa, Progressi. |

**Trattativa**: la controparte ha un limite nascosto (estratto a caso a ogni partita), una personalità (Collaborativo, Pragmatico, Duro, Ancorante, Bluffatore: 5 livelli, il successivo si sblocca con il 60%) e un interesse nascosto su un secondo punto (pagamento, durata, garanzia, posa, resa, smart working) che a te costa poco e a lei vale molto. Le mosse: offerta (con un criterio oggettivo per motivarla), domanda calibrata, domanda chiusa, etichetta, dichiarare la tua alternativa (vera o un bluff), ultima offerta, fare a metà, accettare, alzarsi. La controparte concede nel tempo (più lenta se è dura), ricambia le tue concessioni, si fa ancorare da una prima offerta ambiziosa ma credibile (di più se è motivata e precisa), si offende davanti a cifre fuori mercato, a volte scopre i bluff, e non accetta mai oltre il suo limite. Il risultato è il **valore catturato**: quanto dello spazio tra la tua alternativa e il massimo che avrebbe accettato (con il secondo punto migliore) hai portato a casa. A volte lo spazio non c'è (12% delle partite dopo le prime due): allora non chiudere vale il 100%. Alla fine si scopre il limite sulla linea del prezzo e un'analisi dice cosa ha funzionato (ancora, concessioni, interesse trovato, bluff). Il simulatore è stato provato con strategie automatiche: chi accetta subito cattura in media meno del 10%, chi fa a metà circa il 40% contro un collaborativo e quasi niente contro un ancorante, una strategia brava (ancora motivata, etichetta, secondo punto, concessioni decrescenti) intorno al 60-65% contro i primi livelli.

**Allenamento**: riconoscere la leva in messaggi veri (10 per turno; le sbagliate tornano subito, le giuste dopo 2, 7, 21 giorni), difesa dalla manipolazione, casi con quattro mosse valutate per efficacia, relazione e rischio (punteggio = 0,5 × efficacia + 0,3 × relazione + 0,2 × (100 − rischio); la mossa migliore vale 100), schede con definizione e contromossa di ogni tattica a ripasso distanziato (6 nuove al giorno, scatole a 1, 2, 4, 8, 16, 32 giorni).

**Profilo (6 categorie)**: Riconoscimento (risposte giuste sulle ultime 60 leve, bias e tecniche di trattativa), Persuasione (media dei casi), Negoziazione (valore catturato nelle ultime 8 trattative, pesato per livello), Difesa (messaggi di manipolazione e casi di difesa), Conoscenza (schede imparate e capitoli letti), Costanza (giorni di allenamento nelle ultime due settimane). Con pochi dati partono da 35 e si avvicinano al dato vero man mano.

## Modulo logica: esercizi generati, punteggio per disciplina, trappole

La pagina Logica (cartella `logic/`) genera gli esercizi al momento, quindi non finiscono mai, e controlla con un risolutore che ognuno abbia una sola soluzione.

| File | Cosa fa |
|---|---|
| `logic/gen.js` | I generatori: matrici in stile Raven (forma, numero, grandezza e colore con regole costante/progressione/distribuzione; ai livelli alti sovrapposizioni XOR), serie di numeri (scartate quelle che un'altra regola semplice continuerebbe diversamente), griglie di deduzione (case in fila; indizi aggiunti finché la soluzione è unica, poi tolti quelli inutili), cavalieri e furfanti (soluzione unica su tutte le combinazioni), sillogismi (validità controllata su tutti i modelli a tre insiemi non vuoti), probabilità (dadi, monete, carte, Bayes, valore atteso, compleanni), riflessione (problemi tipo test di Frederick con numeri sempre nuovi). |
| `logic/traps.js` | 14 trappole classiche con i dati degli studi originali: test di riflessione cognitiva (Frederick 2005; Thomson e Oppenheimer 2016), Wason astratto e versione del bar, Linda, taxi, test medico, tre porte, due ospedali, roulette. |
| `logic/data.js` | 8 lezioni di metodo: dedurre/indurre/abdurre, condizionale, quantificatori e sillogismi, griglie, matrici e serie, probabilità, riflessione, cosa si trasferisce nella vita vera. |
| `logic/engine.js` | Punteggio per disciplina, turni, controllo delle risposte, trappole, programma del giorno, profilo a esagono. Senza DOM, testato in `tests/logic.test.js`. |
| `logic/ui.js`, `logic/logic.css` | La pagina: Oggi, Allenamento, Trappole, Metodo, Progressi. |

**Punteggio**: ogni disciplina ha un punteggio come l'Elo degli scacchi. Ogni esercizio ha una difficoltà calcolata dalla frazione p di partecipanti tipici che lo risolvono: difficoltà = 1000 + 400 × log10((1 − p)/p), quindi 1000 = lo risolve una persona su due. Dopo ogni risposta il punteggio cambia di K × (risultato − probabilità attesa), con K 40, poi 28, poi 20. Il livello automatico sceglie esercizi un po' sotto il tuo punteggio (circa 6 giuste su 10). Un test controlla che, con risposte simulate, il punteggio arrivi vicino al livello vero.

**Da dove vengono le difficoltà**: matrici dai dati aperti di Matzen e colleghi 2010 (una regola 87-94% di risposte giuste, due 75-85%, tre 55-74%, XOR 34%), con le 8 risposte costruite come in I-RAVEN (Hu e colleghi 2021: ogni caratteristica giusta compare in metà delle risposte, così non si indovina per esclusione); sillogismi ai livelli 3-4 dai dati aperti di Ragni e colleghi 2016 (139 persone, tutti i 64 sillogismi: dal 4% di «nessun A è B; tutti i B sono C» all'88% di «tutti gli A sono B; nessun B è C», media 41%); riflessione dai campioni del test di Frederick (racchetta 30-48%, macchine 30-44%, ninfee 42-54%) e del test 2 (gara 63%). Per serie, griglie, cavalieri e il resto della probabilità non esistono norme pubblicate: le difficoltà sono stime coerenti tra loro, e la pagina non presenta i punteggi come un QI.

**Profilo (6 categorie, esagono)**: Ragionamento astratto (matrici), Serie e pattern, Deduzione (griglie), Logica formale (sillogismi e cavalieri), Probabilità, Riflessione (disciplina più trappole al primo tentativo). Punteggio 1000 = 50 nell'esagono; con pochi esercizi le categorie partono da 35.

## Modulo mentalista: casi, osservazione, chi mente, lettura, interrogatori

La pagina Mentalista (cartella `mentalist/`) è ispirata a Patrick Jane della serie «The Mentalist» (CBS, 2008-2015): un ex finto sensitivo che risolve i casi osservando quello che gli altri non notano. Il personaggio è solo un tema: niente poteri, ma osservazione, ragionamento e psicologia con le ricerche vere.

| File | Cosa fa |
|---|---|
| `mentalist/cases.js` | 10 casi scritti (3 facili, 4 medi, 3 difficili, tra cui il cane che non abbaiò, la lettera anonima e la finta sensitiva): scena, persone da osservare e interrogare, fatti per il taccuino, colpevole, prove, movente, trappola finale e spiegazione. Regole del giallo leale: tutto quello che serve si trova nel caso. |
| `mentalist/gen.js` | Gioco di Kim (tavolo di oggetti da guardare per qualche secondo, poi cosa è cambiato o una domanda; schermo vuoto in mezzo, come negli esperimenti sulla cecità al cambiamento) e «Chi mente?» (frasi dei sospettati più una regola su chi mente; un risolutore prova tutte le combinazioni e tiene solo gli esercizi con un colpevole e una combinazione unici; ogni esclusione ha una spiegazione a catena). |
| `mentalist/interro.js` | 12 interrogatori con tre prove ciascuno, sospettato colpevole o innocente a caso, costruiti sulla tecnica delle prove al momento giusto (Hartwig e colleghi 2006: 85,4% contro 56,1%): il colpevole nega i fatti se gli chiedi prima di mostrare la prova, l'innocente no; il nervosismo è uguale nei due casi; la pressione non dà informazioni. Punteggio della tecnica su 100. |
| `mentalist/reading.js` | Lettura: 29 frasi di finti sensitivi da classificare (tecniche di Ian Rowland e Ray Hyman) e 25 dettagli da cui dire solo quello che si può dire davvero (con i miti smentiti: lo sguardo in alto a destra, Wiseman e colleghi 2012; la sicurezza del testimone; i dettagli verificabili, Nahari, Vrij e Fisher 2014). |
| `mentalist/data.js` | 11 lezioni con fonti e due domande di verifica: attenzione (Simons e Chabris 1999, Simons e Levin 1998, Drew e colleghi 2013), abduzione e citazioni di Holmes, visione a tunnel (Findley e Scott 2006), lettura a freddo (Hyman 1977, Forer 1949), bugie (Bond e DePaulo 2006, DePaulo 2003, miti smentiti, approccio della verificabilità), interrogatorio (SUE, PEACE, confessioni false, artt. 64 e 188 c.p.p.), trappole (test dell'informazione nascosta, Ben-Shakhar ed Elaad 2003; trappola del canarino), depistaggio (Kuhn e colleghi 2008), palazzo della memoria (Maguire e colleghi 2003), alibi e linea del tempo (Olson e Wells 2004, Olson e Charman 2012, studio del National Institute of Justice), peso delle prove ed errore del procuratore (caso Sally Clark, Royal Statistical Society 2001; il cane di «Silver Blaze»). |
| `mentalist/engine.js` | Casi con mosse contate e punteggio (colpevole 40, prove 30, movente 10, trappola 20; conta il primo tentativo), punteggio Elo delle quattro discipline, verifiche, programma del giorno, profilo a esagono. Senza DOM, testato in `tests/mentalist.test.js`. |
| `mentalist/ui.js`, `mentalist/mentalist.css` | La pagina: Oggi, Casi, Allenamento, Metodo, Progressi. |

**Punteggio**: come nella logica, ogni disciplina ha un punteggio tipo Elo (1000 = esercizio risolto una volta su due) e il livello automatico tiene intorno a 6 risposte giuste su 10. Per questi esercizi non esistono percentuali pubblicate: le difficoltà dei livelli sono stime coerenti tra loro.

**Profilo (6 categorie, esagono)**: Osservazione (gioco di Kim), Deduzione (chi mente?), Lettura, Interrogatorio (verdetti più tecnica), Casi (media dei primi tentativi), Metodo (verifiche delle lezioni). Con pochi dati le categorie partono da 35.

## Difesa › Recupero: dopo il crociato, con le arti marziali

La scheda **Recupero** dentro Difesa (accanto ad Arti marziali, Difesa, Riflessi, Situazioni, Profilo) è il piano di tutti i giorni dopo la ricostruzione del legamento crociato anteriore, pensato per chi si allena nelle arti marziali: estensione del ginocchio, forza per gambe e parte alta con la Technogym Unica, manubri e corpo libero, il tapis roulant (velocità e pendenza) dentro la scheda e la tecnica marziale che il ginocchio può già fare. Ha lo stesso stile degli esercizi di arti marziali: timer che annuncia serie e recupero, omino che mostra ogni passo (con letto, sedia, muro, gradino, rotolo, manubri, la Unica e il tapis roulant, anche in pendenza, in scena), passi, punti chiave, errori con la correzione, livelli. Si apre anche con `#recovery` o `#recupero` (diventano `#defense/recupero`) e dal Quadro, nella lista di oggi. Non sostituisce fisioterapista e chirurgo e non entra nel rango generale (qui non conviene forzare per i punti).

| File | Cosa fa |
|---|---|
| `recovery/data.js` | 4 fasi (estensione e controllo, forza, corsa e salti con tecnica in movimento, ritorno al combattimento), 85 esercizi (con riscaldamento e stretching finale; 16 all'Unica) con obiettivo, 4 passi, punti chiave, errori, dose, sicurezza, livelli e cosa danno alle arti marziali (quelli della Technogym Unica hanno `gear: "unica"`, quelli sul nastro velocità e pendenza per livello, `tm`); sessioni (routine di estensione, «Estensione e calci», la rotazione `CYCLE` per gruppi – gambe, petto e spalle, schiena, gambe, braccia, addome –, gambe per fase, riscaldamento `warmup` e stretching `cooldown` per gruppo, `SESSIONS_BASE` per la scheda senza Unica, tecnica marziale per fase come sessione a sé), 15 test della settimana, 11 lezioni con le fonti; le 6 qualità marziali (`MA_GOALS`), quanto ogni esercizio le allena (`builds`, 1–3) e quanto contano per ogni stile della Difesa (`STYLE_NEEDS`). |
| `recovery/engine.js` | Controllo del ginocchio ogni mattina (verde, giallo = versione leggera senza impatto, rosso = niente gambe), programma del giorno (routine di estensione finché manca estensione; un gruppo al giorno dalla rotazione, `lab.rot`, mai gambe due giorni di fila; dopo un giorno saltato due sessioni brevi, mai tre; dopo sei giorni di fila riposo attivo; ogni sessione è riscaldamento + esercizi del gruppo + stretching, con la durata stimata `sessionMinutes`), attrezzatura (`prefs.unica`: con o senza Unica; `prefs.tm`: tapis sì o no, velocità e pendenza massime; i livelli più veloci della macchina restano chiusi, la pendenza si ferma alla massima; senza tapis la corsa si fa fuori e i round diventano corsa), livelli (due «facile» di fila = su, «dolore» = giù, limiti di fase e di mese), fase dai test con date minime (corsa dal 3° mese, salti dal 4°, pivot e calci veloci dal 6°, contatto dal 9°), avvisi (cedimento, gonfiore ripetuto, estensione ferma da 3 settimane), profilo a esagono, avvisi per gli esercizi di arti marziali. Senza DOM, testato in `tests/recovery.test.js`. |
| `recovery/demos.js` | La dimostrazione dell'omino per ogni esercizio: una riga per passo, con didascalia e movimenti. |
| `defense/moves/recupero.js` | I movimenti dell'omino del recupero (prefisso `rec.`, gamba operata = destra, evidenziata quando lavora); gli oggetti in scena sono scatole (`k: "box"`) disegnate da `defense/figure3d.js`, che ora disegna anche i manubri (`grip: "db"`). |
| `recovery/ui.js`, `recovery/recovery.css` | La scheda nel pannello `#defPanel-recovery`: Oggi, Fasi, Test, Esercizi, Perché, Progressi; la sessione guidata con timer che non si ferma a schermo spento (sul tapis annuncia velocità e pendenza di ogni serie e la camminata del recupero), la richiesta dei limiti del tapis, la scheda «La tua attrezzatura» in Perché, stile scuro della Difesa con il verde del recupero. |
| `defense/figure3d.js` | Le scatole in scena possono salire verso un lato (`rise`: il nastro del tapis in pendenza) e avere un tono (`tone: "belt"`: il nastro più scuro). |

**Doppio lavoro: recupero e arti marziali.** Ogni esercizio dice cosa allena sul tatami (calci alti, calci laterali, camera e frustata, gamba d'appoggio, spinta e potenza, pugni e prese) e, per gli stili che fai, a cosa ti serve: gli stili si scelgono in Progressi, altrimenti si prendono da quelli allenati in Difesa nelle ultime 6 settimane. La routine **Estensione e calci** (ogni giorno, dopo l'allenamento) allunga femorali, polpacci, adduttori e flessori dell'anca con il ginocchio operato dritto e la coscia contratta, più l'estensione attiva a 90° e gli slanci lenti (ap olligi, yeop olligi): recupera gli ultimi gradi di estensione e intanto dà altezza ai calci. Nella tecnica di fase 1 e 2 ci sono i **calci al rallentatore** al muro (frontale e laterale con l'operata, in appoggio sulla sana; dalla fase 2 anche in appoggio sull'operata e il circolare basso). Nei Progressi l'esagono **Per le arti marziali** si misura con i test (seduto e allungo, divaricata, altezza dello slancio, più quelli di forza) e il punteggio pesa le qualità secondo i tuoi stili. Il giorno «rosso» la routine perde gli esercizi in piedi su una gamba.

**Un gruppo al giorno.** Le sessioni sono brevi (30–35 minuti, le gambe 45–60) per allenarsi quasi tutti i giorni: la rotazione è gambe, petto e spalle, schiena, gambe, braccia, addome. Ogni sessione si apre con 5–6 minuti di camminata sul tapis e 2–3 di mobilità (Fradkin 2010; Behm 2016: movimenti prima, posizioni tenute dopo) e si chiude con lo stretching tenuto 30 secondi per lato. Se ieri hai saltato (e non era il giorno di riposo dopo sei di fila) oggi l'app propone due sessioni, mai tre e mai gambe di seguito; a parità di serie la frequenza conta poco, ma con più sedute brevi è più facile fare il volume (Schoenfeld 2019). La tecnica marziale è una sessione a sé. Le vecchie sessioni «Parte alta A/B» e «Tapis» restano nello storico.

**Technogym Unica e tapis nella scheda.** Con la Unica (pacco pesi da 5 a 90 kg a passi di 5, ganci alto e basso, cavigliera) la scheda usa le sue stazioni: leg extension per il quadricipite dell'operata (arco da 90° a 45° all'inizio, come nelle linee guida MOON, poi tutto l'arco e una gamba alla volta; Perriman 2018), apertura, chiusura, slancio indietro e flessione della gamba al cavo, chest press, croci, shoulder press, lat machine, rematore, pullover, alzate a 90°, curl seduto e in piedi, tricipiti al cavo alto e a 90° (le stazioni del manuale dell'Unica). La scheda sfrutta l'Unica dove la stazione è quella giusta, senza forzare: schiena e braccia tutte alla macchina, il petto 3 esercizi su 4 (più i piegamenti); l'addome è a corpo libero (dead bug, plank, plank laterale, barchetta), perché l'Unica non ha esercizi adatti; nelle gambe restano a corpo libero gli esercizi in appoggio (seduto-in piedi, ponte, affondi, gradino, polpacci su una gamba, equilibrio, salti, corsa), che sono anche quelli dei test. Il tapis non ha una sessione a parte: apre ogni sessione con la camminata (nel giorno delle gambe all'indietro in fase 2 – Cipriani 1995, Roos 2012 – e a passi laterali in fase 3 e 4), porta la corsa a intervalli all'1% (Jones e Doust 1996) in fase 3 e i round in salita in fase 4, solo nel giorno delle gambe; la camminata in salita (Lange 1996) resta fra gli esercizi per il riposo attivo. Il giorno giallo i livelli con impatto tornano alla camminata e i blocchi sul nastro durano meno; il rosso niente nastro. In «Perché» si dice se ci sono l'Unica e il tapis e fin dove arriva il tapis: senza Unica la scheda torna ai manubri, senza tapis la corsa si fa fuori. Mai in discesa (Gottschall e Kram 2005).

**Criteri delle fasi**: fase 2 con talloni a non più di 1 cm, 20 sollevamenti a gamba tesa senza ritardo (MOON), niente gonfiore, passo normale; fase 3 dal 4° mese con estensione completa, test su una gamba almeno all'80% dell'altra e discesa dal gradino in linea; fase 4 dal 9° mese con i test al 90% (Grindem 2016), salto su una gamba al 90%, nessun cedimento e l'ok del chirurgo.

**Arti marziali**: con il recupero impostato, nella sessione di arti marziali gli esercizi con calci, salti, squat profondi, pivot, corsa, lotta o appoggio in ginocchio hanno un segno e un'alternativa adatta alla fase.

**Fonti**: linee guida MOON (Wright e colleghi, Sports Health 2015) e protocollo di Vanderbilt; Grindem e colleghi, Br J Sports Med 2016; Thomas e colleghi, Int J Sports Med 2018 (stretching statico, almeno 5 giorni e 5 minuti a settimana per gruppo muscolare); Behm e colleghi, Appl Physiol Nutr Metab 2016 (stretching prima della prestazione); Perriman, Leahy e Semciw, JOSPT 2018; Shelbourne e colleghi, Am J Sports Med 2012; Jackson e Schaefer, Arthroscopy 1990; Schoenfeld e colleghi, J Strength Cond Res 2017; Morton e colleghi, Br J Sports Med 2018; Lange e colleghi, JOSPT 1996; Cipriani, Armstrong e Gaul, JOSPT 1995; Roos, Barton e van Deursen, J Biomech 2012; Gottschall e Kram, J Biomech 2005; Jones e Doust, J Sports Sci 1996; Rambaud e colleghi, Br J Sports Med 2018; Vasconcelos e colleghi, J Strength Cond Res 2020; Bull e colleghi (OMS), Br J Sports Med 2020; Schoenfeld, Grgic e Krieger, J Sports Sci 2019 (frequenza); Fradkin, Zazryn e Smoliga, J Strength Cond Res 2010 (riscaldamento); scheda della Technogym Unica (technogym.com).

## Test

```powershell
node tests/chess-core.test.js
node tests/chess-trainer.test.js
node tests/scenarios.test.js
node tests/culture.test.js
node tests/defense.test.js
node tests/martial.test.js
node tests/omino.test.js
node tests/university.test.js
node tests/aim.test.js
node tests/memory.test.js
node tests/influence.test.js
node tests/logic.test.js
node tests/mentalist.test.js
node tests/recovery.test.js
node tools/verify-lessons.js           # controlla esempi ed esercizi delle lezioni con Stockfish
node tools/calibrate.js sf:8,12 30     # livelli 8 e 12 contro Stockfish con forza limitata all'Elo del livello
node tools/calibrate.js match:3-4 50   # scontro diretto tra due livelli (per quelli sotto 1320)
```
