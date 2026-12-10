/*
 * Progetto A - Recupero: piano dopo la ricostruzione del crociato anteriore (LCA) che allena anche
 * le arti marziali. Contenuti senza DOM: fasi, esercizi, sessioni, test, lezioni con le fonti.
 *
 * Basi (vedi LESSONS e SOURCES): linee guida MOON (Wright 2015, progressione per criteri, catena
 * aperta dalla 6a settimana, corsa quando cammini e saltelli senza dolore ne' gonfiore, test su una
 * gamba all'85%), Grindem 2016 (ritorno agli sport con pivot dopo il 9o mese e con il quadricipite
 * almeno al 90% dell'altra gamba), Perriman 2018 (catena aperta e chiusa equivalenti per lassita'),
 * Shelbourne 2012 (anche pochi gradi di estensione persi contano per l'artrosi), Schoenfeld 2017
 * (ipertrofia anche con carichi leggeri vicino al cedimento), Morton 2018 (proteine).
 *
 * Ogni esercizio: obiettivo, descrizione, passi, punti chiave, errori con correzione, dose,
 * sicurezza, livelli (dal piu' facile; un livello puo' chiedere una fase o un mese minimo) e cosa
 * da' alle arti marziali. Schema controllato da tests/recovery.test.js.
 *
 * Attrezzatura di casa (gear): Technogym Unica (gear: "unica": leg extension, abduzione e flessione
 * al cavo, chest press, rematore, shoulder press, lat machine, taglio al cavo) e tapis roulant
 * (belt: camminata, salita, all'indietro, di lato, round; la corsa ha velocita' e pendenza per
 * livello). Le sessioni li usano dove servono; SESSIONS_BASE e' la scheda senza l'Unica.
 * Fonti: Lange 1996 (salita), Cipriani 1995 e Roos 2012 (all'indietro), Gottschall e Kram 2005
 * (salita e discesa), Jones e Doust 1996 (1%), Rambaud 2018 (ritorno alla corsa), Vasconcelos 2020
 * (intervalli negli sport da combattimento), OMS 2020 (Bull).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.RecoveryData = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const AREAS = [
    { id: "warm", label: "Riscaldamento" },
    { id: "ext", label: "Estensione" },
    { id: "kick", label: "Flessibilità" },
    { id: "legs", label: "Gambe" },
    { id: "upper", label: "Parte alta" },
    { id: "core", label: "Tronco" },
    { id: "cool", label: "Stretching" },
    { id: "martial", label: "Tecnica marziale" }
  ];

  const PHASES = [
    {
      n: 1,
      name: "Estensione e controllo",
      goal: "Ginocchio dritto come l'altro, quadricipite che risponde subito, niente gonfiore dopo le sessioni.",
      focus: "Ogni giorno la routine di estensione e quella «Estensione e calci», che allunga femorali, polpacci e adduttori a ginocchio dritto. Forza con il ginocchio poco piegato: l'altezza della sedia decide quanto scendi. Parte alta piena.",
      difesaYes: ["Shadow da seduto e parate a piedi fermi", "Calci al rallentatore al muro con l'operata, in appoggio sulla sana", "Slanci lenti a gamba tesa e stretching per i calci", "Esercizi per la parte alta e per il tronco"],
      difesaNo: ["Calci veri (veloci, all'impatto, ruotando sull'operata), salti, corda e sprawl", "Squat profondi, affondi e posizioni basse (cavaliere, ginga)", "Pivot sul piede, corsa, lotta e proiezioni"]
    },
    {
      n: 2,
      name: "Forza",
      goal: "Quadricipite e glutei forti su ogni gamba, equilibrio su una gamba, ginocchio in linea quando ti pieghi.",
      focus: "Esercizi su una gamba, profondità che cresce poco a poco, carico con i manubri. In piedi torni a tirare colpi a piedi fermi.",
      difesaYes: ["Shadow in piedi a piedi fermi, ruotando sull'avampiede", "Passi in guardia avanti e indietro", "Calci al rallentatore anche in appoggio sull'operata, circolare basso lento", "Slanci controllati a gamba tesa, colpi e ginocchiate lente in equilibrio"],
      difesaNo: ["Calci veloci, salti e corda", "Cambi di direzione e pivot veloci", "Sprawl, lotta, proiezioni e sparring"]
    },
    {
      n: 3,
      name: "Corsa, salti e tecnica in movimento",
      goal: "Correre in linea retta, saltare e atterrare con le ginocchia in linea, shadow in movimento e calci lenti.",
      focus: "Impatto a dosi crescenti con il controllo del giorno dopo. Forza sempre presente. Tecnica in movimento al 50–75% della velocità.",
      difesaYes: ["Corda e saltelli", "Shadow in movimento con pivot sull'avampiede al 50–75%", "Calci bassi e lenti"],
      difesaNo: ["Calci girati o saltati, calci alti a piena velocità", "Sprawl, lotta, proiezioni e sparring"]
    },
    {
      n: 4,
      name: "Ritorno al combattimento",
      goal: "Velocità piena, cambi di direzione e calci completi; contatto per gradi con l'ok del chirurgo.",
      focus: "Agilità, salti su una gamba, sparring progressivo. La forza resta due volte a settimana anche dopo: è la migliore prevenzione.",
      difesaYes: ["Tutta la tecnica a velocità piena", "Sparring progressivo, poi lotta e proiezioni"],
      difesaNo: ["Saltare i gradi dello sparring", "Smettere la forza: due sessioni a settimana restano"]
    }
  ];

  // Date minime prudenti dall'intervento (mesi): contano prima i criteri, poi il calendario.
  const GATES = [
    { id: "jog", months: 3, label: "Corsa leggera in linea retta" },
    { id: "jump", months: 4, label: "Salti a due piedi e corda" },
    { id: "pivot", months: 6, label: "Cambi di direzione, pivot e calci al 75% e oltre" },
    { id: "contact", months: 9, label: "Sparring, proiezioni, lotta: il contatto vero" }
  ];

  const GRAFTS = [
    { id: "rotuleo", label: "Tendine rotuleo", tip: "Con il tendine rotuleo stare in ginocchio può dar fastidio per mesi: metti un cuscino o scegli le versioni in piedi e da sdraiato. Dolore davanti alla rotula negli esercizi per il quadricipite: carico più basso per qualche sessione." },
    { id: "semitendinoso", label: "Flessori (semitendinoso)", tip: "Con il tendine preso dai flessori, quei muscoli recuperano più lentamente: stacco rumeno e curl scivolato salgono con calma, e lo stretching dei femorali (tallone sul rialzo, estensione attiva, slanci) resta leggero, senza molleggiare. Niente Nordic curl senza l'ok del fisioterapista; fermati se senti tirare dietro la coscia, dove è stato preso il tendine." },
    { id: "quadricipitale", label: "Tendine quadricipitale", tip: "Con il tendine quadricipitale il quadricipite è il muscolo da ricostruire per primo: estensione da seduto, arco corto e sedia sono i tuoi esercizi chiave." },
    { id: "nonso", label: "Non lo so", tip: "Chiedi al chirurgo o guarda la lettera di dimissione: il tipo di innesto cambia qualche dettaglio (in ginocchio, flessori)." }
  ];

  const FLEX = [
    { id: 0, label: "Poco: mi alzo bene solo da sedute alte", start: 0 },
    { id: 1, label: "A metà: una sedia normale va bene", start: 2 },
    { id: 2, label: "Quasi tutto: scendo bene anche più in basso", start: 3 }
  ];

  const EXERCISES = [
    /* ------------------------------------------------------------------ ESTENSIONE */
    {
      id: "prono-appeso", area: "ext", name: "Prono appeso",
      goal: "Recuperare gli ultimi gradi di estensione lasciando lavorare il peso della gamba, senza forzare.",
      how: "Sdraiato a pancia in giù sul letto con le ginocchia appena fuori dal bordo: la rotula resta fuori dal materasso e la gamba pende nel vuoto. Il peso della gamba stira piano il retro del ginocchio.",
      steps: [
        "Sdraiati a pancia in giù vicino al bordo del letto, con un cuscino sotto la pancia se la schiena tira.",
        "Scivola indietro finché le ginocchia sono appena fuori: il bordo del materasso deve stare sopra la rotula, non sotto.",
        "Lascia pendere le gambe rilassando del tutto coscia e polpaccio. Respira lento.",
        "Resta per tutto il tempo. Per uscire piega prima la gamba sana e girati sul fianco."
      ],
      cues: [
        "Rilassa i muscoli: se contrai i flessori il ginocchio non si stende.",
        "Stiramento dietro il ginocchio va bene; dolore che sale o formicolio no.",
        "Guarda i talloni: l'obiettivo è che arrivino alla stessa altezza."
      ],
      errors: [
        { e: "Rotula appoggiata sul materasso", fix: "Scivola più indietro: il materasso sotto la rotula spinge il ginocchio in alto e annulla l'esercizio." },
        { e: "Pochi secondi alla volta", fix: "L'estensione si recupera con tempi lunghi e carico basso: minuti, non secondi." },
        { e: "Peso aggiunto troppo presto", fix: "Prima 5 minuti comodi senza peso, poi una scarpa o 0,5–1 kg alla caviglia." }
      ],
      dose: { sets: 1, work: 300 },
      safety: "Se compare formicolio al piede o dolore acuto dietro il ginocchio, esci e la volta dopo resta meno tempo.",
      levels: [
        { name: "3 minuti", text: "Tre minuti senza peso.", dose: { sets: 1, work: 180 } },
        { name: "5 minuti", text: "Cinque minuti senza peso." },
        { name: "5 minuti con una scarpa", text: "Una scarpa da ginnastica o 0,5–1 kg legato alla caviglia." },
        { name: "8 minuti con 1–2 kg", text: "Un sacchetto da 1–2 kg alla caviglia (uno zainetto con una bottiglia).", dose: { sets: 1, work: 480 } }
      ],
      martial: "Un ginocchio che si stende del tutto è la base della guardia e dei calci: senza gli ultimi gradi il calcio frontale e la spinta del diretto perdono forza."
    },
    {
      id: "tallone-rialzo", area: "ext", name: "Tallone su rialzo con contrazioni",
      goal: "Stendere il ginocchio da supino e insegnare al quadricipite a tenerlo dritto da solo.",
      how: "Seduto con il tallone su un rialzo (asciugamano arrotolato, libri, uno sgabello basso) e niente sotto il ginocchio, che resta sospeso. Ogni 30 secondi contrai la coscia per 10 secondi spingendo il ginocchio verso il basso.",
      steps: [
        "Seduto a terra o sul letto con la schiena appoggiata. Tallone su un rialzo di 10–15 cm, sotto il ginocchio solo aria.",
        "Punta del piede verso il soffitto: la gamba non ruota verso l'esterno.",
        "Lascia scendere il ginocchio per 20 secondi, rilassato.",
        "Contrai la coscia per 10 secondi: la rotula sale, il retro del ginocchio scende. Rilassa e ricomincia fino alla fine del tempo."
      ],
      cues: [
        "Piede che guarda in alto: se cade verso l'esterno il ginocchio non si stira davvero.",
        "Nella contrazione senti indurirsi la parte interna sopra il ginocchio.",
        "Se contraendo il tallone si stacca appena dal rialzo, il quadricipite sta tirando bene."
      ],
      errors: [
        { e: "Cuscino sotto il ginocchio", fix: "Mai, nemmeno a letto la sera: è comodo ma tiene la gamba piegata, il contrario di quello che serve." },
        { e: "Fiato trattenuto", fix: "Espira mentre contrai e conta i 10 secondi ad alta voce." }
      ],
      dose: { sets: 1, work: 300 },
      safety: "Il peso va sulla coscia appena sopra la rotula, mai sulla rotula. Stiramento sì, dolore acuto no.",
      levels: [
        { name: "Solo contrazioni", text: "Gamba distesa a terra: 10 contrazioni da 10 secondi.", dose: { sets: 1, reps: "10 × 10 s" } },
        { name: "Tallone su rialzo", text: "Cinque minuti con una contrazione ogni 30 secondi." },
        { name: "Con peso sopra il ginocchio", text: "Come prima, con 2–4 kg (zaino o borsa) sulla coscia appena sopra la rotula." },
        { name: "Asciugamano", text: "Asciugamano intorno all'avampiede: lo tiri verso di te con le mani mentre spingi il ginocchio giù con la coscia. 10 tirate da 10 secondi.", dose: { sets: 1, reps: "10 × 10 s" } }
      ],
      martial: "Il quadricipite che chiude l'ultimo grado di estensione è lo stesso che stende la gamba d'appoggio quando calci e che blocca il ginocchio nella spinta del diretto."
    },
    {
      id: "arco-corto", area: "ext", name: "Arco corto",
      goal: "Rinforzare l'ultimo tratto di estensione: il quadricipite deve saper portare il ginocchio dritto e tenerlo lì.",
      how: "Sdraiato con un asciugamano arrotolato grosso (o una bottiglia da un litro e mezzo) sotto il ginocchio: da lì stendi la gamba fino a dritta, tieni 3 secondi e torni giù lento.",
      steps: [
        "Sdraiato sulla schiena, rotolo da 10–15 cm sotto il ginocchio operato, l'altra gamba piegata con il piede a terra.",
        "Punta il piede verso di te e contrai la coscia.",
        "Solleva il tallone fino a stendere del tutto il ginocchio, con il retro del ginocchio che resta sul rotolo.",
        "Tieni 3 secondi con la gamba dritta, poi scendi in 2 secondi."
      ],
      cues: [
        "Conta: su in 1, fermo 3, giù in 2.",
        "Il ginocchio deve arrivare dritto davvero: se si ferma prima, il carico è troppo.",
        "Prima la gamba operata, poi la sana."
      ],
      errors: [
        { e: "Calcio veloce senza tenuta", fix: "Lo slancio fa il lavoro al posto del muscolo: fermati 3 secondi in alto." },
        { e: "Tallone che non arriva in alto", fix: "Togli il peso: meglio dritto senza peso che a metà con il peso." }
      ],
      dose: { sets: 3, reps: 12, rest: 45 },
      safety: "A 4 mesi sei oltre i tempi in cui le linee guida MOON aprono l'estensione in catena aperta a tutto l'arco. Se senti dolore davanti al ginocchio, riduci il peso.",
      levels: [
        { name: "Senza peso", text: "Solo la gamba." },
        { name: "Con una scarpa", text: "Una scarpa da ginnastica al piede." },
        { name: "1 kg alla caviglia", text: "Zainetto o sacchetto da 1 kg appeso alla caviglia." },
        { name: "2–3 kg alla caviglia", text: "Zaino con 2–3 kg (bottiglie d'acqua) appeso alla caviglia." }
      ],
      martial: "È l'ultimo tratto del calcio frontale e del circolare: un quadricipite che chiude forte gli ultimi gradi dà potenza al colpo."
    },

    /* ------------------------------------------------------------------ FLESSIBILITÀ PER I CALCI
     * Doppio lavoro: ognuno tiene il ginocchio operato dritto mentre allunga (o lo chiude da solo
     * in fondo), quindi è anche lavoro di estensione; e ognuno serve all'altezza dei calci.
     */
    {
      id: "femorali-rialzo", area: "kick", name: "Femorali col tallone sul rialzo",
      goal: "Allungare i femorali con il ginocchio operato dritto: il busto che si piega in avanti stende il ginocchio e insieme dà altezza al calcio frontale.",
      how: "In piedi davanti a un gradino o a una sedia, il tallone dell'operata sopra e la gamba tesa, punta del piede verso l'alto. Ti pieghi in avanti dalle anche con la schiena dritta finché senti tirare dietro la coscia, e resti lì respirando.",
      steps: [
        "Tallone dell'operata su un rialzo (prima un gradino, poi una sedia), gamba tesa, piede d'appoggio dritto in avanti.",
        "Contrai la coscia: ginocchio dritto del tutto, punta del piede che guarda in alto.",
        "Piega dalle anche con la schiena dritta, mani sulle cosce, finché senti tirare a metà coscia, dietro.",
        "Resta respirando lento per tutto il tempo, poi fai l'altra gamba."
      ],
      cues: [
        "Pancia verso la coscia, non naso verso il ginocchio: la schiena resta dritta.",
        "Deve tirare a metà coscia: se tira dietro il ginocchio, abbassa il rialzo o piegati meno.",
        "Il bacino resta dritto: l'anca della gamba alta non sale."
      ],
      errors: [
        { e: "Schiena curva per arrivare più giù", fix: "Così allunghi la schiena, non i femorali: petto avanti e piega dalle anche." },
        { e: "Ginocchio che si piega appena", fix: "Tieni la coscia contratta per tutto il tempo: il punto è proprio stendere il ginocchio mentre allunghi." },
        { e: "Molleggiare", fix: "Fermo e lento: è lo stiramento statico quello che dà più ampiezza nel tempo." }
      ],
      dose: { sets: 2, work: 45, rest: 15, perSide: true },
      safety: "Con l'innesto preso dai flessori (semitendinoso) vai piano: stiramento leggero, mai dolore dove è stato preso il tendine. Formicolio lungo la gamba: piegati meno e abbassa la punta.",
      levels: [
        { name: "Gradino basso", text: "Tallone su un gradino di 15–20 cm, busto quasi dritto." },
        { name: "Sedia", text: "Tallone su una sedia, piega dalle anche.", dose: { sets: 3 } },
        { name: "Contrai e rilassa", text: "Sulla sedia: 5 secondi spingi il tallone contro la sedia, poi rilassa ed espira scendendo un po' di più. 4 volte per serie.", dose: { sets: 3, work: 60 } },
        { name: "Piano più alto", text: "Tallone su un tavolo basso o un davanzale, stessa tecnica.", dose: { sets: 3, work: 60 }, phase: 2 }
      ],
      martial: "Femorali lunghi vogliono dire calcio frontale e ad ascia (ap chagi, naeryo chagi, kakato geri) più alti senza piegare il ginocchio, e un laterale che arriva al busto. Il ginocchio dritto sotto stiramento è anche lavoro di estensione."
    },
    {
      id: "polpaccio-muro", area: "kick", name: "Polpaccio a ginocchio teso al muro",
      goal: "Allungare il gemello, il muscolo del polpaccio che passa dietro il ginocchio: quando è corto tiene il ginocchio un po' piegato.",
      how: "Mani al muro, gamba operata dietro e tesa con il tallone a terra, gamba sana davanti piegata. Porti il bacino verso il muro finché senti tirare il polpaccio, con il ginocchio dietro sempre dritto.",
      steps: [
        "Mani al muro all'altezza delle spalle, operata dietro di un passo lungo, piede dritto in avanti.",
        "Tallone dietro piantato a terra, ginocchio dietro dritto e coscia contratta.",
        "Porta il bacino verso il muro piegando il ginocchio davanti, finché il polpaccio tira.",
        "Resta respirando, poi cambia gamba."
      ],
      cues: [
        "Piede dietro dritto, non girato in fuori.",
        "Tallone giù: se si alza, accorcia il passo.",
        "Ginocchio dietro dritto per tutto il tempo: è lì che il gemello tira."
      ],
      errors: [
        { e: "Tallone che si stacca", fix: "Passo più corto: il tallone a terra è l'esercizio." },
        { e: "Ginocchio dietro piegato", fix: "Così allunghi il soleo, non il gemello: contrai la coscia e stendi." }
      ],
      dose: { sets: 2, work: 45, rest: 15, perSide: true },
      safety: "Stiramento al polpaccio sì, dolore dietro il ginocchio no: accorcia il passo.",
      levels: [
        { name: "Al muro", text: "Passo medio, bacino verso il muro." },
        { name: "Punta sul muro", text: "Punta del piede appoggiata al muro, tallone a terra e ginocchio dritto: porta il bacino in avanti." },
        { name: "Contrai e rilassa", text: "5 secondi spingi la punta contro il pavimento, poi rilassa e avvicina il bacino al muro. 4 volte per serie.", dose: { sets: 2, work: 60 } },
        { name: "Talloni giù dal gradino", text: "Avampiedi sul bordo di un gradino, ginocchia dritte, una mano al muro: lascia scendere i talloni sotto il gradino.", phase: 2 }
      ],
      martial: "Polpacci lunghi tengono a terra il tallone d'appoggio quando calci alto e lasciano dritto e stabile il ginocchio della gamba d'appoggio; servono anche al gioco di gambe sugli avampiedi."
    },
    {
      id: "gambe-muro-v", area: "kick", name: "Gambe al muro a V",
      goal: "Aprire gli adduttori con le ginocchia dritte e senza carico: la gravità apre le gambe, il ginocchio operato resta steso contro il muro.",
      how: "Sdraiato sulla schiena con il sedere vicino al muro e le gambe dritte in alto, appoggiate al muro. Lasci scivolare le gambe in una V, piano, finché senti tirare l'interno coscia, e resti lì respirando.",
      steps: [
        "Sdraiati di fianco al muro e ruota: sedere vicino al muro, gambe dritte appoggiate in alto.",
        "Ginocchia dritte, punte dei piedi verso di te, schiena bassa appoggiata a terra.",
        "Lascia scivolare le gambe in una V, lentamente, finché tira l'interno coscia.",
        "Resta respirando lento; per uscire riavvicina le gambe aiutandoti con le mani."
      ],
      cues: [
        "Rilassa: è la gravità che apre, non i muscoli.",
        "Deve tirare l'interno coscia, non l'interno del ginocchio.",
        "Il retro delle ginocchia guarda il muro: gambe dritte."
      ],
      errors: [
        { e: "Gambe che si aprono di colpo", fix: "Accompagna con le mani e scendi un poco per volta." },
        { e: "Tira dentro il ginocchio", fix: "Chiudi la V: gli adduttori devono sentire il carico, il ginocchio no." }
      ],
      dose: { sets: 2, work: 90, rest: 20 },
      safety: "Fastidio nella parte interna del ginocchio: chiudi la V. Il menisco e il legamento collaterale non vanno stirati.",
      levels: [
        { name: "V piccola", text: "Apri poco, due serie da un minuto e mezzo." },
        { name: "V larga", text: "Lascia aprire di più, due minuti.", dose: { sets: 2, work: 120 } },
        { name: "Contrai e rilassa", text: "Mani sull'interno delle cosce: 5 secondi spingi le gambe contro le mani, poi rilassa e lascia aprire di più. 4 volte per serie.", dose: { sets: 2, work: 120 } }
      ],
      martial: "Adduttori lunghi sono la base del calcio laterale (yeop chagi), del circolare alto, dei calci ad arco della capoeira e della spaccata laterale. Qui li apri senza mettere il ginocchio sotto carico."
    },
    {
      id: "estensione-attiva", area: "kick", name: "Estensione attiva a 90°",
      goal: "Stendere il ginocchio da solo con la coscia in alto: il quadricipite chiude gli ultimi gradi mentre i femorali si allungano, come nel calcio frontale.",
      how: "Sdraiato sulla schiena, porti la coscia dell'operata in verticale e la tieni con le mani dietro il ginocchio. Stendi la gamba verso il soffitto più che puoi, tieni 5 secondi con la coscia contratta e torni giù in 3 secondi.",
      steps: [
        "Sdraiato, gamba sana distesa. Coscia dell'operata in verticale, mani dietro il ginocchio.",
        "Ginocchio piegato a 90°, coscia ferma: non si muove per tutto l'esercizio.",
        "Stendi la gamba verso il soffitto più che puoi, punta tirata verso di te.",
        "Tieni 5 secondi contraendo la coscia, poi giù in 3 secondi. Alla fine l'altra gamba."
      ],
      cues: [
        "La coscia resta in verticale: se scende è più facile, ma non conta.",
        "In fondo prova a stendere ancora un po': quello è il grado che manca.",
        "Espira mentre stendi."
      ],
      errors: [
        { e: "Coscia che scappa verso il pavimento", fix: "Tienila con le mani: si allena proprio l'estensione con la coscia in alto." },
        { e: "Slancio", fix: "Su lento, tenuta, giù lento: ogni ripetizione è un piccolo stiramento attivo." }
      ],
      dose: { sets: 3, reps: 8, rest: 30, perSide: true },
      safety: "Crampi dietro la coscia: abbassa un po' la coscia (60–70°) e continua. Con l'innesto dai flessori niente slanci in fondo.",
      levels: [
        { name: "Coscia a 70°", text: "Coscia un po' inclinata verso il pavimento: stendere è più facile." },
        { name: "Coscia a 90°", text: "Coscia in verticale, 5 secondi di tenuta." },
        { name: "Tenuta 10 secondi", text: "Coscia in verticale, 10 secondi in fondo con la punta tirata.", dose: { sets: 3, reps: 6 } },
        { name: "Senza mani", text: "Coscia in verticale tenuta su dai flessori dell'anca, senza mani: è la camera del calcio frontale, da sdraiato.", phase: 2 }
      ],
      martial: "È il gesto del calcio frontale da sdraiato: coscia su (la camera) e gamba che si stende fino in fondo. Più gradi qui vogliono dire un frontale più alto e una frustata che arriva tesa."
    },
    {
      id: "flessori-anca", area: "kick", name: "Flessori dell'anca, gamba dietro tesa",
      goal: "Allungare i flessori dell'anca con il ginocchio dietro steso: la gamba operata si stende sotto carico mentre l'anca si apre davanti.",
      how: "Passo lungo con l'operata dietro e tesa, ginocchio davanti poco piegato, mani su un tavolo o sui fianchi. Stringi il gluteo dietro e porti il bacino in avanti finché senti tirare davanti all'anca. In piedi, senza appoggiare il ginocchio a terra.",
      steps: [
        "Passo lungo con l'operata dietro, punta dritta in avanti; mani su un tavolo per l'equilibrio.",
        "Ginocchio dietro dritto e coscia contratta; il ginocchio davanti si piega poco, sopra il piede.",
        "Stringi il gluteo dietro e porta il pube verso l'alto: il bacino si raddrizza e tira davanti all'anca.",
        "Resta respirando, poi cambia gamba (con l'operata davanti piegala solo quanto è comodo)."
      ],
      cues: [
        "Prima il bacino, poi l'avanzamento: con il gluteo stretto bastano pochi centimetri.",
        "Busto dritto, niente schiena inarcata.",
        "Ginocchio dietro dritto: è il lavoro di estensione."
      ],
      errors: [
        { e: "Schiena inarcata", fix: "Pancia in dentro e gluteo stretto: così tira l'anca, non la schiena." },
        { e: "Ginocchio davanti oltre la punta", fix: "Allunga il passo: la piega davanti resta piccola." }
      ],
      dose: { sets: 2, work: 40, rest: 15, perSide: true },
      safety: "Si fa in piedi: niente ginocchio a terra (con il tendine rotuleo dà fastidio). Con l'operata davanti piega solo fin dove non hai dolore.",
      levels: [
        { name: "Mani sul tavolo", text: "Passo medio, mani su un tavolo, gluteo stretto." },
        { name: "Passo lungo", text: "Passo più lungo, mani sui fianchi.", dose: { sets: 3 } },
        { name: "Braccio in alto", text: "Alza il braccio dal lato della gamba dietro e inclina il busto dalla parte opposta.", dose: { sets: 3 } },
        { name: "Contrai e rilassa", text: "5 secondi spingi il piede dietro contro il pavimento, poi rilassa e porta il bacino in avanti. 4 volte per serie.", dose: { sets: 3, work: 60 }, phase: 2 }
      ],
      martial: "Flessori dell'anca lunghi lasciano salire il ginocchio nella camera senza che il bacino si chiuda, e danno ampiezza ai calci alti e alla guardia lunga. Anca aperta davanti vuol dire anche un laterale che arriva dritto."
    },
    {
      id: "slancio-frontale", area: "kick", name: "Slancio frontale lento (ap olligi)",
      goal: "Alzare la gamba tesa davanti, lenta e controllata: il quadricipite tiene il ginocchio dritto mentre i femorali si allungano. È lo stretching attivo dei calci alti.",
      how: "In piedi di fianco al muro, una mano appoggiata. Alzi la gamba tesa davanti a te in 2 secondi, più in alto che puoi senza piegare il ginocchio, tieni 1 secondo e scendi in 3. Prima l'operata, poi la sana.",
      steps: [
        "Di fianco al muro, mano sul muro, busto dritto, gamba d'appoggio dritta ma non bloccata.",
        "Contrai la coscia della gamba che sale: ginocchio dritto, punta tirata verso di te.",
        "Sali in 2 secondi più in alto che puoi senza piegare il ginocchio, tieni 1 secondo.",
        "Scendi in 3 secondi fino a terra. Tutte le ripetizioni, poi l'altra gamba."
      ],
      cues: [
        "Il ginocchio dritto vale più dell'altezza.",
        "Busto alto: non andare incontro alla gamba con la schiena.",
        "La gamba d'appoggio non si piega e il tallone resta a terra."
      ],
      errors: [
        { e: "Ginocchio che si piega in alto", fix: "Sali meno: l'altezza vera è quella a ginocchio dritto." },
        { e: "Gamba lanciata", fix: "Due secondi su e tre giù: è un sollevamento, non un calcio." }
      ],
      dose: { sets: 2, reps: 8, rest: 30, perSide: true },
      safety: "In fase 1 solo lento. Gli slanci ritmici arrivano dal livello 3, in fase 2, quando il ginocchio si stende come l'altro.",
      levels: [
        { name: "Lento all'altezza dell'anca", text: "Fino all'anca o poco sotto, mano al muro." },
        { name: "Più in alto, 3 secondi", text: "Più in alto che puoi a ginocchio dritto, 3 secondi di tenuta in cima.", dose: { sets: 3, reps: 6 } },
        { name: "Slanci controllati", text: "Slanci ritmici a ginocchio dritto, ampiezza che cresce: frena la gamba in cima e in fondo.", dose: { sets: 2, reps: 10 }, phase: 2 },
        { name: "Senza appoggio", text: "Senza mano al muro, dalla guardia: la gamba d'appoggio tiene da sola.", dose: { sets: 2, reps: 10 }, phase: 2 }
      ],
      martial: "L'ap olligi è lo stretching classico del taekwondo prima dei calci: allena l'altezza del frontale e dell'ascia, e la gamba d'appoggio impara a tenere il bacino dritto."
    },
    {
      id: "slancio-laterale", area: "kick", name: "Slancio laterale lento (yeop olligi)",
      goal: "Alzare la gamba tesa di lato, lenta: apre l'anca per il laterale e il circolare e allena il medio gluteo che tiene il ginocchio in linea.",
      how: "In piedi di fronte al muro, mani appoggiate. Alzi la gamba tesa di lato in 2 secondi con la punta in avanti (o appena verso il basso), tieni 1 secondo e scendi in 3. Busto dritto, ginocchio dritto.",
      steps: [
        "Di fronte al muro, mani appoggiate all'altezza del petto, piedi sotto le anche.",
        "Ginocchio della gamba che sale dritto, punta del piede in avanti.",
        "Alza di lato in 2 secondi, tieni 1 secondo senza piegare il busto dall'altra parte.",
        "Scendi in 3 secondi. Tutte le ripetizioni, poi l'altra gamba."
      ],
      cues: [
        "Guida il tallone: la punta non sale verso il soffitto.",
        "Busto dritto: se si piega di lato, sali meno.",
        "Il piede d'appoggio non gira."
      ],
      errors: [
        { e: "Punta del piede verso l'alto", fix: "Così lavora il flessore e non l'anca di lato: punta in avanti o appena giù." },
        { e: "Busto che si piega per salire di più", fix: "L'altezza deve venire dall'anca: sali meno e resta dritto." }
      ],
      dose: { sets: 2, reps: 8, rest: 30, perSide: true },
      safety: "Ginocchio dritto e movimento lento: il ginocchio non deve sentire torsioni. Fastidio nell'interno del ginocchio d'appoggio: sali meno.",
      levels: [
        { name: "Lento a mezza altezza", text: "Fin dove il busto resta dritto." },
        { name: "Tenuta 3 secondi", text: "Più in alto, 3 secondi in cima.", dose: { sets: 3, reps: 6 } },
        { name: "Slanci controllati", text: "Slanci laterali ritmici a ginocchio dritto, ampiezza che cresce.", dose: { sets: 2, reps: 10 }, phase: 2 },
        { name: "In guardia, senza mani", text: "Dalla guardia, senza appoggio, busto che si inclina come nel calcio laterale.", dose: { sets: 2, reps: 10 }, phase: 2 }
      ],
      martial: "Lo yeop olligi prepara il calcio laterale e il circolare: anca che si apre e gamba d'appoggio stabile. Il medio gluteo che lavora qui è lo stesso che tiene il ginocchio in linea quando calci."
    },
    {
      id: "divaricata", area: "kick", name: "Divaricata da seduto",
      goal: "Allungare adduttori e femorali con le ginocchia dritte e premute a terra: ogni contrazione è anche un esercizio di estensione.",
      how: "Seduto a gambe larghe e dritte, punte dei piedi verso il soffitto. Spingi le ginocchia verso il pavimento contraendo le cosce, poi ti pieghi in avanti con la schiena dritta: al centro e verso ogni gamba.",
      steps: [
        "Seduto a terra con la schiena al muro (o su un cuscino se il bacino si chiude), gambe aperte e dritte.",
        "Punte verso il soffitto e ginocchia premute a terra: 5 contrazioni da 5 secondi.",
        "Mani avanti, piega dalle anche con la schiena dritta, al centro, e resta respirando.",
        "Ruota il busto verso una gamba e resta, poi verso l'altra."
      ],
      cues: [
        "Ginocchia e punte guardano in alto: le gambe non ruotano in dentro.",
        "Petto avanti, non testa giù.",
        "Seduto su un cuscino il bacino si raddrizza e scendi meglio."
      ],
      errors: [
        { e: "Schiena curva", fix: "Siediti su un cuscino o un libro e piega dalle anche: lo stiramento va negli adduttori." },
        { e: "Ginocchia che si piegano", fix: "Contrai le cosce: ginocchia dritte e premute giù." }
      ],
      dose: { sets: 3, work: 45, rest: 15 },
      safety: "Fastidio nella parte interna del ginocchio: chiudi un po' le gambe. Mai allargare a scatti.",
      levels: [
        { name: "Schiena al muro", text: "Schiena al muro, gambe aperte quanto è comodo: posizione e contrazioni delle cosce." },
        { name: "Busto avanti", text: "Lontano dal muro, piega in avanti al centro." },
        { name: "Verso ogni gamba", text: "Centro, sinistra, destra: una serie ciascuno." },
        { name: "Contrai e rilassa", text: "5 secondi spingi i talloni contro il pavimento, poi rilassa e scendi un po' di più. 4 volte per serie.", dose: { sets: 3, work: 60 } }
      ],
      martial: "La divaricata misura e allena la spaccata laterale: adduttori e femorali lunghi danno altezza al laterale, al circolare e all'ascia."
    },
    /* ------------------------------------------------------------------ GAMBE */
    {
      id: "slr", area: "legs", name: "Sollevamento a gamba tesa",
      goal: "Controllo del quadricipite: alzare la gamba senza che il ginocchio si pieghi (il «ritardo di estensione»).",
      how: "Sdraiato, gamba sana piegata e operata distesa: contrai la coscia fino a stendere del tutto il ginocchio e solleva la gamba dritta fino all'altezza dell'altro ginocchio.",
      steps: [
        "Sdraiato sulla schiena, gamba sana piegata con il piede a terra.",
        "Gamba operata distesa, piede verso di te, coscia contratta: il ginocchio è dritto prima di salire.",
        "Solleva la gamba dritta fino all'altezza del ginocchio piegato, in 2 secondi.",
        "Tieni 2 secondi e scendi lento, senza appoggiare del tutto prima della ripetizione successiva."
      ],
      cues: [
        "Prima contrai, poi sollevi: mai il contrario.",
        "Se il ginocchio si piega anche di poco salendo, fermati e fai qualche contrazione in più a terra.",
        "Schiena appoggiata e pancia leggermente contratta."
      ],
      errors: [
        { e: "Ginocchio che si piega salendo", fix: "È il ritardo di estensione: torna alle contrazioni con il tallone sul rialzo e riprova alla sessione dopo." },
        { e: "Gamba lanciata in alto", fix: "Più lento: 2 secondi su, 2 fermo, 2 giù." }
      ],
      dose: { sets: 3, reps: 10, rest: 45 },
      safety: "Le linee guida MOON chiedono 20 sollevamenti senza ritardo prima di passare alle fasi successive: è anche uno dei tuoi test.",
      levels: [
        { name: "Lento", text: "2 secondi su, 2 di tenuta, 2 giù." },
        { name: "Tenuta lunga", text: "5 secondi fermo in alto.", dose: { sets: 3, reps: 8, rest: 45 } },
        { name: "Con una scarpa", text: "Scarpa al piede o 0,5 kg alla caviglia." },
        { name: "1–2 kg alla caviglia", text: "Zainetto da 1–2 kg appeso alla caviglia." }
      ],
      martial: "Alzare e tenere la gamba dritta con il quadricipite è lo stesso controllo del calcio frontale spinto (teep)."
    },
    {
      id: "sedia", area: "legs", name: "Seduto-in piedi dalla sedia",
      goal: "Rinforzare cosce e glutei piegando il ginocchio solo fin dove oggi è comodo: l'altezza della seduta decide quanto scendi.",
      how: "Ti alzi e ti risiedi su una sedia resa più alta con dei cuscini. Quando il ginocchio tollera di più, togli un cuscino: scendi un po' di più senza cambiare esercizio.",
      steps: [
        "Sedia contro il muro, con i cuscini del livello. Piedi alla larghezza delle anche, un po' indietro rispetto alle ginocchia.",
        "Busto in avanti con la schiena dritta, peso su entrambi i piedi (controlla che l'operata non si scarichi).",
        "Spingi il pavimento e alzati fino a stendere del tutto anche e ginocchia.",
        "Torna a sederti in 3 secondi, sfiorando la seduta senza lasciarti cadere."
      ],
      cues: [
        "Ginocchia in linea con le punte dei piedi: non cadono verso l'interno.",
        "Stessa spinta sulle due gambe: allo specchio il bacino non scivola verso la gamba sana.",
        "In piedi stendi del tutto il ginocchio e stringi i glutei."
      ],
      errors: [
        { e: "Peso tutto sulla gamba sana", fix: "Metti il piede della gamba sana mezzo passo più avanti: così l'operata lavora di più." },
        { e: "Seduta di colpo", fix: "Discesa in 3 secondi: la fase in discesa costruisce forza e controllo." },
        { e: "Ginocchia che entrano", fix: "Spingi le ginocchia appena verso l'esterno, come ad allargare il pavimento." }
      ],
      dose: { sets: 3, reps: 10, rest: 75 },
      safety: "Fastidio leggero (fino a 3 su 10) che passa entro il giorno dopo va bene. Dolore acuto, o ginocchio più gonfio il giorno dopo: torna al livello precedente.",
      levels: [
        { name: "Sedia + 2 cuscini", text: "Seduta alta: il ginocchio si piega poco." },
        { name: "Sedia + 1 cuscino", text: "Un cuscino solo." },
        { name: "Sedia normale", text: "La seduta di una sedia normale, circa 45 cm." },
        { name: "Sedia con manubrio", text: "Un manubrio tenuto al petto con due mani (goblet).", dose: { sets: 3, reps: "8–12", rest: 90 } },
        { name: "Manubrio, discesa lenta", text: "Manubrio al petto, discesa in 4 secondi e 1 secondo seduto senza rilassarti.", dose: { sets: 4, reps: "8–10", rest: 90 } },
        { name: "Squat goblet libero", text: "Senza sedia, fino a cosce parallele o dove arrivi senza dolore.", dose: { sets: 4, reps: "6–10", rest: 120 }, phase: 3 }
      ],
      martial: "Alzarsi forte da piegati è la spinta della guardia bassa, del cambio di livello e del rialzarsi da terra."
    },
    {
      id: "muro", area: "legs", name: "Seduta al muro",
      goal: "Forza del quadricipite in tenuta, con l'angolo che scegli tu: utile quando piegarsi in movimento dà ancora fastidio.",
      how: "Schiena al muro, scivoli giù solo di poco e resti fermo. La tenuta fa lavorare il quadricipite con poco movimento dentro il ginocchio.",
      steps: [
        "Schiena appoggiata al muro, piedi a 40–50 cm dal muro, alla larghezza delle anche.",
        "Scivola giù fino all'angolo del livello (al primo appena un quarto di squat).",
        "Peso uguale sui due piedi, ginocchia sopra le caviglie e in linea con le punte.",
        "Tieni il tempo respirando, poi risali scivolando."
      ],
      cues: [
        "Le ginocchia non superano le punte: se succede, allontana i piedi dal muro.",
        "Spingi con i talloni.",
        "Il bruciore nella coscia va bene; il dolore dentro il ginocchio no."
      ],
      errors: [
        { e: "Scendere di più per fare più fatica", fix: "Resta all'angolo del livello: la fatica arriva con il tempo, non con la profondità." },
        { e: "Mani sulle cosce", fix: "Braccia incrociate al petto o lungo il muro." }
      ],
      dose: { sets: 4, work: 30, rest: 40 },
      safety: "Se a un angolo senti dolore davanti al ginocchio, risali di qualche centimetro: l'angolo giusto è quello senza dolore.",
      levels: [
        { name: "Quarto di squat, 20 s", text: "Appena piegato (circa 30°).", dose: { sets: 4, work: 20, rest: 40 } },
        { name: "Quarto di squat, 30 s", text: "Circa 30°, 30 secondi." },
        { name: "Mezzo squat, 30 s", text: "Circa 45–60°.", dose: { sets: 4, work: 30, rest: 45 } },
        { name: "Mezzo squat, 45 s", text: "Circa 60°, 45 secondi.", dose: { sets: 4, work: 45, rest: 60 } },
        { name: "Sbilanciato sull'operata", text: "Circa 60°, il piede sano più avanti e leggero: il peso va sull'operata.", dose: { sets: 4, work: 30, rest: 60 } }
      ],
      martial: "La guardia è una piccola seduta al muro che dura tutto il round: gambe che reggono stanche vogliono dire spostamenti puliti fino alla fine."
    },
    {
      id: "ponte", area: "legs", name: "Ponte per glutei",
      goal: "Glutei e flessori forti: proteggono il ginocchio quando atterri e quando giri.",
      how: "Sdraiato con i piedi a terra, sollevi il bacino stringendo i glutei. Più lontani i piedi, meno si piega il ginocchio.",
      steps: [
        "Sdraiato sulla schiena, piedi a terra alla larghezza delle anche; al primo livello i piedi sono lontani dal sedere.",
        "Stringi la pancia, spingi con i talloni e solleva il bacino fino alla linea spalle-anche-ginocchia.",
        "Tieni 2 secondi stringendo i glutei.",
        "Scendi in 2 secondi."
      ],
      cues: [
        "Spingi con i talloni, non con le punte.",
        "Costole giù: non inarcare la schiena per salire di più.",
        "Le ginocchia non si aprono e non si chiudono."
      ],
      errors: [
        { e: "Crampo dietro la coscia", fix: "Avvicina un po' i piedi al sedere e spingi di più con i glutei." },
        { e: "Schiena inarcata in alto", fix: "Sali solo fino alla linea dritta, con la pancia contratta." }
      ],
      dose: { sets: 3, reps: 12, rest: 60 },
      levels: [
        { name: "Piedi lontani", text: "Ginocchia piegate poco." },
        { name: "Ponte classico", text: "Piedi a circa 30 cm dal sedere." },
        { name: "Su una gamba", text: "Una gamba sola, l'altra tesa in alto: prima l'operata.", dose: { sets: 3, reps: "8–12", rest: 60, perSide: true } },
        { name: "Una gamba con manubrio", text: "Manubrio appoggiato sul bacino e tenuto con le mani.", dose: { sets: 3, reps: "8–12", rest: 75, perSide: true } }
      ],
      martial: "I glutei sono il motore di ginocchiate, cambi di livello e della spinta del bacino quando esci da sotto a terra."
    },
    {
      id: "polpacci", area: "legs", name: "Polpacci in piedi",
      goal: "Polpacci forti per camminare, correre e saltare: assorbono gli atterraggi prima del ginocchio.",
      how: "In piedi sali sulle punte e scendi lento. Il ginocchio resta dritto: va bene anche quando piegarti dà fastidio.",
      steps: [
        "In piedi vicino al muro, una mano appoggiata solo per l'equilibrio.",
        "Sali sulle punte più in alto che puoi in 1 secondo.",
        "Tieni 1 secondo in cima.",
        "Scendi in 3 secondi fino al tallone a terra."
      ],
      cues: [
        "Peso sull'alluce e sul secondo dito, non sul bordo esterno del piede.",
        "Ginocchio dritto ma non bloccato di colpo.",
        "Su una gamba comincia sempre dall'operata."
      ],
      errors: [
        { e: "Rimbalzo veloce", fix: "Discesa in 3 secondi." },
        { e: "Mezza altezza", fix: "Sali fino in cima: l'ultima parte è quella che conta." }
      ],
      dose: { sets: 3, reps: 15, rest: 45 },
      levels: [
        { name: "Due gambe", text: "Due piedi, mano al muro." },
        { name: "Una gamba", text: "Un piede alla volta, mano al muro.", dose: { sets: 3, reps: "10–15", rest: 45, perSide: true } },
        { name: "Una gamba con manubrio", text: "Manubrio nella mano dalla parte della gamba che lavora.", dose: { sets: 3, reps: "10–15", rest: 60, perSide: true } },
        { name: "Dal gradino", text: "Avampiede sul bordo di un gradino, il tallone scende sotto il gradino. Con manubrio.", dose: { sets: 4, reps: "8–12", rest: 60, perSide: true } }
      ],
      martial: "Si combatte sugli avampiedi: polpacci resistenti tengono il ritmo delle gambe per tutti i round."
    },
    {
      id: "abduzione", area: "legs", name: "Abduzione d'anca su un fianco",
      goal: "Medio gluteo forte: tiene il ginocchio in linea e il bacino dritto quando stai su una gamba.",
      how: "Sdraiato su un fianco, gamba di sopra dritta: la sollevi leggermente indietro con la punta del piede in avanti.",
      steps: [
        "Sdraiato sul fianco, gamba di sotto piegata per stabilità, gamba di sopra dritta e un po' indietro rispetto al busto.",
        "Punta del piede in avanti o appena verso il basso, mai verso il soffitto.",
        "Solleva la gamba di 30–40 cm in 2 secondi e tieni 2 secondi.",
        "Scendi lento. Poi girati e fai l'altro lato."
      ],
      cues: [
        "Senti il lavoro sul lato del sedere, non davanti all'anca.",
        "Bacino fermo: non rotolare indietro.",
        "Meglio poca altezza fatta bene."
      ],
      errors: [
        { e: "Punta verso il soffitto", fix: "Così lavora il flessore dell'anca: ruota la punta in avanti." },
        { e: "Gamba portata in avanti", fix: "Tienila un po' indietro, in linea con il busto." }
      ],
      dose: { sets: 3, reps: 12, rest: 45, perSide: true },
      levels: [
        { name: "Senza peso", text: "Solo la gamba." },
        { name: "Tenuta in alto", text: "5 secondi fermo in alto.", dose: { sets: 3, reps: 8, rest: 45, perSide: true } },
        { name: "Con manubrio", text: "Manubrio leggero appoggiato sulla coscia, tenuto con la mano." },
        { name: "In piedi sull'operata", text: "In piedi sull'operata con una mano al muro: sollevi la gamba sana di lato tenendo il bacino dritto. Lavora l'anca della gamba d'appoggio." }
      ],
      martial: "È il muscolo che tiene dritta la gamba d'appoggio quando calci: senza, il ginocchio cade verso l'interno."
    },
    {
      id: "equilibrio", area: "legs", name: "Equilibrio su una gamba",
      goal: "Riallenare l'equilibrio: dopo l'intervento il ginocchio «sente» peggio la sua posizione e va riprogrammato.",
      how: "In piedi su una gamba, ginocchio appena sbloccato, per il tempo indicato. Ai livelli alti aggiungi occhi chiusi, un cuscino o i pugni.",
      steps: [
        "In piedi vicino a un muro o a una sedia, per sicurezza.",
        "Solleva la gamba sana: stai sull'operata con il ginocchio morbido, non bloccato.",
        "Bacino dritto, sguardo avanti, piede «a tripode»: tallone, base dell'alluce e base del mignolo.",
        "Tieni il tempo, poi cambia gamba."
      ],
      cues: [
        "Le piccole correzioni della caviglia sono il lavoro: non irrigidirti.",
        "Il ginocchio resta sopra il piede, non scivola verso l'interno.",
        "Confronta i lati: l'operata deve arrivare come la sana."
      ],
      errors: [
        { e: "Ginocchio bloccato all'indietro", fix: "Sbloccalo di pochi gradi: così lavorano i muscoli e non i legamenti." },
        { e: "Anca che sale dalla parte della gamba sollevata", fix: "Bacino orizzontale, come se avessi un bicchiere sulle anche." }
      ],
      dose: { sets: 3, work: 30, rest: 15, perSide: true },
      levels: [
        { name: "Occhi aperti", text: "30 secondi per lato, mano vicina al muro." },
        { name: "Occhi chiusi", text: "Occhi chiusi, vicino al muro." },
        { name: "Su un cuscino", text: "In piedi su un cuscino piegato, occhi aperti." },
        { name: "Con i pugni", text: "Sull'operata, in guardia: jab e diretti lenti per 30 secondi senza perdere l'equilibrio." },
        { name: "Cuscino e pugni", text: "Sul cuscino, in guardia: combinazioni jab, diretto, gancio lente." }
      ],
      martial: "Ogni calcio è equilibrio su una gamba e ogni spinta subita lo mette alla prova: questo esercizio è già tecnica."
    },
    {
      id: "step-up", area: "legs", name: "Salita sul gradino",
      goal: "Forza in salita per la gamba operata: insegna al quadricipite a spingere da piegato.",
      how: "Appoggi il piede dell'operata sul gradino e sali spingendo con quella gamba, senza aiutarti con il piede rimasto a terra.",
      steps: [
        "Davanti a un gradino stabile, una mano al corrimano o al muro se serve.",
        "Piede dell'operata tutto sul gradino.",
        "Porta il peso in avanti sopra il piede e sali stendendo del tutto il ginocchio; l'altro piede arriva sul gradino senza spingere.",
        "Scendi lento con la gamba sana, controllando con l'operata."
      ],
      cues: [
        "Il piede a terra non spinge: alza le dita di quel piede per non barare.",
        "Ginocchio in linea con il secondo dito.",
        "In cima stendi tutto: anca e ginocchio."
      ],
      errors: [
        { e: "Spinta con il piede a terra", fix: "Alza le dita del piede a terra: fa solo da appoggio." },
        { e: "Ginocchio che cade verso l'interno", fix: "Gradino più basso finché resta in linea." }
      ],
      dose: { sets: 3, reps: 10, rest: 60, perSide: true },
      levels: [
        { name: "Gradino 10–15 cm", text: "Un gradino normale di casa." },
        { name: "Gradino 20 cm", text: "Un gradino alto, o un gradino con due libri spessi sopra." },
        { name: "Con manubri", text: "Gradino da 20 cm, un manubrio per mano.", dose: { sets: 3, reps: "8–12", rest: 75, perSide: true } },
        { name: "Gradino 30 cm con manubri", text: "Uno sgabello stabile o due gradini.", dose: { sets: 4, reps: "8–10", rest: 90, perSide: true } }
      ],
      martial: "Salire forte su una gamba è la spinta che lancia il ginocchio in avanti nella ginocchiata e che ti rialza da una caduta."
    },
    {
      id: "split-squat", area: "legs", name: "Affondo statico",
      goal: "Forza di ogni gamba separata, con la profondità che controlli tu.",
      how: "Un piede avanti e uno indietro, fermi a terra: scendi in verticale piegando le due ginocchia e risali. All'inizio scendi poco.",
      steps: [
        "Passo lungo: piede dell'operata avanti, l'altro indietro sull'avampiede. Una mano su una sedia per l'equilibrio.",
        "Busto dritto, scendi in verticale: il ginocchio dietro va verso il pavimento.",
        "Scendi solo fino alla profondità del livello, senza dolore.",
        "Risali spingendo con il tallone del piede davanti."
      ],
      cues: [
        "Ginocchio davanti sopra il piede, in linea con il secondo dito.",
        "Il peso è soprattutto sul piede davanti.",
        "Prima tutte le ripetizioni con l'operata davanti, poi l'altra."
      ],
      errors: [
        { e: "Passo troppo corto", fix: "Il ginocchio davanti scappa oltre le punte: allunga il passo." },
        { e: "Ginocchio dietro che sbatte a terra", fix: "Fermati a un palmo dal pavimento; se in ginocchio fa male, metti un cuscino sotto." }
      ],
      dose: { sets: 3, reps: 10, rest: 75, perSide: true },
      levels: [
        { name: "Discesa breve", text: "Scendi di 10–15 cm." },
        { name: "Discesa a metà", text: "Il ginocchio dietro a metà strada dal pavimento." },
        { name: "Discesa completa", text: "Il ginocchio dietro a un palmo da terra." },
        { name: "Con manubri", text: "Discesa completa con un manubrio per mano.", dose: { sets: 3, reps: "8–12", rest: 90, perSide: true } },
        { name: "Piede dietro sulla sedia", text: "Affondo bulgaro: piede dietro su una sedia, discesa fin dove controlli.", dose: { sets: 3, reps: "6–10", rest: 90, perSide: true }, phase: 3 }
      ],
      martial: "La guardia è un affondo corto: forza e controllo qui vogliono dire spostamenti esplosivi senza perdere la posizione."
    },
    {
      id: "stacco-rumeno", area: "legs", name: "Stacco rumeno con manubri",
      goal: "Flessori e glutei forti con il ginocchio quasi dritto: catena posteriore senza piegarsi sulle ginocchia.",
      how: "In piedi con i manubri e le ginocchia appena sbloccate: porti il bacino indietro e scendi con la schiena dritta finché senti tirare dietro le cosce, poi risali stringendo i glutei.",
      steps: [
        "In piedi, piedi alla larghezza delle anche, un manubrio per mano davanti alle cosce.",
        "Ginocchia sbloccate di pochi gradi e ferme così per tutto l'esercizio.",
        "Spingi il sedere indietro come per chiudere una porta: il busto si inclina, i manubri scivolano lungo le cosce.",
        "Scendi fino a metà tibia, o finché la schiena resta dritta, poi risali spingendo il bacino in avanti."
      ],
      cues: [
        "Schiena dritta e petto aperto, sguardo un paio di metri avanti.",
        "Il movimento è dell'anca, non del ginocchio.",
        "I manubri restano vicini alle gambe."
      ],
      errors: [
        { e: "Schiena tonda", fix: "Scendi meno: ti fermi dove la schiena resta dritta." },
        { e: "Ginocchia che si piegano tanto", fix: "Così diventa uno squat: ginocchia quasi ferme, sedere indietro." }
      ],
      dose: { sets: 3, reps: 10, rest: 75 },
      safety: "Se il legamento è stato fatto con il tendine dei flessori, questi muscoli recuperano più lentamente: sali di peso con calma e fermati se senti tirare dove è stato preso il tendine.",
      levels: [
        { name: "Manubri leggeri", text: "Per imparare il movimento." },
        { name: "Manubri pesanti", text: "Il peso più alto con cui la schiena resta dritta.", dose: { sets: 4, reps: "8–12", rest: 90 } },
        { name: "Una gamba con appoggio", text: "Su una gamba (prima l'operata), mano libera su una sedia, manubrio nell'altra.", dose: { sets: 3, reps: "8–10", rest: 75, perSide: true } },
        { name: "Una gamba libero", text: "Senza appoggio, manubrio nella mano opposta alla gamba d'appoggio.", dose: { sets: 3, reps: "8–10", rest: 75, perSide: true } }
      ],
      martial: "Una catena posteriore forte dà potenza a ginocchiate, calci e prese, e protegge il ginocchio: i flessori lavorano insieme al legamento."
    },
    {
      id: "estensione-seduto", area: "legs", name: "Estensione della gamba da seduto",
      goal: "Il rinforzo più diretto del quadricipite: dopo il crociato è il muscolo che resta più debole, e la sua forza decide il ritorno a combattere.",
      how: "Seduto su una sedia o sul bordo del letto con un peso alla caviglia (uno zaino appeso), stendi la gamba fino a dritta, tieni e scendi lento.",
      steps: [
        "Seduto in fondo alla sedia, schiena dritta, mani ai lati della seduta.",
        "Zaino appeso alla caviglia dell'operata (o una scarpa, ai primi livelli).",
        "Stendi il ginocchio fino a dritto in 2 secondi e tieni 2 secondi contraendo forte la coscia.",
        "Scendi in 3 secondi fino a circa 90°."
      ],
      cues: [
        "Arriva dritto del tutto: gli ultimi gradi sono quelli che mancano.",
        "Si muove solo il ginocchio: la coscia resta appoggiata.",
        "Prima l'operata, poi la sana; all'operata puoi aggiungere una serie."
      ],
      errors: [
        { e: "Slancio", fix: "Conta: 2 su, 2 fermo, 3 giù." },
        { e: "Sedere che si alza dalla sedia", fix: "Troppo peso: togli qualcosa dallo zaino." }
      ],
      dose: { sets: 3, reps: 12, rest: 60, perSide: true },
      safety: "Le linee guida MOON fanno partire questo esercizio dalla 6ª settimana con arco limitato e lo aprono a tutto l'arco più avanti; una revisione degli studi (Perriman 2018) non ha trovato più lassità del legamento con la catena aperta che con la catena chiusa. Dolore davanti alla rotula: riduci il peso e per qualche sessione muoviti tra 90° e 45°.",
      levels: [
        { name: "Senza peso", text: "Solo la gamba." },
        { name: "Scarpa o 1 kg", text: "Una scarpa o 1 kg alla caviglia." },
        { name: "Zaino 2–3 kg", text: "Zaino con bottiglie appeso alla caviglia.", dose: { sets: 3, reps: "10–15", rest: 60, perSide: true } },
        { name: "Zaino 4–5 kg", text: "Zaino più pieno; una serie in più per l'operata.", dose: { sets: 4, reps: "8–12", rest: 75, perSide: true } },
        { name: "Zaino 6 kg e oltre", text: "Il peso più alto con cui arrivi dritto, discesa in 4 secondi.", dose: { sets: 4, reps: "8–10", rest: 90, perSide: true } }
      ],
      martial: "È il gesto del calcio frontale e della frustata del circolare: un quadricipite forte vuol dire un calcio veloce."
    },
    {
      id: "curl-scivolato", area: "legs", name: "Curl femorale scivolato",
      goal: "Flessori forti e resistenti: aiutano il legamento a frenare spinte e torsioni.",
      how: "Sdraiato con i talloni su un asciugamano su un pavimento liscio (o in calzini), sollevi il bacino e fai scivolare i talloni avanti e indietro.",
      steps: [
        "Sdraiato, talloni sull'asciugamano (o calzini su parquet o piastrelle), ginocchia piegate.",
        "Solleva il bacino come nel ponte.",
        "Fai scivolare i talloni in avanti in 3 secondi fino a gambe quasi dritte, con il bacino sempre su.",
        "Riportali indietro piegando le ginocchia, oppure (al primo livello) abbassa il bacino e ricomincia."
      ],
      cues: [
        "Bacino alto per tutta la ripetizione.",
        "Lento all'andata: è lì che lavori di più.",
        "Se crampa dietro la coscia, fermati, allunga e riprendi con meno ripetizioni."
      ],
      errors: [
        { e: "Bacino che cade", fix: "Scivola meno lontano." },
        { e: "Movimento veloce", fix: "3 secondi all'andata, sempre." }
      ],
      dose: { sets: 3, reps: 8, rest: 75 },
      safety: "Con l'innesto dai flessori sali di livello solo se non senti tirare dove è stato preso il tendine.",
      levels: [
        { name: "Solo andata", text: "Scivoli fuori lento, poi abbassi il bacino e riporti i talloni senza carico." },
        { name: "Andata e ritorno", text: "Andata e ritorno con il bacino sempre su." },
        { name: "Una gamba all'andata", text: "Andata su una gamba sola, ritorno con due.", dose: { sets: 3, reps: 6, rest: 90, perSide: true } },
        { name: "Una gamba completo", text: "Andata e ritorno su una gamba.", dose: { sets: 3, reps: "6–8", rest: 90, perSide: true } }
      ],
      martial: "I flessori chiudono le gambe nelle prese a terra (guardia, triangolo) e frenano la gamba dopo il calcio."
    },
    {
      id: "step-down", area: "legs", name: "Discesa dal gradino",
      goal: "Controllo in discesa: il ginocchio impara a piegarsi sotto carico restando in linea. È anche uno dei test.",
      how: "In piedi sul gradino con l'operata, abbassi lentamente l'altro piede finché il tallone sfiora il pavimento, poi risali.",
      steps: [
        "In piedi di lato sul bordo di un gradino, sull'operata. Una mano al muro se serve.",
        "L'altra gamba è sospesa nel vuoto, dritta.",
        "Piega l'operata in 3 secondi finché il tallone libero sfiora il pavimento.",
        "Risali stendendo del tutto il ginocchio."
      ],
      cues: [
        "Ginocchio sopra il secondo dito per tutta la discesa: filmati da davanti.",
        "Bacino orizzontale: l'anca della gamba libera non cade.",
        "Busto leggermente in avanti."
      ],
      errors: [
        { e: "Ginocchio che entra", fix: "Gradino più basso, discesa più lenta, ginocchio spinto verso il mignolo." },
        { e: "Tallone che si appoggia per riposare", fix: "Sfiora soltanto." }
      ],
      dose: { sets: 3, reps: 8, rest: 60, perSide: true },
      levels: [
        { name: "Gradino 10 cm, di lato", text: "Gradino basso, di lato." },
        { name: "Gradino 15–20 cm, di lato", text: "Gradino normale, di lato." },
        { name: "Gradino 20 cm, in avanti", text: "Ti abbassi in avanti: più difficile per il ginocchio.", dose: { sets: 3, reps: 8, rest: 75, perSide: true } },
        { name: "Con manubri", text: "In avanti, un manubrio per mano.", dose: { sets: 3, reps: 8, rest: 90, perSide: true } }
      ],
      martial: "Ogni atterraggio, cambio di livello e frenata è una discesa su una gamba: qui impari a farla con il ginocchio in linea."
    },
    {
      id: "stella", area: "legs", name: "Raggiungi la stella",
      goal: "Equilibrio dinamico: stai sull'operata e allunghi l'altra gamba in tre direzioni, come quando reagisci a una spinta.",
      how: "In equilibrio sull'operata, tocchi il pavimento con la punta dell'altro piede davanti, dietro a destra e dietro a sinistra, il più lontano possibile senza appoggiarti.",
      steps: [
        "In piedi sull'operata, mani sui fianchi.",
        "Piega il ginocchio d'appoggio e allunga l'altro piede davanti: tocco leggero e ritorno.",
        "Poi in diagonale dietro verso l'esterno, poi in diagonale dietro verso l'interno.",
        "Ogni giro delle tre direzioni è una ripetizione."
      ],
      cues: [
        "Tocco leggerissimo: il peso resta sulla gamba d'appoggio.",
        "Ginocchio d'appoggio sopra il piede.",
        "Segna le distanze con lo scotch e prova a superarle di settimana in settimana."
      ],
      errors: [
        { e: "Il piede libero si appoggia", fix: "Accorcia la distanza: deve essere un tocco, non un passo." },
        { e: "Tallone d'appoggio che si alza", fix: "Tutto il piede resta giù." }
      ],
      dose: { sets: 3, reps: 5, rest: 45, perSide: true },
      levels: [
        { name: "Vicino", text: "Distanze corte, vicino al muro." },
        { name: "Lontano", text: "Più lontano che puoi senza appoggiarti." },
        { name: "Lontano e lento", text: "3 secondi per andare e 3 per tornare." },
        { name: "Con un manubrio", text: "Manubrio leggero nella mano dalla parte della gamba libera." }
      ],
      martial: "Una spinta, un calcio parato, un passo sbagliato: il ginocchio deve tenere in tutte le direzioni."
    },
    {
      id: "pogo", area: "legs", name: "Saltelli a piedi uniti", impact: true,
      goal: "Riabituare il ginocchio all'impatto con salti piccoli e veloci, prima su due piedi.",
      how: "Saltelli bassi e rapidi sugli avampiedi, ginocchia quasi dritte: lavorano caviglie e polpacci, il ginocchio assorbe poco.",
      steps: [
        "In piedi, piedi alla larghezza delle anche, braccia rilassate.",
        "Saltelli di pochi centimetri restando sugli avampiedi.",
        "Contatto con il suolo breve e silenzioso.",
        "Fermati appena perdi ritmo o leggerezza."
      ],
      cues: [
        "Atterraggio silenzioso: il rumore è il segno che il ginocchio prende il colpo.",
        "Ginocchia in linea, mai verso l'interno.",
        "Stesso peso sui due piedi."
      ],
      errors: [
        { e: "Salti alti", fix: "Bassi e veloci: qui conta il ritmo, non l'altezza." },
        { e: "Atterraggio sui talloni", fix: "Resta sugli avampiedi." }
      ],
      dose: { sets: 4, work: 20, rest: 40 },
      safety: "Solo con estensione completa, niente gonfiore e i criteri della fase 3. Se il giorno dopo il ginocchio è più gonfio, torna alla fase precedente per una settimana.",
      levels: [
        { name: "Sul posto", text: "20 secondi sul posto." },
        { name: "Ritmo corda", text: "Come con la corda, 30 secondi.", dose: { sets: 4, work: 30, rest: 40 } },
        { name: "Avanti e indietro", text: "Piccoli salti avanti e indietro su una linea." },
        { name: "Di lato", text: "Piccoli salti a destra e a sinistra su una linea." }
      ],
      martial: "Il saltello della corda e del pugile: gambe elastiche per entrare e uscire dalla distanza."
    },
    {
      id: "atterraggio", area: "legs", name: "Atterraggio controllato", impact: true,
      goal: "Imparare ad atterrare con le ginocchia in linea: il crociato si rompe spesso atterrando con il ginocchio che cade verso l'interno.",
      how: "Piccolo salto, o discesa da un gradino, e atterraggio fermo e morbido su due piedi: tieni la posizione 2 secondi.",
      steps: [
        "In piedi su un gradino basso (o a terra, per il salto sul posto).",
        "Scendi o salta e atterra sugli avampiedi e poi sui talloni, piegando anche e ginocchia insieme.",
        "Ginocchia sopra le punte, larghe come le anche, petto in avanti.",
        "Resta fermo 2 secondi senza oscillare, poi risali."
      ],
      cues: [
        "Atterra in silenzio.",
        "Ginocchia mai verso l'interno: la prima volta filmati da davanti.",
        "Sedere indietro, non solo ginocchia avanti."
      ],
      errors: [
        { e: "Atterraggio a gambe dritte", fix: "Piega anche e ginocchia mentre tocchi: ammortizza." },
        { e: "Ginocchia che si avvicinano", fix: "Altezza più bassa e ginocchia spinte verso l'esterno." }
      ],
      dose: { sets: 3, reps: 6, rest: 60 },
      safety: "Solo dalla fase 3. Su una gamba solo quando i test di forza sono vicini al 90% dell'altra gamba.",
      levels: [
        { name: "Saltello sul posto", text: "Piccolo salto e atterraggio fermo." },
        { name: "Dal gradino", text: "Scendi da un gradino di 15 cm e atterri fermo." },
        { name: "Salto e fermo", text: "Salto in alto a metà forza e atterraggio fermo." },
        { name: "Su una gamba", text: "Saltello su una gamba e atterraggio fermo.", phase: 4 }
      ],
      martial: "Atterrare dopo un salto, una schivata o un calcio senza che il ginocchio crolli: è la protezione migliore del legamento nuovo."
    },
    {
      id: "corsa", area: "legs", name: "Corsa a intervalli", impact: true, belt: true, outdoor: true,
      goal: "Tornare a correre in linea retta, con progressione e senza gonfiore.",
      how: "Sul tapis roulant (o su terreno piano) alterni corsa leggera e camminata. Il nastro tiene la velocità costante e l'1% di pendenza rende la corsa simile a quella all'aperto. Sali di livello solo se il giorno dopo il ginocchio è come prima.",
      steps: [
        "5 minuti di camminata veloce, pendenza 1%, per scaldarti.",
        "Corsa leggera (riesci a parlare) per il tempo del livello, poi camminata per il recupero: cambi velocità con i tasti, restando sul nastro.",
        "Passi corti e frequenti, piede che appoggia sotto il bacino e non davanti.",
        "Alla fine 3 minuti di camminata lenta. Il giorno dopo controlla gonfiore ed estensione prima di salire di livello."
      ],
      cues: [
        "In piano o in leggera salita: mai in discesa e niente cambi di direzione.",
        "Passo corto e frequente.",
        "Ritmo da conversazione: di solito 7–9 km/h, ma decide il fiato."
      ],
      errors: [
        { e: "Correre zoppicando", fix: "Se il passo non è simmetrico, torna alla camminata e al livello prima." },
        { e: "Saltare i livelli", fix: "Un livello alla volta, con almeno un giorno di riposo tra due corse." },
        { e: "Salire sul nastro già veloce", fix: "Resta sul nastro e cambia velocità un tasto alla volta: il tapis accelera da solo in pochi secondi." }
      ],
      dose: { sets: 8, work: 60, rest: 60 },
      safety: "Le linee guida MOON fanno iniziare la corsa in linea retta quando cammini e saltelli senza dolore né gonfiore. Mai prima del terzo mese. Sul tapis, clip della chiave di sicurezza sempre agganciata.",
      levels: [
        { name: "1 corsa, 1 cammino", text: "8 volte 1 minuto di corsa e 1 di camminata.", tm: { kmh: [7, 8.5], inc: 1, rest: { kmh: 5 } } },
        { name: "2 corsa, 1 cammino", text: "6 volte.", dose: { sets: 6, work: 120, rest: 60 }, tm: { kmh: [7, 8.5], inc: 1, rest: { kmh: 5 } } },
        { name: "4 corsa, 1 cammino", text: "4 volte.", dose: { sets: 4, work: 240, rest: 60 }, tm: { kmh: [7, 8.5], inc: 1, rest: { kmh: 5 } } },
        { name: "10 minuti continui", text: "2 volte 10 minuti con 2 minuti di camminata.", dose: { sets: 2, work: 600, rest: 120 }, tm: { kmh: [7.5, 9], inc: 1, rest: { kmh: 5 } } },
        { name: "20 minuti continui", text: "Un unico blocco.", dose: { sets: 1, work: 1200 }, tm: { kmh: [7.5, 9.5], inc: 1 } }
      ],
      martial: "Il fiato dei round si costruisce qui: chi corre 20 minuti tranquillo regge i round di allenamento."
    },
    {
      id: "agilita", area: "legs", name: "Cambi di direzione", impact: true,
      goal: "Rieducare frenate, cambi di direzione e pivot, dal lento al veloce.",
      how: "Percorsi a otto, passi laterali e cambi di direzione a velocità crescente: 50%, poi 75%, poi piena.",
      steps: [
        "Due oggetti a 5 metri: corsa a otto intorno a loro.",
        "Passi laterali scivolati per 5 metri e ritorno.",
        "Corsa avanti, frenata in due tempi, ritorno indietro.",
        "Velocità secondo il livello."
      ],
      cues: [
        "Frena abbassando il bacino, con il ginocchio sopra il piede.",
        "Nei cambi di direzione il piede gira insieme al corpo: non piantare il piede per girarci sopra.",
        "Velocità piena solo dopo settimane senza fastidi a velocità ridotta."
      ],
      errors: [
        { e: "Piede piantato e busto che gira", fix: "È il movimento tipico della rottura del crociato: gira sull'avampiede, a piccoli passi." },
        { e: "Ginocchio verso l'interno in frenata", fix: "Velocità più bassa, ginocchio sopra il piede." }
      ],
      dose: { sets: 6, work: 20, rest: 60 },
      safety: "Le linee guida MOON portano i cambi di direzione dal 50–75% alla velocità piena solo con i test su una gamba all'85% dell'altra; nello studio di Grindem (2016) tornare agli sport con pivot dopo il nono mese e con forza simmetrica voleva dire molte meno nuove lesioni.",
      levels: [
        { name: "50% della velocità", text: "Lento e preciso." },
        { name: "75% della velocità", text: "Più veloce, stesso controllo." },
        { name: "Piena velocità", text: "Solo con l'ok del chirurgo e i test simmetrici.", minMonths: 9 }
      ],
      martial: "Uscire di lato, girare intorno all'avversario, cambiare angolo: il gioco di gambe vero è fatto di cambi di direzione."
    },
    {
      id: "salto-una-gamba", area: "legs", name: "Saltelli su una gamba", impact: true,
      goal: "L'ultimo gradino prima del ritorno al combattimento: impatto e controllo su una gamba sola.",
      how: "Saltelli su una gamba sul posto, poi avanti e di lato, con atterraggio morbido.",
      steps: [
        "Sull'operata, mani ai fianchi.",
        "Saltello basso e atterraggio morbido sull'avampiede.",
        "Ginocchio sopra il piede a ogni atterraggio.",
        "Confronta con la gamba sana: stessa altezza, stesso controllo."
      ],
      cues: [
        "Silenzio all'atterraggio.",
        "Bacino dritto.",
        "Fermati quando l'atterraggio diventa rumoroso o storto."
      ],
      errors: [
        { e: "Ginocchio che entra all'atterraggio", fix: "Torna ai salti su due piedi per una settimana." },
        { e: "Atterraggio rigido", fix: "Ammortizza piegando caviglia, ginocchio e anca insieme." }
      ],
      dose: { sets: 3, reps: 10, rest: 60, perSide: true },
      safety: "Solo quando i test su una gamba sono almeno al 90% dell'altra gamba.",
      levels: [
        { name: "Sul posto", text: "10 saltelli bassi." },
        { name: "Avanti e indietro", text: "Su una linea." },
        { name: "Di lato", text: "A destra e a sinistra di una linea." },
        { name: "Tre salti e fermo", text: "Tre salti in avanti e atterraggio fermo per 2 secondi.", dose: { sets: 3, reps: 4, rest: 75, perSide: true } }
      ],
      martial: "Saltelli su una gamba vogliono dire calci in serie e spostamenti esplosivi senza paura."
    },

    /* ------------------------------------------------------------------ RISCALDAMENTO
     * All'inizio di ogni sessione, dopo la camminata sul tapis: movimenti continui (dinamici),
     * non allungamenti tenuti (Behm 2016). Tre blocchi annunciati dal timer.
     */
    {
      id: "risc-anche", area: "warm", name: "Mobilità di anche e ginocchia",
      goal: "Scaldare anche, ginocchia e caviglie prima delle gambe: il ginocchio operato parte morbido e il corpo è pronto ai carichi.",
      how: "In piedi, con una mano al telaio dell'Unica o al muro: tre blocchi da 40 secondi annunciati dal timer, con movimenti continui e senza fermarti in allungamento.",
      steps: [
        "Cerchi d'anca: mani sui fianchi, il bacino disegna cerchi larghi, metà tempo per verso.",
        "Oscillazioni della gamba avanti e indietro tenendoti al telaio: piccole all'inizio, poi più ampie, senza scatti. Poi l'altra gamba.",
        "Mezzi piegamenti: scendi di un quarto e risali, ginocchia sopra le punte; alla fine sulle punte e sui talloni.",
        "Passa subito al primo esercizio, finché il corpo è caldo."
      ],
      cues: [
        "Movimenti continui: niente posizioni tenute.",
        "Ampiezza che cresce a ogni giro.",
        "Il ginocchio operato non deve fare male: se pizzica, movimento più piccolo."
      ],
      errors: [
        { e: "Oscillazioni a scatti", fix: "La gamba va e viene come un pendolo, controllata." },
        { e: "Piegamenti troppo profondi", fix: "Solo un quarto: è riscaldamento, non forza." }
      ],
      dose: { sets: 3, work: 40, rest: 5, tasks: ["Cerchi d'anca", "Oscillazioni della gamba avanti e indietro", "Mezzi piegamenti, punte e talloni"] },
      levels: [
        { name: "Piccolo e lento", text: "Ampiezza ridotta, sempre con la mano al telaio." },
        { name: "Ampio", text: "Oscillazioni più ampie e ritmo più svelto.", dose: { sets: 3, work: 50, rest: 5 } },
        { name: "Ampio senza mano", text: "Oscillazioni in equilibrio libero, se il ginocchio è stabile.", dose: { sets: 3, work: 50, rest: 5 }, phase: 2 }
      ],
      martial: "Anche libere e ginocchia calde: è il riscaldamento di ogni lezione prima dei calci veri."
    },
    {
      id: "risc-braccia", area: "warm", name: "Mobilità di spalle e braccia",
      goal: "Spalle, gomiti e polsi caldi prima di spingere e tirare: più forza dalle prime serie e meno fastidi alla spalla.",
      how: "In piedi, tre blocchi da 40 secondi annunciati dal timer: cerchi delle braccia, aperture e incroci davanti al petto, polsi e gomiti.",
      steps: [
        "Cerchi delle braccia tese: metà tempo in avanti e metà indietro, da piccoli a grandi.",
        "Aperture e incroci: braccia aperte a croce, poi incrociate davanti al petto, a ritmo.",
        "Rotazioni di polsi e gomiti, spalle che salgono e scendono.",
        "Prima del primo esercizio fai una serie di prova con il carico più basso del pacco."
      ],
      cues: [
        "Ampiezza che cresce piano, senza scatti.",
        "Spalle basse nei cerchi.",
        "La serie di prova è leggera: deve solo scaldare."
      ],
      errors: [
        { e: "Cerchi grandi da subito", fix: "Parti piccolo: la spalla si scalda in un minuto." },
        { e: "Saltare la serie di prova", fix: "10 ripetizioni leggere preparano il movimento esatto che viene dopo." }
      ],
      dose: { sets: 3, work: 40, rest: 5, tasks: ["Cerchi delle braccia", "Aperture e incroci davanti al petto", "Polsi, gomiti e spalle"] },
      levels: [
        { name: "Lento", text: "Ampiezza che cresce piano." },
        { name: "Ampio", text: "Cerchi grandi e incroci più svelti.", dose: { sets: 3, work: 50, rest: 5 } },
        { name: "Ampio e veloce", text: "Ritmo da sacco: incroci veloci ma controllati.", dose: { sets: 3, work: 50, rest: 5 } }
      ],
      martial: "Spalle calde prima dei colpi: è lo stesso riscaldamento che si fa prima del sacco."
    },
    {
      id: "risc-busto", area: "warm", name: "Mobilità del busto",
      goal: "Colonna e fianchi mobili prima del lavoro dell'addome: rotazioni, inclinazioni e piegamenti dall'anca controllati.",
      how: "In piedi, piedi larghi come le spalle e ginocchia morbide: tre blocchi da 40 secondi annunciati dal timer.",
      steps: [
        "Rotazioni del busto: braccia piegate davanti al petto, giri a destra e a sinistra con i piedi fermi.",
        "Inclinazioni laterali: una mano scende lungo la coscia, l'altra sale sopra la testa, poi cambi lato.",
        "Piegamenti dall'anca: mani sui fianchi, busto avanti con la schiena dritta e su.",
        "Tre respiri lunghi gonfiando la pancia, poi il primo esercizio."
      ],
      cues: [
        "Piedi fermi e ginocchia che guardano avanti nelle rotazioni.",
        "Movimento continuo, ampiezza che cresce.",
        "Nei piegamenti la schiena resta dritta."
      ],
      errors: [
        { e: "Ginocchio che gira con il busto", fix: "Piedi più larghi e punte avanti: ruota sopra il bacino." },
        { e: "Rotazioni a scatti", fix: "Frena alla fine di ogni giro." }
      ],
      dose: { sets: 3, work: 40, rest: 5, tasks: ["Rotazioni del busto", "Inclinazioni laterali", "Piegamenti dall'anca"] },
      levels: [
        { name: "Lento", text: "Ampiezza che cresce piano." },
        { name: "Ampio", text: "Rotazioni e inclinazioni più ampie.", dose: { sets: 3, work: 50, rest: 5 } },
        { name: "Ampio e svelto", text: "Rotazioni più veloci ma frenate, come un gancio a vuoto.", dose: { sets: 3, work: 50, rest: 5 }, phase: 2 }
      ],
      martial: "La rotazione del busto è la base di ganci e calci circolari: scaldala prima di caricarla."
    },

    /* ------------------------------------------------------------------ SUL TAPIS ROULANT
     * belt: si fa sul nastro in movimento. tm (per livello): velocità in km/h e pendenza in %
     * (numero o [da, a]); rest = velocità del recupero, stessa pendenza. Un livello con
     * impact: true si salta il giorno giallo e nelle sessioni della parte alta (si resta al
     * livello in camminata). noTm = l'esercizio che lo sostituisce senza tapis.
     */
    {
      id: "tm-cammino", area: "warm", name: "Camminata di riscaldamento", belt: true,
      goal: "Scaldare tutto il corpo e intanto rifare il passo giusto: tallone che tocca con il ginocchio dritto e passi uguali sulle due gambe.",
      how: "5–6 minuti sul tapis in piano all'inizio di ogni sessione, a velocità costante, pensando a un dettaglio del passo alla volta. Il nastro tiene il ritmo e ti fa sentire subito se una gamba fa il passo più corto.",
      steps: [
        "Aggancia la clip della chiave di sicurezza alla maglia, piedi sulle pedane laterali, avvia il nastro alla velocità minima.",
        "Scendi sul nastro tenendo i corrimano, poi porta velocità e pendenza a quelle del livello.",
        "A ogni passo dell'operata il tallone tocca con il ginocchio dritto, poi rotoli sulla pianta e spingi via con la punta.",
        "Per finire abbassa la velocità, metti i piedi sulle pedane e ferma il nastro."
      ],
      cues: [
        "Passi della stessa lunghezza: conta «uno-due» a voce, i due tempi devono durare uguale.",
        "Sguardo avanti e non ai piedi: busto alto, braccia che oscillano.",
        "Mani sui corrimano solo al primo livello: appoggiarsi cambia il passo."
      ],
      errors: [
        { e: "Ginocchio dell'operata sempre un po' piegato", fix: "Rallenta di 0,5 km/h e pensa «tallone, ginocchio dritto» per un minuto intero." },
        { e: "Passo corto con l'operata", fix: "Allunga di poco il passo dell'operata finché il ritmo «uno-due» torna regolare." },
        { e: "Mani strette ai corrimano", fix: "Appoggia solo le dita, poi lascia: dal livello 2 si cammina a braccia libere." }
      ],
      dose: { sets: 1, work: 300 },
      safety: "Clip agganciata ogni volta che il nastro si muove: se cadi o resti indietro, la chiave si stacca e il nastro si ferma. Mai salire o scendere con il nastro veloce.",
      levels: [
        { name: "Lenta, con le mani", text: "Mani appoggiate ai corrimano, passo lento e pulito.", tm: { kmh: [2.5, 3.5], inc: 1 } },
        { name: "Braccia libere", text: "Senza corrimano, ritmo tranquillo.", tm: { kmh: [3.5, 4.5], inc: 1 } },
        { name: "Passo svelto", text: "Come quando hai fretta, sempre con il ginocchio dritto all'appoggio.", dose: { sets: 1, work: 360 }, tm: { kmh: [4.5, 5.5], inc: 1 } },
        { name: "Passo veloce e lungo", text: "Il passo più veloce che resta una camminata.", dose: { sets: 1, work: 360 }, tm: { kmh: [5.5, 6.2], inc: 1 } }
      ],
      martial: "Il passo pulito è la base di ogni spostamento in guardia: chi zoppica anche poco perde equilibrio e forza nei colpi."
    },
    {
      id: "tm-salita", area: "legs", name: "Camminata in salita", belt: true,
      goal: "Rinforzare quadricipite, femorali e glutei camminando: in salita le cosce lavorano molto di più, senza salti né colpi sul ginocchio.",
      how: "Cammini con il tapis in pendenza e senza tenerti. Nello studio di Lange (1996), salendo con la pendenza fino al 24% il lavoro del vasto mediale è più che raddoppiato e quello dei femorali è cresciuto di circa la metà; per il ginocchio gli autori consigliavano poco più del 12%.",
      steps: [
        "Clip agganciata, sali come sempre: velocità minima e nastro in piano.",
        "Alza la pendenza un poco alla volta fino a quella del livello, poi regola la velocità.",
        "Busto alto e appena inclinato in avanti, passi corti, tutto il piede che appoggia e spinge.",
        "Negli ultimi 2 minuti riporta la pendenza a zero e rallenta, poi scendi a nastro fermo."
      ],
      cues: [
        "Mani lontane dai corrimano: tenendoti, le gambe lavorano la metà.",
        "Spingi il nastro con il tallone e stendi l'anca dietro.",
        "Fiato da frasi brevi: riesci a parlare, non a cantare."
      ],
      errors: [
        { e: "Aggrappato ai corrimano con il busto indietro", fix: "Abbassa pendenza o velocità finché cammini a braccia libere." },
        { e: "Dolore davanti al ginocchio", fix: "Pendenza più bassa e passi più corti per una settimana; se resta, torna in piano." }
      ],
      dose: { sets: 1, work: 720 },
      safety: "Mai in discesa (pendenza negativa, se il tuo tapis ce l'ha): in discesa l'impatto e la frenata sul ginocchio crescono molto (Gottschall e Kram 2005).",
      levels: [
        { name: "Salita dolce", text: "Pendenza 4%, ritmo comodo.", dose: { sets: 1, work: 600 }, tm: { kmh: [3.5, 4.5], inc: 4 } },
        { name: "Salita media", text: "Pendenza 8%.", tm: { kmh: [3.5, 4.5], inc: 8 } },
        { name: "Salita del 12%", text: "La pendenza dello studio di Lange: quadricipite e femorali al lavoro.", dose: { sets: 1, work: 900 }, tm: { kmh: [3.2, 4.2], inc: 12 }, phase: 2 },
        { name: "Salita ripida", text: "Pendenza 15%, passo corto e spinto.", dose: { sets: 1, work: 900 }, tm: { kmh: [3.2, 4], inc: 15 }, phase: 2 },
        { name: "Lunga e ripida", text: "20 minuti tra il 12 e il 15%.", dose: { sets: 1, work: 1200 }, tm: { kmh: [3.5, 4.2], inc: [12, 15] }, phase: 2 }
      ],
      martial: "Gambe che spingono in salita sono gambe che spingono nel clinch, nei cambi di livello e quando ti rialzi: forza e fiato insieme, a impatto zero."
    },
    {
      id: "tm-indietro", area: "legs", name: "Camminata all'indietro", belt: true,
      goal: "Il quadricipite al lavoro con meno carico davanti al ginocchio: all'indietro la coscia spinge di più e la rotula viene schiacciata di meno.",
      how: "Girato verso il fondo del tapis, con le mani ai corrimano, cammini all'indietro a velocità bassa: il nastro ti porta via e tu torni verso la console. Il piede appoggia prima con la punta e il ginocchio si stende spingendo.",
      steps: [
        "Nastro alla velocità minima: piedi sulle pedane, girati verso il fondo tenendo i corrimano. Clip agganciata.",
        "Scendi sul nastro e cammina all'indietro, verso la console, a passi corti.",
        "Punta, pianta, tallone: allunga il piede dietro di te e stendi del tutto il ginocchio spingendo.",
        "Per finire torna sulle pedane, girati tenendo i corrimano e ferma il nastro."
      ],
      cues: [
        "Almeno una mano sempre sul corrimano.",
        "Il ginocchio si stende fino in fondo a ogni spinta.",
        "Busto dritto, appena in avanti, sguardo verso il fondo del tapis."
      ],
      errors: [
        { e: "Velocità troppo alta", fix: "All'indietro si va piano: 1,5–3 km/h bastano, la fatica arriva lo stesso." },
        { e: "Passi lunghi e talloni che strisciano", fix: "Passi corti: prima la punta, poi il tallone." }
      ],
      dose: { sets: 2, work: 120, rest: 30 },
      safety: "Solo con le mani ai corrimano. Nel recupero tra le serie torna sulle pedane o cammina in avanti piano. Se ti senti instabile, fermati.",
      levels: [
        { name: "Piano e lento", text: "Due mani ai corrimano, nastro in piano.", tm: { kmh: [1.5, 2], inc: 0 } },
        { name: "Piano", text: "Una mano leggera sul corrimano.", dose: { sets: 2, work: 150, rest: 30 }, tm: { kmh: [2, 2.5], inc: 0 } },
        { name: "In salita 5%", text: "Il ginocchio lavora più piegato: più quadricipite.", dose: { sets: 2, work: 150, rest: 30 }, tm: { kmh: [2, 2.8], inc: 5 } },
        { name: "In salita 10%", text: "La pendenza più alta dello studio di Cipriani (1995).", dose: { sets: 2, work: 180, rest: 30 }, tm: { kmh: [2.2, 3], inc: 10 }, phase: 2 }
      ],
      martial: "Indietreggiare in guardia restando forte sulle gambe: è il passo indietro che toglie la distanza e prepara il contrattacco."
    },
    {
      id: "tm-laterale", area: "legs", name: "Passi laterali sul nastro", belt: true,
      goal: "Controllo del ginocchio quando ti muovi di lato: glutei e fianchi che tengono il ginocchio in linea, con il nastro che detta il ritmo.",
      how: "Di fianco sul nastro lento, le mani sul corrimano davanti a te: passi laterali senza mai incrociare i piedi, poi ti giri e fai l'altro lato.",
      steps: [
        "Nastro fermo e clip agganciata: mettiti di fianco sul nastro, mani sul corrimano davanti a te, e avvia alla velocità minima.",
        "Ginocchia morbide e bacino un po' basso, poi porta la velocità a quella del livello.",
        "Passo laterale: si apre il piede che sta avanti, l'altro lo raggiunge, mai incrociati.",
        "Cambio lato: velocità minima, girati tenendo il corrimano e riparti."
      ],
      cues: [
        "Punte dei piedi dritte, ginocchia sopra le punte.",
        "Passi piccoli e regolari, piedi che sfiorano il nastro.",
        "Busto fermo: si muovono le gambe."
      ],
      errors: [
        { e: "Piedi che si incrociano", fix: "Rallenta: il piede che segue non supera mai l'altro." },
        { e: "Ginocchio che cade verso l'interno", fix: "Bacino più basso e spinta con il bordo esterno del piede che apre." }
      ],
      dose: { sets: 2, work: 45, rest: 30, perSide: true },
      safety: "Velocità bassa e una mano sempre sul corrimano. Il passo scivolato veloce solo in fase 4.",
      levels: [
        { name: "Passo laterale lento", text: "Due mani sul corrimano.", tm: { kmh: [1.2, 1.8], inc: 0 } },
        { name: "Passo laterale", text: "Una mano sul corrimano, ritmo regolare.", tm: { kmh: [2, 2.5], inc: 0 } },
        { name: "Passo laterale svelto", text: "Bacino basso, passi rapidi e corti.", dose: { sets: 3, work: 40, rest: 30, perSide: true }, tm: { kmh: [2.8, 3.2], inc: 0 }, phase: 3 },
        { name: "Scivolato del pugile", text: "Sugli avampiedi, come nel gioco di gambe.", dose: { sets: 3, work: 30, rest: 30, perSide: true }, tm: { kmh: [3.5, 4.5], inc: 0 }, phase: 4, impact: true }
      ],
      martial: "Uscire di lato e girare intorno all'avversario senza perdere la guardia: il gioco di gambe laterale parte da qui."
    },
    {
      id: "tm-round", area: "legs", name: "Round sul tapis", belt: true, noTm: "corsa",
      goal: "Il fiato dei round: intervalli intensi divisi come i round di un incontro, dal passo in salita fino agli scatti.",
      how: "Ogni serie è un round: lavoro forte per il tempo del livello, poi recupero camminando piano. Il timer annuncia velocità e pendenza di ogni round e del recupero.",
      steps: [
        "5 minuti di camminata per scaldarti, poi imposta pendenza e velocità del primo round.",
        "Round: il lavoro del livello, con la clip agganciata e il passo pulito fino all'ultimo secondo.",
        "Recupero: abbassa la velocità e cammina piano fino al round successivo.",
        "Alla fine 3–5 minuti di camminata lenta, poi scendi a nastro fermo."
      ],
      cues: [
        "Cambia velocità con i tasti rapidi, senza guardare in basso a lungo.",
        "L'intensità giusta: a fine round riesci a dire solo poche parole.",
        "Prima viene la pendenza, poi la velocità: in salita il ginocchio prende meno colpi."
      ],
      errors: [
        { e: "Salire sul nastro già veloce", fix: "Cambia la velocità restando sul nastro: il round parte quando il tapis è arrivato alla velocità." },
        { e: "Ultimi round con il passo che si rompe", fix: "Togli 0,5 km/h: il round conta se la forma resta pulita." }
      ],
      dose: { sets: 4, work: 180, rest: 60 },
      safety: "Nelle sessioni della parte alta e il giorno giallo si fa solo la versione in camminata: la corsa nei round arriva in fase 3, gli scatti in fase 4, sempre nella sessione delle gambe. Mai in discesa.",
      levels: [
        { name: "Round in salita", text: "4 round da 3 minuti a passo svelto al 10%, 1 minuto lento.", tm: { kmh: [5, 6], inc: 10, rest: { kmh: 3.5 } } },
        { name: "Round ripidi", text: "5 round: 2 minuti al 12% e l'ultimo minuto al 15%.", dose: { sets: 5, work: 180, rest: 60, tasks: ["2 minuti al 12%, l'ultimo minuto al 15%", "2 minuti al 12%, l'ultimo minuto al 15%", "2 minuti al 12%, l'ultimo minuto al 15%", "2 minuti al 12%, l'ultimo minuto al 15%", "2 minuti al 12%, l'ultimo minuto al 15%"] }, tm: { kmh: [4.5, 5.5], inc: [12, 15], rest: { kmh: 3.5 } }, phase: 2 },
        { name: "Round di corsa", text: "6 round da 2 minuti di corsa leggera al 3%, 1 minuto camminando.", dose: { sets: 6, work: 120, rest: 60 }, tm: { kmh: [7, 8.5], inc: 3, rest: { kmh: 5 } }, phase: 3, impact: true },
        { name: "Ripetute in salita", text: "6 volte 1 minuto di corsa svelta al 6%, 2 minuti camminando.", dose: { sets: 6, work: 60, rest: 120 }, tm: { kmh: [9, 11], inc: 6, rest: { kmh: 4.5 } }, phase: 3, minMonths: 6, impact: true },
        { name: "Scatti in salita", text: "8 scatti da 30 secondi al 6–8%, 90 secondi camminando.", dose: { sets: 8, work: 30, rest: 90 }, tm: { kmh: [11, 14], inc: [6, 8], rest: { kmh: 4.5 } }, phase: 4, impact: true }
      ],
      martial: "Il round sul tapis prepara il fiato del round vero: nella meta-analisi di Vasconcelos (2020) gli intervalli intensi hanno alzato il massimo consumo di ossigeno sia in chi colpisce sia in chi lotta."
    },

    /* ------------------------------------------------------------------ TECHNOGYM UNICA
     * gear: "unica". Pacco pesi da 5 a 90 kg a passi di 5 kg, ganci del cavo in alto e in basso,
     * cavigliera e maniglia. Il carico si sceglie dalle ripetizioni: le ultime 2 devono essere dure.
     */
    {
      id: "un-legext", area: "legs", gear: "unica", name: "Leg extension all'Unica",
      goal: "Il quadricipite dell'operata, da solo e con un carico che puoi misurare: è il muscolo che resta più debole dopo il crociato e quello che decide il ritorno a combattere.",
      how: "Seduto sull'Unica con i rulli davanti alle caviglie, stendi le ginocchia fino a dritte e scendi lento. Dal terzo livello lavori una gamba alla volta: prima l'operata, poi la sana con lo stesso peso, così vedi quanto manca.",
      steps: [
        "Regola il sedile: il ginocchio è all'altezza del perno della leva e il rullo appoggia appena sopra la caviglia.",
        "Schiena allo schienale, mani alle maniglie del sedile, scegli il carico sul pacco pesi.",
        "Stendi il ginocchio in 2 secondi fino a dritto e tieni 1 secondo contraendo forte la coscia.",
        "Scendi in 3 secondi senza far sbattere i pesi; tra una serie e l'altra cambia gamba."
      ],
      cues: [
        "Arriva dritto del tutto: gli ultimi gradi sono quelli che mancano all'operata.",
        "Si muove solo il ginocchio: coscia e sedere restano appoggiati.",
        "Scrivi il carico dell'operata e quello della sana: la differenza deve scendere."
      ],
      errors: [
        { e: "Slancio e pesi che sbattono", fix: "Conta: 2 su, 1 fermo, 3 giù. Se non ci riesci, togli 5 kg." },
        { e: "Dolore davanti alla rotula", fix: "Carico più basso e, per qualche sessione, muoviti solo da 90° a 45° di piega." }
      ],
      dose: { sets: 3, reps: 15, rest: 60 },
      safety: "Le linee guida MOON fanno partire l'estensione a catena aperta dalla 6ª settimana con arco limitato (da 90° a 45°) e la aprono a tutto l'arco più avanti; una revisione degli studi (Perriman 2018) non ha trovato più lassità del legamento con la catena aperta che con la catena chiusa. Parti dal carico più basso del pacco.",
      levels: [
        { name: "Arco corto, due gambe", text: "Da 90° a 45° di piega, carico leggero." },
        { name: "Arco completo, due gambe", text: "Fino a gambe dritte, carico leggero.", dose: { sets: 3, reps: 12, rest: 60 } },
        { name: "Una gamba alla volta", text: "Prima l'operata, poi la sana con lo stesso carico.", dose: { sets: 3, reps: "10–12", rest: 60, perSide: true } },
        { name: "Una gamba, carico pesante", text: "Il carico con cui fai 8–10 ripetizioni pulite; all'operata una serie in più.", dose: { sets: 4, reps: "8–10", rest: 90, perSide: true }, phase: 2 },
        { name: "Una gamba, pausa in alto", text: "2 secondi fermo a gamba dritta, discesa in 4 secondi.", dose: { sets: 4, reps: "6–8", rest: 90, perSide: true }, phase: 3 }
      ],
      martial: "È il gesto del calcio frontale e della frustata del circolare: un quadricipite forte vuol dire un calcio veloce."
    },
    {
      id: "un-abduzione", area: "legs", gear: "unica", name: "Apertura laterale al cavo",
      goal: "Medio gluteo forte su tutte e due le gambe: quella che si apre lavora contro il cavo, quella d'appoggio tiene il ginocchio in linea.",
      how: "Cavigliera alla gamba lontana dall'Unica, agganciata al cavo basso: in piedi di fianco alla macchina, apri la gamba di lato contro il cavo. Poi giri e fai l'altra.",
      steps: [
        "Cavigliera alla caviglia, gancio basso, carico leggero. Di fianco all'Unica, la mano vicina appoggiata al telaio.",
        "Peso sulla gamba vicina alla macchina, ginocchio appena sbloccato, busto dritto.",
        "Apri la gamba con la cavigliera di 30–40 cm, punta in avanti, e tieni 1 secondo.",
        "Torna in 2 secondi senza incrociare davanti all'altra gamba. Poi l'altro lato."
      ],
      cues: [
        "Bacino fermo: non piegarti dalla parte opposta.",
        "Punta del piede in avanti: senti il lato del sedere.",
        "Il ginocchio d'appoggio resta sopra il piede, non cade verso l'interno."
      ],
      errors: [
        { e: "Busto che si inclina", fix: "Meno carico e meno altezza: conta il bacino fermo." },
        { e: "Punta che ruota verso l'alto", fix: "Così lavora il flessore dell'anca: tieni la punta avanti." }
      ],
      dose: { sets: 3, reps: 12, rest: 45, perSide: true },
      safety: "Quando lavora la gamba sana, l'operata fa da appoggio: se il ginocchio trema, tieni la mano al telaio e abbassa il carico.",
      levels: [
        { name: "Carico leggero, mano al telaio", text: "Il peso più basso del pacco." },
        { name: "Tenuta fuori", text: "2 secondi fermo con la gamba aperta.", dose: { sets: 3, reps: 10, rest: 45, perSide: true } },
        { name: "Senza mano", text: "Mano sul fianco: l'appoggio lavora per l'equilibrio.", phase: 2 },
        { name: "Carico medio senza mano", text: "5 kg in più, stesso controllo.", dose: { sets: 4, reps: 10, rest: 60, perSide: true }, phase: 2 }
      ],
      martial: "La camera del calcio laterale e la gamba d'appoggio che non cede: il medio gluteo serve a tutte e due."
    },
    {
      id: "un-curl-gamba", area: "legs", gear: "unica", name: "Flessione della gamba al cavo",
      goal: "Flessori del ginocchio forti: aiutano il legamento nuovo a frenare la tibia che scivola avanti nelle spinte e nelle torsioni.",
      how: "Cavigliera agganciata al cavo basso, in piedi di fronte all'Unica con le mani al telaio: porti il tallone verso il sedere con la coscia ferma.",
      steps: [
        "Cavigliera alla caviglia dell'operata, gancio basso, carico leggero. In piedi di fronte alla macchina, un passo indietro, mani al telaio.",
        "Peso sulla gamba sana, coscia dell'operata dritta sotto l'anca.",
        "Piega il ginocchio fino a 90° portando il tallone verso il sedere, in 2 secondi.",
        "Scendi in 3 secondi fino a gamba quasi dritta. Poi l'altra gamba."
      ],
      cues: [
        "La coscia non va avanti: si muove solo la gamba sotto il ginocchio.",
        "Lento in discesa: è lì che i flessori lavorano di più.",
        "Pancia contratta, schiena ferma."
      ],
      errors: [
        { e: "Anca che si piega e coscia che va avanti", fix: "Meno carico: la coscia resta in linea con il busto." },
        { e: "Crampo dietro la coscia", fix: "Fermati, allunga e riprendi con meno ripetizioni." }
      ],
      dose: { sets: 3, reps: 12, rest: 60, perSide: true },
      safety: "Con l'innesto dai flessori parti dal carico più basso e sali solo se non senti tirare dove è stato preso il tendine.",
      levels: [
        { name: "Carico leggero", text: "Il peso più basso del pacco." },
        { name: "Carico medio", text: "5 kg in più, stesso ritmo.", dose: { sets: 3, reps: 10, rest: 60, perSide: true } },
        { name: "Discesa lenta", text: "Discesa in 4 secondi.", dose: { sets: 3, reps: 8, rest: 75, perSide: true }, phase: 3 },
        { name: "Carico pesante", text: "Il carico con cui fai 6–8 ripetizioni pulite.", dose: { sets: 4, reps: "6–8", rest: 90, perSide: true }, phase: 3 }
      ],
      martial: "I flessori chiudono le gambe nelle prese a terra e frenano la gamba dopo il calcio: senza, il ginocchio si scarica in iperestensione."
    },
    {
      id: "un-chest", area: "upper", gear: "unica", name: "Chest press all'Unica",
      goal: "Petto, spalle e tricipiti con un carico che sale di 5 kg alla volta, seduto e con le gambe ferme.",
      how: "Seduto con la schiena allo schienale, spingi le maniglie in avanti fino a braccia quasi tese e torni lento.",
      steps: [
        "Regola il sedile: le maniglie sono all'altezza del petto, a metà tra spalle e capezzoli.",
        "Schiena e testa allo schienale, piedi a terra, scapole strette indietro.",
        "Spingi in avanti in 1–2 secondi fino a braccia quasi tese, senza staccare le spalle.",
        "Torna in 3 secondi finché i pesi quasi si toccano, poi la ripetizione dopo."
      ],
      cues: [
        "Gomiti a 45° dal busto, non aperti a T.",
        "Le ultime 2 ripetizioni dure: il carico giusto è quello.",
        "Espira quando spingi."
      ],
      errors: [
        { e: "Spalle che si staccano dallo schienale", fix: "Scapole indietro e in basso, carico più basso." },
        { e: "Pesi che sbattono in fondo", fix: "Discesa in 3 secondi contati." }
      ],
      dose: { sets: 3, reps: "12–15", rest: 75 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "10–12", rest: 90 } },
        { name: "Carico pesante", text: "Il carico con cui fai 6–10 ripetizioni.", dose: { sets: 4, reps: "6–10", rest: 120 } },
        { name: "Discesa lenta", text: "Discesa in 4 secondi, una pausa a braccia piegate.", dose: { sets: 4, reps: 8, rest: 120 } }
      ],
      martial: "Il diretto parte dal petto e dai tricipiti: spinta forte, pugni che arrivano fino in fondo."
    },
    {
      id: "un-row", area: "upper", gear: "unica", name: "Rematore all'Unica",
      goal: "Schiena alta e dorsali che tengono le spalle indietro: il contrappeso di tutti i pugni e le prese.",
      how: "Seduto di fronte al pacco pesi con il petto all'appoggio, tiri le maniglie verso il petto stringendo le scapole.",
      steps: [
        "Seduto di fronte alla macchina, petto all'appoggio, braccia tese verso le maniglie.",
        "Prima stringi le scapole indietro, poi piega i gomiti.",
        "Tira le maniglie verso il petto con i gomiti vicini al busto, in 1–2 secondi.",
        "Un attimo fermo, poi torna in 2–3 secondi fino a braccia tese."
      ],
      cues: [
        "Il petto resta sull'appoggio: niente slancio con la schiena.",
        "Pensa a portare i gomiti dietro, non le mani.",
        "Spalle basse, lontane dalle orecchie."
      ],
      errors: [
        { e: "Busto che va indietro", fix: "Carico più basso: si muovono solo le braccia e le scapole." },
        { e: "Spalle che salgono", fix: "Spingi le spalle in basso prima di tirare." }
      ],
      dose: { sets: 3, reps: "12–15", rest: 75 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "10–12", rest: 90 } },
        { name: "Carico pesante", text: "Il carico con cui fai 6–10 ripetizioni.", dose: { sets: 4, reps: "6–10", rest: 120 } },
        { name: "Pausa al petto", text: "2 secondi fermo con le maniglie al petto.", dose: { sets: 4, reps: 8, rest: 120 } }
      ],
      martial: "Spalle forti dietro riportano indietro il pugno veloce come è partito e reggono le prese nel clinch."
    },
    {
      id: "un-shoulder", area: "upper", gear: "unica", name: "Shoulder press all'Unica",
      goal: "Spalle e tricipiti forti per tenere la guardia alta per tutto il round.",
      how: "Seduto con la schiena allo schienale, spingi le maniglie dall'altezza delle spalle verso l'alto.",
      steps: [
        "Regola il sedile: le maniglie partono all'altezza delle spalle.",
        "Schiena allo schienale, pancia contratta, piedi a terra.",
        "Spingi in alto in 1–2 secondi senza inarcare la schiena.",
        "Scendi in 3 secondi fino all'altezza del mento."
      ],
      cues: [
        "Costole giù: la schiena resta appoggiata.",
        "Gomiti un po' davanti al corpo, non aperti del tutto.",
        "Fermati se senti pizzicare la spalla in alto."
      ],
      errors: [
        { e: "Schiena inarcata", fix: "Meno carico e pancia contratta." },
        { e: "Collo che si incassa", fix: "Spalle lontane dalle orecchie anche in alto." }
      ],
      dose: { sets: 3, reps: "10–12", rest: 75 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento.", dose: { sets: 3, reps: "12–15", rest: 75 } },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure." },
        { name: "Carico pesante", text: "Il carico con cui fai 6–10 ripetizioni.", dose: { sets: 4, reps: "6–10", rest: 120 } }
      ],
      martial: "Le braccia stanche abbassano la guardia: spalle forti la tengono su fino alla fine."
    },
    {
      id: "un-lat", area: "upper", gear: "unica", name: "Lat machine all'Unica",
      goal: "I dorsali, i muscoli più grandi della parte alta: tirano nelle prese e stabilizzano le spalle.",
      how: "Seduto di fronte alla macchina con la barra al gancio alto, la tiri fino al petto alto e la riporti su lenta.",
      steps: [
        "Barra al gancio alto, presa poco più larga delle spalle, seduto di fronte al pacco pesi.",
        "Petto alto e busto appena indietro, braccia tese.",
        "Tira la barra fino al petto alto portando i gomiti giù e indietro.",
        "Riporta su in 3 secondi fino a braccia tese, senza farti tirare su dalle spalle."
      ],
      cues: [
        "Tira con i gomiti, le mani sono solo ganci.",
        "Mai dietro la testa: sempre davanti, al petto.",
        "Spalle basse all'inizio di ogni ripetizione."
      ],
      errors: [
        { e: "Slancio con il busto", fix: "Busto fermo, carico più basso." },
        { e: "Barra che non arriva al petto", fix: "Togli 5 kg finché arrivi giù." }
      ],
      dose: { sets: 3, reps: "12–15", rest: 75 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "10–12", rest: 90 } },
        { name: "Presa inversa", text: "Palmi verso di te, presa alla larghezza delle spalle: più bicipiti.", dose: { sets: 3, reps: "8–12", rest: 90 } },
        { name: "Carico pesante", text: "Il carico con cui fai 6–10 ripetizioni.", dose: { sets: 4, reps: "6–10", rest: 120 } }
      ],
      martial: "Tirare l'avversario dentro la presa, controllare il braccio, rialzarsi: sono tutti dorsali."
    },
    {
      id: "un-taglio", area: "core", gear: "unica", name: "Taglio dal basso al cavo",
      goal: "La rotazione del busto con un carico: addome obliquo e fianchi che portano la forza dalle gambe ai pugni.",
      how: "Maniglia al gancio basso, di fianco alla macchina: tiri la maniglia in diagonale dal basso, vicino alla macchina, fino sopra la spalla opposta ruotando il busto, con i piedi fermi.",
      steps: [
        "Maniglia al gancio basso, carico leggero. Di fianco all'Unica, piedi larghi, mani unite sulla maniglia vicino al ginocchio dalla parte della macchina.",
        "Ginocchia morbide che guardano avanti, braccia quasi tese.",
        "Tira in diagonale fino sopra la spalla lontana ruotando busto e bacino; i piedi restano fermi.",
        "Torna in 2 secondi frenando la rotazione. Poi l'altro lato."
      ],
      cues: [
        "Ruotano busto e bacino, non il ginocchio: piedi fermi a terra.",
        "Braccia lunghe: la forza viene dal tronco.",
        "Sguardo che segue le mani."
      ],
      errors: [
        { e: "Ginocchio che si gira con il busto", fix: "Piedi più larghi e punte avanti; al primo livello si fa da seduti." },
        { e: "Tirare con le braccia", fix: "Gomiti quasi tesi: la maniglia la porta il busto che gira." }
      ],
      dose: { sets: 3, reps: 10, rest: 45, perSide: true },
      safety: "Niente perni sul piede: in piedi si fa con i piedi fermi. Al primo livello si fa seduti su una sedia di fianco alla macchina, senza carico sul ginocchio.",
      levels: [
        { name: "Da seduto", text: "Seduto di fianco alla macchina: ruota solo il busto." },
        { name: "In piedi, piedi fermi", text: "Piedi larghi, ginocchia morbide, rotazione dal tronco.", phase: 2 },
        { name: "In piedi, carico medio", text: "5 kg in più, ritorno in 3 secondi.", dose: { sets: 3, reps: 8, rest: 60, perSide: true }, phase: 2 },
        { name: "Esplosivo", text: "Su veloce, giù lento: come il gancio.", dose: { sets: 4, reps: 6, rest: 60, perSide: true }, phase: 3 }
      ],
      martial: "Il gancio, il montante e il circolare nascono dalla rotazione del tronco: qui la alleni con un carico, a piedi fermi."
    },

    {
      id: "un-pec", area: "upper", gear: "unica", name: "Croci all'Unica",
      goal: "Il petto senza i tricipiti: le braccia si chiudono davanti a te contro il carico, come in un abbraccio.",
      how: "Seduto con la schiena allo schienale, mani o avambracci alle leve all'altezza delle spalle: chiudi le braccia davanti al petto e riapri lento.",
      steps: [
        "Regola il sedile: le leve sono all'altezza delle spalle, gomiti appena piegati.",
        "Schiena allo schienale, scapole indietro, pancia contratta.",
        "Chiudi le braccia davanti al petto in 2 secondi e stringi 1 secondo.",
        "Riapri in 3 secondi fino a sentire allungare il petto, senza far sbattere i pesi."
      ],
      cues: [
        "Gomiti fermi alla stessa piega: si muove la spalla.",
        "Non aprire oltre la linea del busto.",
        "Le ultime 2 ripetizioni dure."
      ],
      errors: [
        { e: "Spalle che vanno avanti", fix: "Scapole indietro e carico più basso." },
        { e: "Apertura troppo ampia", fix: "Fermati con le braccia in linea con il busto: oltre, la spalla soffre." }
      ],
      dose: { sets: 3, reps: "12–15", rest: 60 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "10–12", rest: 75 } },
        { name: "Pausa a braccia chiuse", text: "2 secondi stretti davanti al petto, discesa in 3.", dose: { sets: 3, reps: 10, rest: 75 } }
      ],
      martial: "Il petto che chiude le braccia è quello che tiene la presa nel clinch e porta il gancio."
    },
    {
      id: "un-curl-braccia", area: "upper", gear: "unica", name: "Arm curl all'Unica",
      goal: "Bicipiti forti: piegano il gomito nelle prese e lo proteggono quando colpisci.",
      how: "Seduto con le braccia appoggiate sul cuscino davanti a te, porti le maniglie verso le spalle piegando i gomiti.",
      steps: [
        "Regola il sedile: le ascelle stanno sul bordo del cuscino, braccia appoggiate.",
        "Prendi le maniglie con i palmi in su, braccia quasi tese.",
        "Piega i gomiti portando le maniglie verso le spalle in 2 secondi.",
        "Scendi in 3 secondi fino a braccia quasi tese, senza staccare le braccia dal cuscino."
      ],
      cues: [
        "Braccia sempre appoggiate: niente slancio con la schiena.",
        "Polsi dritti.",
        "In basso non stendere di colpo."
      ],
      errors: [
        { e: "Busto che dondola", fix: "Carico più basso." },
        { e: "Gomiti che si staccano dal cuscino", fix: "Ascelle sul bordo e spalle basse." }
      ],
      dose: { sets: 3, reps: "10–15", rest: 60 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "8–12", rest: 75 } },
        { name: "Discesa lenta", text: "Discesa in 4 secondi.", dose: { sets: 3, reps: 8, rest: 75 } }
      ],
      martial: "Nelle prese e nel clinch tiri verso di te: è lavoro dei bicipiti."
    },
    {
      id: "un-tricipiti", area: "upper", gear: "unica", name: "Tricipiti al cavo alto",
      goal: "Tricipiti forti per i pugni dritti che arrivano fino in fondo.",
      how: "In piedi di fronte all'Unica, barra al gancio alto: spingi la barra in basso fino a braccia tese con i gomiti fermi ai fianchi.",
      steps: [
        "Barra al gancio alto, presa stretta con i palmi in giù.",
        "In piedi di fronte alla macchina, un piccolo passo indietro, gomiti stretti ai fianchi.",
        "Spingi la barra fino a braccia tese in 1–2 secondi e stringi.",
        "Risali in 3 secondi fino a gomiti a 90°, senza far salire i gomiti."
      ],
      cues: [
        "Gomiti incollati ai fianchi.",
        "Busto fermo, appena avanti.",
        "Polsi dritti."
      ],
      errors: [
        { e: "Gomiti che vanno avanti", fix: "Meno carico: si muove solo l'avambraccio." },
        { e: "Spinta con il busto", fix: "Busto fermo e pancia contratta." }
      ],
      dose: { sets: 3, reps: "10–15", rest: 60 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "8–12", rest: 75 } },
        { name: "Un braccio alla volta", text: "Maniglia singola: prima un braccio, poi l'altro.", dose: { sets: 3, reps: 10, rest: 60, perSide: true } }
      ],
      martial: "Il tricipite stende il braccio nel diretto e nel jab: è lui che fa arrivare il pugno."
    },
    {
      id: "un-crunch", area: "core", gear: "unica", name: "Crunch all'Unica",
      goal: "Il retto dell'addome con un carico che sale: la pancia dura che incassa i colpi al corpo.",
      how: "Seduto alla stazione del crunch con le maniglie ai lati della testa: arrotoli il busto in avanti portando lo sterno verso il bacino, contro il carico.",
      steps: [
        "Seduto con la schiena verso la macchina, maniglie del crunch ai lati della testa, piedi a terra.",
        "Espira e arrotola il busto in avanti, sterno verso il bacino, in 2 secondi.",
        "Stringi la pancia 1 secondo in basso.",
        "Torna su in 3 secondi senza farti tirare indietro dal peso."
      ],
      cues: [
        "Si arrotola la schiena, le anche restano ferme.",
        "Espira a fondo scendendo.",
        "Collo lungo: le braccia non tirano."
      ],
      errors: [
        { e: "Tirare con le braccia", fix: "Mani ferme ai lati della testa: muove la pancia." },
        { e: "Piegarsi dalle anche", fix: "Meno carico: arrotola solo il busto." }
      ],
      dose: { sets: 3, reps: "12–15", rest: 60 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "10–12", rest: 60 } },
        { name: "Pausa in basso", text: "2 secondi stretti in basso, salita in 3.", dose: { sets: 3, reps: 10, rest: 75 } }
      ],
      martial: "Un addome forte regge i colpi al corpo e tiene il busto stabile nei calci."
    },

    /* --------------------------------------- ALTRE STAZIONI DELL'UNICA (dal manuale) */
    {
      id: "un-calcio-dietro", area: "legs", gear: "unica", name: "Slancio indietro al cavo",
      goal: "Glutei e flessori della gamba che spinge indietro: l'anca diventa il motore e il ginocchio fa meno fatica nelle spinte e nei salti.",
      how: "Cavigliera agganciata al cavo basso, in piedi di fronte all'Unica con le mani sull'imbottitura e il busto appena avanti: porti la gamba indietro con il ginocchio leggermente piegato.",
      steps: [
        "Cavigliera alla caviglia, gancio basso con la prolunga, carico leggero. Di fronte all'Unica, abbastanza indietro da tendere il cavo.",
        "Mani sull'imbottitura, busto appena inclinato in avanti, ginocchio d'appoggio sbloccato.",
        "Porta la gamba indietro in 1–2 secondi, ginocchio appena piegato, finché senti stringere il gluteo.",
        "Torna in 2–3 secondi senza far sbattere i pesi. Poi l'altra gamba."
      ],
      cues: [
        "La schiena non si inarca: la gamba va indietro solo finché il bacino resta fermo.",
        "Stringi il gluteo, non slanciare.",
        "Il ginocchio d'appoggio resta sopra il piede."
      ],
      errors: [
        { e: "Schiena che si inarca", fix: "Meno ampiezza e pancia contratta: il movimento parte dall'anca." },
        { e: "Slancio e pesi che sbattono", fix: "Carico più basso e ritorno in 3 secondi." }
      ],
      dose: { sets: 3, reps: 12, rest: 45, perSide: true },
      safety: "Quando lavora la gamba sana, l'operata fa da appoggio: tieni le mani sull'imbottitura. Con l'innesto dai flessori parti dal carico più basso e fermati se tira dietro la coscia.",
      levels: [
        { name: "Carico leggero", text: "Il peso più basso del pacco, mani sull'imbottitura." },
        { name: "Tenuta dietro", text: "1 secondo fermo con la gamba indietro.", dose: { sets: 3, reps: 10, rest: 45, perSide: true } },
        { name: "Carico medio", text: "5 kg in più, stesso controllo.", dose: { sets: 3, reps: 10, rest: 60, perSide: true }, phase: 2 },
        { name: "Carico pesante", text: "Il carico con cui fai 8–10 ripetizioni pulite.", dose: { sets: 4, reps: "8–10", rest: 75, perSide: true }, phase: 3 }
      ],
      martial: "Il gluteo che spinge indietro è lo stesso del calcio all'indietro e della spinta d'anca nel pugno: anca forte, ginocchio protetto."
    },
    {
      id: "un-adduzione", area: "legs", gear: "unica", name: "Chiusura della gamba al cavo",
      goal: "Adduttori forti: tengono il ginocchio in linea nei cambi di direzione e nelle guardie basse, dove la gamba tende a scappare.",
      how: "Cavigliera alla gamba vicina all'Unica, agganciata al cavo basso: in piedi di fianco alla macchina porti la gamba dall'esterno verso l'interno, davanti all'altra.",
      steps: [
        "Cavigliera alla caviglia della gamba vicina all'Unica, gancio basso con la prolunga, carico leggero.",
        "Di fianco alla macchina, mano sull'imbottitura dalla parte della cavigliera, gamba aperta verso l'Unica.",
        "Porta la gamba verso l'interno, davanti all'altra, in 1–2 secondi, senza fermarti.",
        "Torna in 2–3 secondi fino a gamba aperta. Poi giri e fai l'altra."
      ],
      cues: [
        "Busto dritto: si muove solo la gamba.",
        "Punta del piede in avanti.",
        "Il ginocchio d'appoggio resta sopra il piede."
      ],
      errors: [
        { e: "Busto che si inclina", fix: "Meno carico e meno apertura." },
        { e: "Gamba d'appoggio che cede", fix: "Mano sull'imbottitura, ginocchio sbloccato ma fermo." }
      ],
      dose: { sets: 3, reps: 12, rest: 45, perSide: true },
      safety: "Con la cavigliera il cavo tira il ginocchio di lato: carico leggero, e se senti fastidio all'interno del ginocchio fermati.",
      levels: [
        { name: "Carico leggero", text: "Il peso più basso del pacco, mano sull'imbottitura." },
        { name: "Tenuta dentro", text: "1 secondo fermo con la gamba davanti all'altra.", dose: { sets: 3, reps: 10, rest: 45, perSide: true } },
        { name: "Carico medio", text: "5 kg in più, stesso controllo.", dose: { sets: 3, reps: 10, rest: 60, perSide: true }, phase: 3 }
      ],
      martial: "Gli adduttori chiudono le gambe nelle prese a terra e frenano la gamba nei cambi di direzione: il ginocchio non scappa né dentro né fuori."
    },
    {
      id: "un-polpacci", area: "legs", gear: "unica", name: "Polpacci alla barra del cavo basso",
      goal: "Polpacci forti per correre e saltare: assorbono l'atterraggio prima che arrivi al ginocchio.",
      how: "Barra agganciata al cavo basso, in piedi di fronte all'Unica con le braccia tese: sali sulle punte e scendi lento, si muovono solo le caviglie.",
      steps: [
        "Barra al gancio basso, carico leggero. In piedi di fronte all'Unica, piedi alla larghezza delle anche.",
        "Prendi la barra con i palmi verso il basso, mani alla larghezza delle spalle, braccia e gambe tese.",
        "Sali sulle punte più in alto che puoi in 1 secondo e tieni 1 secondo.",
        "Scendi in 3 secondi fino al tallone a terra."
      ],
      cues: [
        "Peso sull'alluce e sul secondo dito, non sul bordo esterno.",
        "Gambe tese ma non bloccate: lavorano le caviglie.",
        "Le braccia tengono la barra, non tirano."
      ],
      errors: [
        { e: "Caviglie che si aprono in fuori", fix: "Meno carico, spingi sull'alluce." },
        { e: "Rimbalzo in basso", fix: "1 secondo fermo con il tallone a terra." }
      ],
      dose: { sets: 3, reps: 15, rest: 45 },
      levels: [
        { name: "Carico leggero", text: "Il peso più basso del pacco, due gambe." },
        { name: "Carico medio", text: "5–10 kg in più.", dose: { sets: 3, reps: 12, rest: 60 } },
        { name: "Più peso sull'operata", text: "Il piede sano appena appoggiato davanti: lavora quasi solo l'operata.", dose: { sets: 3, reps: 10, rest: 60, perSide: true }, phase: 3 }
      ],
      martial: "Il polpaccio carica il saltello del gioco di gambe e il passo che porta il pugno: caviglie forti, ginocchio protetto all'atterraggio."
    },
    {
      id: "un-tirata", area: "upper", gear: "unica", name: "Tirata al petto al cavo basso",
      goal: "Spalle e trapezi: il deltoide che tiene le braccia alte in guardia per tutto il round.",
      how: "Barra al cavo basso, in piedi di fronte all'Unica: tiri la barra lungo il corpo fino al petto con i gomiti che salgono, mai sopra le spalle.",
      steps: [
        "Barra al gancio basso, carico leggero. In piedi di fronte all'Unica, presa con i palmi verso il basso.",
        "Mani a una spanna l'una dall'altra, braccia tese, ginocchia morbide.",
        "Tira la barra vicino al corpo fino all'altezza del petto, gomiti in fuori e in alto, in 1–2 secondi.",
        "Scendi in 3 secondi fino a braccia tese."
      ],
      cues: [
        "Gomiti più alti delle mani, ma mai sopra le spalle.",
        "Schiena dritta: niente slancio e niente arco.",
        "Spalle basse all'inizio di ogni ripetizione."
      ],
      errors: [
        { e: "Fastidio davanti alla spalla", fix: "Fermati più in basso e allarga un po' la presa." },
        { e: "Schiena che si inarca", fix: "Carico più basso, pancia contratta." }
      ],
      dose: { sets: 3, reps: "12–15", rest: 60 },
      safety: "Il manuale porta la barra fino al mento: qui ti fermi al petto, con i gomiti al massimo all'altezza delle spalle, più comodo per l'articolazione.",
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "10–12", rest: 75 } },
        { name: "Pausa in alto", text: "1 secondo fermo con la barra al petto.", dose: { sets: 3, reps: 10, rest: 75 } }
      ],
      martial: "Spalle che reggono le braccia alte per tutto il round: la guardia cade quando il deltoide è stanco."
    },
    {
      id: "un-alzate-dietro", area: "upper", gear: "unica", name: "Alzate a 90° al cavo basso",
      goal: "Deltoide posteriore e muscoli fra le scapole: tengono le spalle indietro e bilanciano tutti i pugni in avanti.",
      how: "Di fianco all'Unica, busto piegato in avanti quasi parallelo a terra e una mano sull'imbottitura: con l'altra porti la maniglia del cavo basso da sotto il corpo in fuori, fino all'altezza della spalla.",
      steps: [
        "Maniglia al gancio basso, carico molto leggero. Di fianco all'Unica, la mano vicina sull'imbottitura.",
        "Piegati in avanti dall'anca con la schiena dritta, ginocchia morbide: la maniglia parte sotto di te, fra le gambe.",
        "Porta il braccio in fuori con il gomito appena piegato fino all'altezza della spalla, in 2 secondi.",
        "Torna in 3 secondi. Poi giri e fai l'altro braccio."
      ],
      cues: [
        "Si muove solo la spalla: il busto resta fermo.",
        "Stringi le scapole in alto per 1 secondo.",
        "Collo lungo, sguardo a terra."
      ],
      errors: [
        { e: "Busto che ruota per aiutarsi", fix: "Carico più basso: è un esercizio di precisione, non di forza." },
        { e: "Schiena che si arrotonda", fix: "Piegati meno e spingi il sedere indietro." }
      ],
      dose: { sets: 3, reps: 12, rest: 45, perSide: true },
      safety: "Il manuale la indica per chi è già allenato: parti dal peso più basso del pacco. Da piegato il peso è su tutte e due le gambe: ginocchia morbide, nessuna torsione.",
      levels: [
        { name: "Carico più basso", text: "Il primo peso del pacco, movimento lento." },
        { name: "Tenuta in alto", text: "1 secondo fermo con il braccio all'altezza della spalla.", dose: { sets: 3, reps: 10, rest: 45, perSide: true } },
        { name: "Carico medio", text: "5 kg in più, stesso controllo.", dose: { sets: 3, reps: 10, rest: 60, perSide: true } }
      ],
      martial: "Le spalle dietro riportano indietro il pugno e tengono la postura alta: senza, la guardia si chiude in avanti."
    },
    {
      id: "un-pulley", area: "upper", gear: "unica", name: "Pulley seduto a terra",
      goal: "Dorsali e muscoli fra le scapole con una tirata lunga da seduto: la schiena lavora e il ginocchio resta scarico.",
      how: "Maniglia al cavo basso, seduto sul tappetino di fronte all'Unica con i piedi sul poggiapiedi e le ginocchia appena piegate: tiri la maniglia al petto con il busto dritto.",
      steps: [
        "Maniglia del pulley al gancio basso, poggiapiedi estratto e fermato con il perno.",
        "Seduto sul tappetino, piedi sul poggiapiedi, ginocchia appena piegate, busto dritto.",
        "Tira la maniglia verso il petto portando i gomiti dietro e stringendo le scapole, in 1–2 secondi.",
        "Torna in 3 secondi fino a braccia tese senza piegarti in avanti."
      ],
      cues: [
        "Il busto resta fermo: niente dondolio.",
        "Prima le scapole, poi i gomiti.",
        "Spalle basse, lontane dalle orecchie."
      ],
      errors: [
        { e: "Busto che va avanti e indietro", fix: "Carico più basso, busto dritto." },
        { e: "Spalle che salgono", fix: "Spingi le spalle in basso prima di tirare." }
      ],
      dose: { sets: 3, reps: "12–15", rest: 75 },
      safety: "Per sederti e rialzarti da terra tieniti al telaio e scendi sulla gamba sana. Se il ginocchio non si piega ancora abbastanza, tieni le gambe più distese.",
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "10–12", rest: 90 } },
        { name: "Pausa al petto", text: "2 secondi fermo con la maniglia al petto.", dose: { sets: 4, reps: 8, rest: 90 } }
      ],
      martial: "La tirata lunga è il ritorno del pugno e la presa che porta a te l'avversario nel clinch."
    },
    {
      id: "un-curl-piedi", area: "upper", gear: "unica", name: "Curl in piedi al cavo basso",
      goal: "Bicipiti con il cavo che tira per tutto il movimento: braccia e presa per il clinch.",
      how: "Barra al cavo basso, in piedi di fronte all'Unica con i palmi verso di te: pieghi i gomiti fino alle spalle senza muoverli.",
      steps: [
        "Barra al gancio basso, carico leggero. In piedi di fronte all'Unica, ginocchia appena piegate.",
        "Palmi verso di te, mani alla larghezza delle spalle, braccia tese.",
        "Porta la barra verso le spalle in 2 secondi, gomiti fermi ai fianchi.",
        "Scendi in 3 secondi fino a braccia tese."
      ],
      cues: [
        "I gomiti non vanno avanti.",
        "Schiena ferma: niente slancio.",
        "Polsi dritti."
      ],
      errors: [
        { e: "Busto che va indietro", fix: "Carico più basso." },
        { e: "Gomiti che salgono", fix: "Gomiti incollati ai fianchi." }
      ],
      dose: { sets: 3, reps: "10–12", rest: 60 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Carico medio", text: "Le ultime 2 ripetizioni dure.", dose: { sets: 3, reps: "8–10", rest: 75 } },
        { name: "Discesa lenta", text: "Discesa in 4 secondi.", dose: { sets: 3, reps: 8, rest: 75 } }
      ],
      martial: "Bicipiti e avambracci tengono la presa sul collo e sul braccio dell'avversario."
    },
    {
      id: "un-kickback", area: "upper", gear: "unica", name: "Tricipiti a 90° al cavo basso",
      goal: "Il tricipite che stende il gomito fino in fondo: lo stesso gesto della fine del pugno.",
      how: "Maniglia al cavo basso, busto piegato in avanti quasi parallelo a terra e una mano sull'imbottitura: stendi l'avambraccio indietro tenendo il gomito vicino al fianco.",
      steps: [
        "Maniglia al gancio basso, carico leggero. In piedi di fronte all'Unica.",
        "Piegati in avanti dall'anca, schiena dritta, ginocchia morbide, una mano sull'imbottitura.",
        "Gomito al fianco: stendi l'avambraccio indietro fino a braccio dritto, in 1–2 secondi.",
        "Torna in 2–3 secondi fino a 90°. Poi l'altro braccio."
      ],
      cues: [
        "Il gomito resta fermo vicino al fianco.",
        "Stringi 1 secondo a braccio teso.",
        "Schiena piatta, collo lungo."
      ],
      errors: [
        { e: "Gomito che scende e sale", fix: "Meno carico: si muove solo l'avambraccio." },
        { e: "Schiena che si arrotonda", fix: "Spingi il sedere indietro, mano ferma sull'imbottitura." }
      ],
      dose: { sets: 3, reps: 12, rest: 45, perSide: true },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Tenuta a braccio teso", text: "1 secondo fermo in fondo.", dose: { sets: 3, reps: 10, rest: 45, perSide: true } },
        { name: "Carico medio", text: "5 kg in più, stesso controllo.", dose: { sets: 3, reps: 10, rest: 60, perSide: true } }
      ],
      martial: "Il pugno arriva quando il gomito si stende del tutto: il tricipite dà lo schiocco finale del diretto."
    },
    {
      id: "un-pullover", area: "core", gear: "unica", name: "Pullover alla lat machine",
      goal: "Dorsali e addome insieme: le braccia scendono a gomiti piegati e la pancia tiene fermo il busto.",
      how: "Barra della lat machine al gancio, seduto con la schiena allo schienale: mani vicine e gomiti piegati a 90°, porti la barra dall'alto fino sotto il petto senza aprire i gomiti.",
      steps: [
        "Barra della lat machine al gancio, carico leggero. Seduto con la schiena allo schienale.",
        "Mani vicine sulla barra, gomiti piegati a 90° e alti davanti al viso.",
        "Porta la barra in basso fino sotto il petto tenendo i gomiti allo stesso angolo, in 2 secondi; espira e stringi la pancia.",
        "Torna su in 3 secondi senza staccare la schiena."
      ],
      cues: [
        "L'angolo dei gomiti non cambia: lavorano spalle e dorsali, non i tricipiti.",
        "Costole giù: la pancia tiene ferma la schiena.",
        "Schiena sempre allo schienale."
      ],
      errors: [
        { e: "Gomiti che si aprono e si stendono", fix: "Carico più basso: tieni i 90°." },
        { e: "Schiena che si stacca", fix: "Espira e contrai la pancia mentre tiri." }
      ],
      dose: { sets: 3, reps: 12, rest: 60 },
      levels: [
        { name: "Carico leggero", text: "Per imparare il movimento." },
        { name: "Risalita lenta", text: "Su in 4 secondi.", dose: { sets: 3, reps: 10, rest: 60 } },
        { name: "Carico medio", text: "5 kg in più, stesso controllo.", dose: { sets: 3, reps: 10, rest: 75 } }
      ],
      martial: "Tirare in basso con la pancia contratta è il gesto delle prese e delle proiezioni: dorsali e addome lavorano insieme."
    },

    /* ------------------------------------------------------------------ PARTE ALTA */
    {
      id: "floor-press", area: "upper", name: "Distensioni a terra con manubri",
      goal: "Petto, spalle e tricipiti con le gambe distese: mentre lavori la parte alta, il ginocchio sta dritto.",
      how: "Sdraiato a terra con un manubrio per mano, li spingi in alto e li riabbassi finché i gomiti sfiorano il pavimento.",
      steps: [
        "Sdraiato sulla schiena con le gambe distese (ottimo per il ginocchio), o piegate se la schiena lo chiede.",
        "Manubri sopra il petto, braccia tese, polsi dritti.",
        "Scendi in 2–3 secondi finché i gomiti sfiorano il pavimento, a 45° dal busto.",
        "Un attimo fermo e spingi in alto."
      ],
      cues: [
        "Gomiti a 45° dal corpo, non aperti a T.",
        "Scapole strette indietro e in basso.",
        "Porta ogni serie a 1–3 ripetizioni dal cedimento: con manubri leggeri è così che il muscolo cresce."
      ],
      errors: [
        { e: "Gomiti che rimbalzano a terra", fix: "Sfiorano e si fermano un attimo." },
        { e: "Polsi piegati", fix: "Nocche verso il soffitto, polso dritto sopra il gomito." }
      ],
      dose: { sets: 3, reps: "10–15", rest: 90 },
      levels: [
        { name: "Manubri leggeri", text: "Per imparare il movimento." },
        { name: "Manubri più pesanti", text: "Il peso con cui arrivi a 10–15 ripetizioni vicino al cedimento.", dose: { sets: 4, reps: "10–15", rest: 90 } },
        { name: "Discesa lenta e pausa", text: "Discesa in 4 secondi e 2 secondi fermo con i gomiti a terra.", dose: { sets: 4, reps: "8–12", rest: 90 } },
        { name: "Un braccio alla volta", text: "Un manubrio solo, l'altro braccio a terra: lavora anche il tronco.", dose: { sets: 3, reps: "8–12", rest: 75, perSide: true } }
      ],
      martial: "Forza di spinta per il diretto, per allontanare un avversario e per uscire da sotto a terra."
    },
    {
      id: "piegamenti", area: "upper", name: "Piegamenti",
      goal: "La spinta classica del combattente, a corpo libero.",
      how: "Mani a terra (o su un rialzo) e corpo dritto come una tavola: scendi con il petto e risali.",
      steps: [
        "Mani poco più larghe delle spalle, sul tavolo, sul divano o a terra secondo il livello.",
        "Corpo dritto dalla testa ai talloni, pancia e glutei contratti, gambe tese.",
        "Scendi in 2 secondi fino a sfiorare il bordo (o il pavimento) con il petto, gomiti a 45°.",
        "Spingi via il pavimento e risali."
      ],
      cues: [
        "Gambe tese: niente piegamenti in ginocchio se appoggiare il ginocchio dà fastidio, usa un rialzo.",
        "Il bacino non cade e non sale.",
        "Ogni serie vicino al cedimento, con la forma pulita."
      ],
      errors: [
        { e: "Bacino che cade", fix: "Contrai glutei e pancia, o usa un rialzo più alto." },
        { e: "Mezzo movimento", fix: "Petto fino al bordo o a terra: meglio un rialzo più alto con il movimento completo." }
      ],
      dose: { sets: 3, reps: "8–15", rest: 90 },
      levels: [
        { name: "Mani sul tavolo", text: "Corpo molto inclinato, facile." },
        { name: "Mani su una sedia", text: "Più in basso." },
        { name: "A terra", text: "Piegamenti classici." },
        { name: "A terra con pausa", text: "Un secondo fermo a un centimetro da terra.", dose: { sets: 4, reps: "8–12", rest: 90 } },
        { name: "Piedi rialzati", text: "Piedi sul divano: più carico su spalle e petto alto.", dose: { sets: 4, reps: "8–12", rest: 90 } }
      ],
      martial: "Spinta, spalle che reggono la guardia e tronco rigido: i piegamenti sono l'esercizio base di ogni palestra di combattimento."
    },
    {
      id: "rematore", area: "upper", name: "Rematore con manubrio",
      goal: "Dorsali e parte alta della schiena: bilanciano la spinta dei pugni e tengono le spalle sane.",
      how: "Una mano su un tavolo (o sul corrimano del tapis spento), busto inclinato: tiri il manubrio verso il fianco.",
      steps: [
        "Mano libera su un tavolo o sul corrimano del tapis spento, busto inclinato in avanti, piedi sfalsati e ginocchia appena sbloccate (niente ginocchio sulla panca).",
        "Manubrio appeso sotto la spalla, schiena dritta.",
        "Tira il gomito verso il fianco, portando il manubrio all'altezza della tasca.",
        "Un attimo fermo, poi scendi in 2 secondi allungando la spalla."
      ],
      cues: [
        "Tira con il gomito, non con la mano.",
        "Il busto non ruota per aiutarti.",
        "Vicino al cedimento a ogni serie."
      ],
      errors: [
        { e: "Busto che gira", fix: "Peso più leggero, busto fermo." },
        { e: "Spalla che sale verso l'orecchio", fix: "Spalla lontana dall'orecchio: la scapola scivola verso la tasca dei pantaloni." }
      ],
      dose: { sets: 3, reps: "10–15", rest: 75, perSide: true },
      levels: [
        { name: "Manubrio leggero", text: "Per imparare il movimento." },
        { name: "Manubrio pesante", text: "Il più pesante che hai, con la forma pulita.", dose: { sets: 4, reps: "10–15", rest: 75, perSide: true } },
        { name: "Pausa in alto", text: "2 secondi fermo con il manubrio al fianco.", dose: { sets: 4, reps: "8–12", rest: 75, perSide: true } },
        { name: "Discesa lenta", text: "Discesa in 4 secondi e pausa in alto: per quando il manubrio è diventato leggero.", dose: { sets: 4, reps: "10–12", rest: 75, perSide: true } }
      ],
      martial: "La schiena riporta il pugno in guardia e regge le prese nel corpo a corpo."
    },
    {
      id: "rematore-tavolo", area: "upper", name: "Rematore sotto il tavolo",
      goal: "Trazioni orizzontali a corpo libero: schiena e bicipiti con il peso del corpo.",
      how: "Sdraiato sotto un tavolo robusto, ti afferri al bordo e tiri il petto verso il tavolo.",
      steps: [
        "Controlla che il tavolo sia pesante e non si ribalti: provalo prima tirando forte da seduto. Mai tavoli leggeri o di plastica.",
        "Sdraiato sotto, mani al bordo alla larghezza delle spalle.",
        "Corpo dritto (ginocchia piegate al primo livello): tira finché il petto arriva vicino al bordo.",
        "Scendi in 2 secondi a braccia tese."
      ],
      cues: [
        "Corpo rigido come nel plank.",
        "Scapole indietro prima di piegare le braccia.",
        "Se non hai un tavolo adatto, fai il rematore con manubrio."
      ],
      errors: [
        { e: "Bacino che cade", fix: "Contrai glutei e pancia, o piega le ginocchia." },
        { e: "Mento proteso verso il tavolo", fix: "Tira il petto, non il mento." }
      ],
      dose: { sets: 3, reps: "6–12", rest: 90 },
      safety: "Il tavolo deve essere stabile. Se dondola anche poco, lascia perdere questo esercizio.",
      levels: [
        { name: "Ginocchia piegate", text: "Piedi a terra vicini, ginocchia piegate: più facile." },
        { name: "Gambe tese", text: "Talloni a terra, corpo dritto." },
        { name: "Pausa in alto", text: "2 secondi con il petto vicino al tavolo." },
        { name: "Piedi rialzati", text: "Talloni su una sedia.", dose: { sets: 4, reps: "6–10", rest: 90 } }
      ],
      martial: "Tirare il proprio peso è la base delle prese, del clinch e della lotta."
    },
    {
      id: "lento", area: "upper", name: "Lento avanti da seduto",
      goal: "Spalle forti e resistenti: tenere la guardia alta per tre minuti è lavoro delle spalle.",
      how: "Seduto su una sedia con lo schienale, spingi i manubri sopra la testa e li riabbassi alle spalle.",
      steps: [
        "Seduto con la schiena contro lo schienale, piedi a terra.",
        "Manubri all'altezza delle spalle, palmi in avanti o uno verso l'altro.",
        "Spingi in alto fino a braccia quasi tese, senza inarcare la schiena.",
        "Scendi in 2–3 secondi fino all'altezza del mento."
      ],
      cues: [
        "Pancia contratta, costole giù.",
        "I manubri salgono in linea con le orecchie.",
        "Vicino al cedimento a ogni serie."
      ],
      errors: [
        { e: "Schiena inarcata", fix: "Peso più leggero, glutei contro lo schienale." },
        { e: "Mezzo movimento", fix: "Scendi fino al mento." }
      ],
      dose: { sets: 3, reps: "8–12", rest: 90 },
      levels: [
        { name: "Leggero", text: "Per imparare il movimento." },
        { name: "Pesante", text: "Il peso con cui fai 8–12 ripetizioni vicino al cedimento.", dose: { sets: 4, reps: "8–12", rest: 90 } },
        { name: "Un braccio alla volta", text: "Alternato, il tronco resta fermo.", dose: { sets: 3, reps: "8–12", rest: 75, perSide: true } },
        { name: "Discesa lenta", text: "Discesa in 4 secondi.", dose: { sets: 4, reps: "8–10", rest: 90 } }
      ],
      martial: "Guardia alta fino alla fine del round, ganci e montanti con spalle che non cedono."
    },
    {
      id: "alzate-laterali", area: "upper", name: "Alzate laterali",
      goal: "Il deltoide laterale: spalle più larghe e articolazione più protetta.",
      how: "Seduto o in piedi, sollevi i manubri di lato fino all'altezza delle spalle.",
      steps: [
        "Seduto, o in piedi con le ginocchia morbide, manubri leggeri lungo i fianchi.",
        "Gomiti appena piegati, solleva di lato fino all'altezza delle spalle.",
        "Il mignolo è alla stessa altezza del pollice, non più su.",
        "Scendi in 3 secondi."
      ],
      cues: [
        "Peso leggero e molte ripetizioni: qui funziona bene arrivare vicino al cedimento.",
        "Spalle lontane dalle orecchie.",
        "Niente slancio con il busto."
      ],
      errors: [
        { e: "Slancio", fix: "Seduto e più leggero." },
        { e: "Mani sopra le spalle", fix: "Ti fermi all'altezza delle spalle." }
      ],
      dose: { sets: 3, reps: "12–20", rest: 60 },
      levels: [
        { name: "Leggero", text: "Manubri leggeri." },
        { name: "Quattro serie", text: "4 serie vicino al cedimento.", dose: { sets: 4, reps: "12–20", rest: 60 } },
        { name: "Pausa in alto", text: "1 secondo fermo in alto.", dose: { sets: 4, reps: "10–15", rest: 60 } }
      ],
      martial: "Spalle protette per i ganci e per reggere la guardia."
    },
    {
      id: "curl", area: "upper", name: "Curl con manubri",
      goal: "Bicipiti e avambracci: braccia più forti per il clinch e per le prese.",
      how: "In piedi o seduto, pieghi i gomiti portando i manubri alle spalle.",
      steps: [
        "Manubri lungo i fianchi, gomiti vicini al corpo.",
        "Piega i gomiti fino a portare i manubri alle spalle, senza muovere i gomiti.",
        "Stringi un attimo in alto.",
        "Scendi in 3 secondi fino a braccia tese."
      ],
      cues: [
        "Gomiti fermi ai fianchi.",
        "Alterna la presa classica (palmi in alto) e quella a martello (palmi uno verso l'altro).",
        "Vicino al cedimento."
      ],
      errors: [
        { e: "Slancio con la schiena", fix: "Seduto contro lo schienale." },
        { e: "Discesa a peso morto", fix: "3 secondi in discesa." }
      ],
      dose: { sets: 3, reps: "10–15", rest: 60 },
      levels: [
        { name: "Classico", text: "Palmi in alto." },
        { name: "Classico e martello", text: "Una serie classica e una a martello, alternate.", dose: { sets: 4, reps: "10–15", rest: 60 } },
        { name: "Discesa lenta", text: "Discesa in 4 secondi.", dose: { sets: 4, reps: "8–12", rest: 60 } }
      ],
      martial: "Prese più solide nel clinch e nella lotta, gomiti protetti quando pari."
    },
    {
      id: "tricipiti", area: "upper", name: "Estensioni per i tricipiti",
      goal: "Tricipiti: la forza che stende il braccio nel pugno.",
      how: "Seduto, un manubrio tenuto con due mani dietro la testa: stendi le braccia verso l'alto.",
      steps: [
        "Seduto con la schiena appoggiata, un manubrio tenuto con due mani sopra la testa.",
        "Gomiti verso l'alto e vicini alla testa.",
        "Scendi dietro la testa in 3 secondi.",
        "Stendi le braccia senza muovere i gomiti."
      ],
      cues: [
        "Si muovono solo gli avambracci.",
        "Costole giù, niente schiena inarcata.",
        "Vicino al cedimento."
      ],
      errors: [
        { e: "Gomiti che si aprono", fix: "Peso più leggero, gomiti stretti." },
        { e: "Schiena inarcata", fix: "Pancia contratta e schiena contro lo schienale." }
      ],
      dose: { sets: 3, reps: "10–15", rest: 60 },
      levels: [
        { name: "Due mani", text: "Un manubrio tenuto con due mani." },
        { name: "Da sdraiato", text: "A terra, un manubrio per mano: li porti verso le orecchie e stendi le braccia." },
        { name: "Discesa lenta", text: "Discesa in 4 secondi.", dose: { sets: 4, reps: "8–12", rest: 60 } }
      ],
      martial: "Jab e diretto finiscono con il tricipite che stende il braccio: più forza qui vuol dire un pugno che arriva teso e veloce."
    },
    {
      id: "pullover", area: "upper", name: "Pullover a terra",
      goal: "Dorsali e gabbia toracica, con le gambe distese.",
      how: "Sdraiato a terra con un manubrio tenuto con due mani sopra il petto: lo porti dietro la testa a braccia quasi tese e torni su.",
      steps: [
        "Sdraiato con le gambe distese, manubrio tenuto con due mani sopra il petto, gomiti appena piegati.",
        "Porta il manubrio dietro la testa in 3 secondi, fin dove la schiena non si inarca.",
        "Senti allungare i dorsali sotto le ascelle.",
        "Riporta il manubrio sopra il petto tirando con i dorsali."
      ],
      cues: [
        "Costole giù, schiena appoggiata.",
        "I gomiti restano piegati sempre allo stesso modo.",
        "Lento e controllato."
      ],
      errors: [
        { e: "Schiena che si stacca", fix: "Fermati prima dietro la testa." },
        { e: "Gomiti che si piegano e si stendono", fix: "È un esercizio di spalla: angolo del gomito fisso." }
      ],
      dose: { sets: 3, reps: "10–15", rest: 60 },
      levels: [
        { name: "Leggero", text: "Per imparare il movimento." },
        { name: "Pesante", text: "Il manubrio più pesante che controlli.", dose: { sets: 4, reps: "10–15", rest: 60 } },
        { name: "Pausa dietro la testa", text: "1 secondo fermo in allungamento.", dose: { sets: 3, reps: "10–12", rest: 60 } }
      ],
      martial: "Dorsali che tirano giù i gomiti per coprire il corpo e che chiudono le prese."
    },
    {
      id: "ytw", area: "upper", name: "Y-T-W a pancia in giù",
      goal: "Trapezio basso e muscoli che stabilizzano la scapola: spalle sane per tirare migliaia di pugni.",
      how: "A pancia in giù sollevi le braccia formando una Y, poi una T, poi una W, con i pollici in alto.",
      steps: [
        "A pancia in giù a terra, fronte su un asciugamano, gambe distese.",
        "Y: braccia avanti a V, pollici in alto: solleva di pochi centimetri e tieni 2 secondi.",
        "T: braccia aperte di lato, stessa tenuta.",
        "W: gomiti piegati, stringi le scapole verso le tasche dei pantaloni."
      ],
      cues: [
        "Pochi centimetri bastano.",
        "Collo lungo, sguardo a terra.",
        "Senti il lavoro tra le scapole, non sul collo."
      ],
      errors: [
        { e: "Testa che si alza", fix: "Fronte sull'asciugamano." },
        { e: "Spalle verso le orecchie", fix: "Scapole giù prima di salire." }
      ],
      dose: { sets: 2, reps: "8 per lettera", rest: 45 },
      levels: [
        { name: "Senza peso", text: "Solo le braccia." },
        { name: "Con 0,5–1 kg", text: "Bottigliette o manubri leggerissimi." },
        { name: "Tenuta 5 secondi", text: "5 secondi per posizione.", dose: { sets: 3, reps: "6 per lettera", rest: 45 } }
      ],
      martial: "Spalle stabili per ganci e parate, e per non farti male tirando a vuoto nello shadow."
    },
    {
      id: "contadino", area: "upper", name: "Camminata del contadino",
      goal: "Presa forte e passo corretto: camminare con un carico ti obbliga a stendere bene il ginocchio a ogni passo.",
      how: "Un manubrio pesante per mano, cammini a passi normali con il busto alto e il ginocchio che si stende del tutto quando il tallone tocca terra.",
      steps: [
        "Un manubrio per mano, il più pesante che la presa regga per 30–40 secondi.",
        "Spalle basse e indietro, busto alto.",
        "Cammina a passi normali: tallone, pianta, punta. Il ginocchio dell'operata si stende quando il tallone tocca.",
        "Gira con piccoli passi, senza ruotare sul piede piantato."
      ],
      cues: [
        "Passi uguali per le due gambe: contali a voce.",
        "Stringi i manici come per strizzarli.",
        "Al livello «valigia» il manubrio è in una mano sola e il tronco non si piega di lato."
      ],
      errors: [
        { e: "Ginocchio sempre un po' piegato", fix: "Rallenta e pensa «tallone e ginocchio dritto» a ogni passo dell'operata." },
        { e: "Spalle in avanti", fix: "Petto aperto, scapole indietro." }
      ],
      dose: { sets: 3, work: 40, rest: 60 },
      levels: [
        { name: "Due manubri leggeri", text: "30 secondi di camminata lenta, attenzione al passo.", dose: { sets: 3, work: 30, rest: 60 } },
        { name: "Due manubri pesanti", text: "40 secondi." },
        { name: "Valigia", text: "Un manubrio solo, 30 secondi per lato: lavora anche il fianco.", dose: { sets: 3, work: 30, rest: 45, perSide: true } },
        { name: "Pesanti e lunghi", text: "60 secondi con i manubri più pesanti.", dose: { sets: 3, work: 60, rest: 75 } }
      ],
      martial: "Una presa che non molla nel clinch e un passo sicuro: due cose che servono a ogni combattente."
    },

    /* ------------------------------------------------------------------ TRONCO */
    {
      id: "dead-bug", area: "core", name: "Dead bug",
      goal: "Tronco stabile: braccia e gambe si muovono, la schiena resta ferma.",
      how: "Sdraiato con le braccia verso il soffitto e le gambe sollevate: allunghi braccio e gamba opposti senza staccare la schiena.",
      steps: [
        "Sdraiato, braccia verso il soffitto, anche e ginocchia piegate a 90° in aria.",
        "Schiena bassa schiacciata a terra, pancia contratta.",
        "Allunga lentamente un braccio dietro la testa e la gamba opposta in avanti.",
        "Torna al centro e cambia lato."
      ],
      cues: [
        "Espira mentre allunghi.",
        "Se la schiena si stacca, allunga meno.",
        "3 secondi per allungare, 1 per tornare."
      ],
      errors: [
        { e: "Schiena inarcata", fix: "Movimento più corto, o solo le braccia." },
        { e: "Fretta", fix: "3 secondi fuori, 1 dentro." }
      ],
      dose: { sets: 3, reps: "8 per lato", rest: 45 },
      safety: "Le ginocchia piegate in aria non caricano il ginocchio; se però danno fastidio, appoggia il tallone della gamba operata su una sedia.",
      levels: [
        { name: "Solo braccia", text: "Gambe ferme in aria, si muovono le braccia." },
        { name: "Braccio e gamba", text: "Braccio e gamba opposti." },
        { name: "Con manubrio", text: "Un manubrio leggero tenuto con due mani sopra il petto; si muovono le gambe, alternate." },
        { name: "Gamba tesa", text: "La gamba si allunga tesa fino a sfiorare il pavimento.", dose: { sets: 3, reps: "6 per lato", rest: 45 } }
      ],
      martial: "Un tronco che non si piega porta la forza delle gambe nei pugni e incassa meglio i colpi al corpo."
    },
    {
      id: "plank-laterale", area: "core", name: "Plank laterale",
      goal: "Fianchi e obliqui: stabilità laterale per le spinte e le rotazioni.",
      how: "Sul fianco, appoggiato sull'avambraccio, sollevi il bacino e tieni il corpo dritto.",
      steps: [
        "Sul fianco, gomito sotto la spalla.",
        "Primo livello: ginocchia piegate e appoggiate di lato; poi gambe tese con i piedi uno sull'altro.",
        "Solleva il bacino fino a una linea dritta.",
        "Tieni il tempo respirando, poi cambia lato."
      ],
      cues: [
        "Il bacino non cade e non va indietro.",
        "Spalla lontana dall'orecchio.",
        "Respira: non trattenere il fiato."
      ],
      errors: [
        { e: "Bacino che cade", fix: "Tempo più corto o ginocchia appoggiate." },
        { e: "Busto ruotato verso il pavimento", fix: "Petto aperto di lato, spalle una sopra l'altra." }
      ],
      dose: { sets: 3, work: 30, rest: 30, perSide: true },
      levels: [
        { name: "Sulle ginocchia", text: "Ginocchia piegate a terra di lato, senza peso sulla rotula.", dose: { sets: 3, work: 20, rest: 30, perSide: true } },
        { name: "Gambe tese", text: "30 secondi." },
        { name: "45 secondi", text: "Gambe tese.", dose: { sets: 3, work: 45, rest: 30, perSide: true } },
        { name: "Gamba sollevata", text: "Con la gamba di sopra sollevata." }
      ],
      martial: "Fianchi forti per il gancio al corpo e per resistere alle spinte laterali."
    },
    {
      id: "hollow", area: "core", name: "Barchetta",
      goal: "Addome in tenuta con le gambe distese: mentre lavora la pancia, il ginocchio sta dritto.",
      how: "Sdraiato, schiena bassa a terra: sollevi spalle e gambe distese di pochi centimetri e tieni.",
      steps: [
        "Sdraiato, braccia lungo i fianchi o in avanti.",
        "Schiaccia la schiena bassa a terra.",
        "Solleva spalle e gambe distese di pochi centimetri, ginocchia dritte.",
        "Tieni il tempo respirando corto."
      ],
      cues: [
        "La schiena bassa non si stacca mai.",
        "Gambe più in alto vuol dire più facile.",
        "Ginocchia dritte: è anche lavoro per l'estensione."
      ],
      errors: [
        { e: "Schiena che si stacca", fix: "Gambe più alte o leggermente piegate." },
        { e: "Collo teso", fix: "Mento leggermente verso il petto, sguardo alle ginocchia." }
      ],
      dose: { sets: 3, work: 20, rest: 40 },
      levels: [
        { name: "Gambe alte", text: "Gambe a 45°." },
        { name: "Gambe basse", text: "Gambe a 15–20 cm da terra." },
        { name: "Braccia avanti, 30 secondi", text: "Braccia sopra la testa.", dose: { sets: 3, work: 30, rest: 40 } }
      ],
      martial: "È la base dell'addome di ginnasti e lottatori: incassare e fare ponte partono da qui."
    },


    /* ------------------------------------------------------------------ STRETCHING FINALE
     * A fine sessione, a muscoli caldi: allungamenti tenuti 30–45 secondi, tirare leggero e mai dolore.
     */
    {
      id: "st-quadricipite", area: "cool", name: "Allungamento del quadricipite in piedi",
      goal: "Allungare la parte davanti della coscia dopo le gambe; per l'operata è anche lavoro di piega, fin dove arriva senza dolore.",
      how: "In piedi tenendoti al telaio, porti il tallone verso il sedere tenendo la caviglia con la mano (o con un asciugamano) e le ginocchia vicine.",
      steps: [
        "In piedi, mano al telaio dell'Unica o al muro, peso sulla gamba d'appoggio.",
        "Prendi la caviglia (o un asciugamano attorno alla caviglia, se la piega non arriva) e porta il tallone verso il sedere.",
        "Ginocchia vicine e bacino in dentro: senti tirare davanti alla coscia.",
        "Tieni il tempo respirando lento, poi l'altra gamba."
      ],
      cues: [
        "Il ginocchio punta a terra, non in avanti.",
        "Tirare leggero, mai dolore.",
        "Con l'operata usa l'asciugamano finché la piega non arriva alla mano."
      ],
      errors: [
        { e: "Schiena inarcata", fix: "Bacino in dentro: l'allungamento si sente subito di più." },
        { e: "Tallone tirato con forza sull'operata", fix: "Fermati dove senti tirare: la piega si guadagna un po' alla volta." }
      ],
      dose: { sets: 2, work: 30, rest: 10, perSide: true },
      safety: "Sull'operata solo fin dove la piega arriva senza dolore. Fastidio davanti alla rotula: fermati prima.",
      levels: [
        { name: "Con l'asciugamano", text: "Asciugamano attorno alla caviglia: tiri fin dove arriva." },
        { name: "Con la mano", text: "Prendi la caviglia con la mano." },
        { name: "45 secondi", text: "Più tempo, stesso tirare leggero.", dose: { sets: 2, work: 45, rest: 10, perSide: true } }
      ],
      martial: "Un quadricipite morbido lascia salire la gamba del calcio frontale e chiudere la camera del circolare."
    },
    {
      id: "st-petto", area: "cool", name: "Allungamento del petto al telaio",
      goal: "Aprire petto e spalle dopo le spinte: le spalle tornano indietro e la guardia resta dritta.",
      how: "Avambraccio appoggiato al telaio dell'Unica (o a uno stipite) con il gomito all'altezza della spalla: fai un passo avanti e ruoti il busto dalla parte opposta.",
      steps: [
        "Di fianco al telaio, avambraccio appoggiato in verticale, gomito all'altezza della spalla.",
        "Piccolo passo avanti con la gamba dalla stessa parte.",
        "Ruota piano il busto dall'altra parte finché senti tirare il petto.",
        "Tieni respirando, poi l'altro braccio."
      ],
      cues: [
        "Spalla bassa, lontana dall'orecchio.",
        "Tirare leggero, mai dolore davanti alla spalla.",
        "Il busto ruota, non si piega."
      ],
      errors: [
        { e: "Gomito troppo alto", fix: "Gomito all'altezza della spalla o poco sotto." },
        { e: "Spalla che va avanti", fix: "Scapola indietro prima di ruotare." }
      ],
      dose: { sets: 2, work: 30, rest: 10, perSide: true },
      levels: [
        { name: "30 secondi", text: "Gomito all'altezza della spalla." },
        { name: "Gomito più alto", text: "Gomito appena sopra la spalla: lavora la parte bassa del petto." },
        { name: "45 secondi", text: "Più tempo, stesso tirare leggero.", dose: { sets: 2, work: 45, rest: 10, perSide: true } }
      ],
      martial: "Un petto aperto tiene le spalle indietro in guardia e allunga il diretto."
    },
    {
      id: "st-dorsali", area: "cool", name: "Allungamento dei dorsali al telaio",
      goal: "Allungare dorsali e schiena alta dopo le tirate: le braccia tornano a salire sopra la testa senza tirare.",
      how: "Mani al telaio dell'Unica (o al bordo di un tavolo stabile) all'altezza dei fianchi, passi indietro e spingi il sedere indietro con la schiena dritta e le braccia tese.",
      steps: [
        "Mani al telaio all'altezza dei fianchi, larghe come le spalle.",
        "Passi indietro finché braccia e busto sono in linea.",
        "Spingi il sedere indietro e il petto verso terra, ginocchia morbide.",
        "Tieni respirando; ai livelli alti sposta il sedere su un lato e poi sull'altro."
      ],
      cues: [
        "Schiena dritta, non arrotondata.",
        "Ginocchia morbide: tira la schiena, non dietro le cosce.",
        "Testa tra le braccia."
      ],
      errors: [
        { e: "Schiena tonda", fix: "Petto verso terra e sedere indietro." },
        { e: "Braccia piegate", fix: "Un passo indietro in più." }
      ],
      dose: { sets: 2, work: 30, rest: 10 },
      levels: [
        { name: "30 secondi", text: "Busto e braccia in linea." },
        { name: "Con i lati", text: "Sedere a destra e a sinistra, metà tempo per lato.", dose: { sets: 2, work: 40, rest: 10 } },
        { name: "45 secondi", text: "Più tempo, stesso tirare leggero.", dose: { sets: 2, work: 45, rest: 10 } }
      ],
      martial: "Dorsali allungati lasciano le braccia libere sopra la testa: per le parate alte e le prese."
    },
    {
      id: "st-braccia", area: "cool", name: "Allungamento di tricipiti e bicipiti",
      goal: "Allungare le braccia dopo la sessione: il tricipite con il gomito sopra la testa, il bicipite con il palmo al telaio.",
      how: "Due posizioni annunciate dal timer per ogni braccio: gomito sopra la testa per il tricipite, poi palmo al telaio (o al muro) dietro di te e braccio teso per il bicipite.",
      steps: [
        "Tricipite: alza il braccio, piega il gomito e porta la mano tra le scapole.",
        "Con l'altra mano spingi piano il gomito verso la testa.",
        "Bicipite: palmo al telaio all'altezza della spalla, braccio teso, dita indietro.",
        "Ruota il busto dall'altra parte finché senti tirare davanti al braccio, poi l'altro braccio."
      ],
      cues: [
        "Tirare leggero, mai dolore al gomito o alla spalla.",
        "Spalle basse.",
        "Respira lento."
      ],
      errors: [
        { e: "Gomito spinto con forza", fix: "Basta la mano appoggiata: il peso del braccio fa il resto." },
        { e: "Braccio piegato nel bicipite", fix: "Gomito teso e palmo piatto sul telaio." }
      ],
      dose: { sets: 2, work: 30, rest: 10, perSide: true, tasks: ["Tricipite: gomito sopra la testa", "Bicipite: palmo al telaio, braccio teso"] },
      levels: [
        { name: "30 secondi", text: "Una posizione per serie." },
        { name: "Con gli avambracci", text: "In più: palmo in fuori, dita tirate indietro con l'altra mano.", dose: { sets: 3, work: 30, rest: 10, perSide: true, tasks: ["Tricipite: gomito sopra la testa", "Bicipite: palmo al telaio, braccio teso", "Avambraccio: dita tirate indietro"] } },
        { name: "45 secondi", text: "Più tempo, stesso tirare leggero.", dose: { sets: 3, work: 45, rest: 10, perSide: true, tasks: ["Tricipite: gomito sopra la testa", "Bicipite: palmo al telaio, braccio teso", "Avambraccio: dita tirate indietro"] } }
      ],
      martial: "Braccia sciolte dopo il lavoro tornano veloci nei colpi del giorno dopo."
    },
    {
      id: "st-cobra", area: "cool", name: "Cobra",
      goal: "Allungare l'addome e muovere la schiena all'indietro dopo gli addominali; le gambe restano tese a terra, buono anche per il ginocchio.",
      how: "Steso a pancia in giù, mani sotto le spalle: spingi su il petto tenendo il bacino a terra.",
      steps: [
        "A pancia in giù, mani sotto le spalle, gambe tese e collo lungo.",
        "Spingi con le mani e solleva il petto, il bacino resta appoggiato.",
        "Spalle basse e sguardo avanti: senti allungare la pancia.",
        "Tieni respirando, poi scendi piano."
      ],
      cues: [
        "Bacino sempre a terra.",
        "Spalle lontane dalle orecchie.",
        "Glutei rilassati."
      ],
      errors: [
        { e: "Fastidio alla schiena bassa", fix: "Torna sugli avambracci e sali di meno." },
        { e: "Collo piegato all'indietro", fix: "Sguardo avanti, non al soffitto." }
      ],
      dose: { sets: 2, work: 30, rest: 10 },
      safety: "Se senti dolore alla schiena, resta sugli avambracci.",
      levels: [
        { name: "Sugli avambracci", text: "Appoggiato sui gomiti: più dolce per la schiena." },
        { name: "Sulle mani", text: "Braccia tese, solo fin dove il bacino resta a terra." },
        { name: "45 secondi", text: "Più tempo, stesso tirare leggero.", dose: { sets: 2, work: 45, rest: 10 } }
      ],
      martial: "Una pancia elastica incassa meglio e lascia girare il busto nei colpi."
    },
    {
      id: "st-fianchi", area: "cool", name: "Allungamento laterale in piedi",
      goal: "Allungare i fianchi e i dorsali di lato dopo addome e schiena.",
      how: "In piedi a gambe larghe, un braccio sopra la testa: ti pieghi di lato dalla parte opposta, senza ruotare.",
      steps: [
        "In piedi, piedi più larghi delle spalle, ginocchia morbide.",
        "Alza un braccio sopra la testa, l'altra mano sul fianco.",
        "Piegati di lato dalla parte della mano sul fianco, come scivolando lungo un muro.",
        "Tieni respirando nel fianco che si apre, poi l'altro lato."
      ],
      cues: [
        "Non ruotare: il busto resta di fronte.",
        "Il bacino resta fermo sopra i piedi.",
        "Respira nel fianco che si allunga."
      ],
      errors: [
        { e: "Busto che va avanti", fix: "Spalle e bacino sulla stessa linea, come tra due vetri." },
        { e: "Ginocchia bloccate", fix: "Ginocchia morbide." }
      ],
      dose: { sets: 2, work: 30, rest: 10, perSide: true },
      levels: [
        { name: "30 secondi", text: "Una mano sul fianco." },
        { name: "Mani unite", text: "Mani unite sopra la testa: tira di più." },
        { name: "45 secondi", text: "Più tempo, stesso tirare leggero.", dose: { sets: 2, work: 45, rest: 10, perSide: true } }
      ],
      martial: "Fianchi lunghi lasciano salire il calcio laterale e girare il busto."
    },
    /* ------------------------------------------------------------------ TECNICA MARZIALE */
    {
      id: "shadow-seduto", area: "martial", name: "Shadow da seduto",
      goal: "Allenare mani, guardia e schivate di busto senza caricare il ginocchio: la tecnica non si ferma mentre la gamba recupera.",
      how: "Seduto su una sedia senza braccioli con i piedi a terra, fai shadow con i pugni: jab, diretto, ganci e montanti, con la rotazione del busto e il ritorno in guardia.",
      steps: [
        "Seduto sul bordo della sedia, piedi a terra, busto dritto, mani in guardia, mento basso.",
        "Tira i colpi ruotando busto e spalla: il pugno parte dalla guardia e torna alla guardia.",
        "Espira a ogni colpo.",
        "Segui il compito del round."
      ],
      cues: [
        "Il pugno torna in guardia più veloce di come parte.",
        "La mano che non colpisce resta a proteggere il viso.",
        "La rotazione viene dal busto: le gambe restano ferme."
      ],
      errors: [
        { e: "Mano che scende dopo il colpo", fix: "Pensa «colpisci e torna» ad alta voce." },
        { e: "Braccia rigide", fix: "Spalle sciolte, pugno stretto solo all'impatto." }
      ],
      dose: { sets: 3, work: 120, rest: 45, tasks: ["Solo jab e diretto: precisione e ritorno in guardia.", "Aggiungi ganci e montanti: 1-2-3 e 1-2-5-2.", "Dopo ogni combinazione una schivata di busto a destra o a sinistra."] },
      levels: [
        { name: "3 round da 2 minuti", text: "Ritmo tecnico." },
        { name: "3 round da 3 minuti", text: "La durata di un round vero.", dose: { sets: 3, work: 180, rest: 60, tasks: ["Jab e diretto con ritorno in guardia.", "Combinazioni con ganci e montanti.", "Combinazioni e schivate di busto."] } },
        { name: "Ritmo veloce", text: "Ogni 30 secondi, 10 secondi a tutta velocità.", dose: { sets: 4, work: 120, rest: 45, tasks: ["10 secondi veloci e 20 tecnici: colpi dritti.", "10 secondi veloci e 20 tecnici: ganci.", "10 secondi veloci e 20 tecnici: montanti.", "Libero, con le esplosioni di velocità."] } }
      ],
      martial: "Tutta la tecnica di mani e busto resta allenata: quando tornerai sulle gambe ritroverai i colpi al loro posto."
    },
    {
      id: "parate", area: "martial", name: "Parate e schivate a piedi fermi",
      goal: "La difesa delle braccia e del busto, in piedi, senza spostare i piedi.",
      how: "In guardia con i piedi fermi e le ginocchia morbide: pari, blocchi e schivi con il busto contro colpi immaginari, e dopo ogni difesa rispondi.",
      steps: [
        "In piedi, piedi larghi come le spalle, ginocchia appena morbide, peso uguale sui due piedi.",
        "Parata del jab con la mano dietro, blocco del gancio con il gomito alto, gomito giù per i colpi al corpo.",
        "Schivata: il busto si sposta di lato di 10–15 cm, i piedi restano fermi.",
        "Dopo ogni difesa rispondi con un colpo."
      ],
      cues: [
        "I piedi non girano: ruota solo il busto sopra le anche.",
        "Difese piccole: pochi centimetri bastano.",
        "Sguardo sempre avanti."
      ],
      errors: [
        { e: "Ginocchio dell'operata che gira", fix: "Piedi paralleli e busto che ruota sopra le anche." },
        { e: "Difese ampie", fix: "Le mani non si allontanano dal viso più di un palmo." }
      ],
      dose: { sets: 3, work: 90, rest: 45, tasks: ["Parate di jab e diretto, risposta 1-2.", "Blocchi dei ganci con il gomito alto, risposta con il gancio.", "Schivate di busto e risposta con il montante."] },
      levels: [
        { name: "Lento", text: "Ritmo tecnico." },
        { name: "Su segnale", text: "Fai partire il video di un incontro o chiedi a qualcuno di chiamare il colpo: tu reagisci." },
        { name: "Round da 2 minuti", text: "Ritmo più alto.", dose: { sets: 3, work: 120, rest: 45, tasks: ["Parate e risposte veloci.", "Blocchi e contro.", "Schivate e contro, ritmo alto."] } }
      ],
      martial: "La difesa è metà del combattimento e si allena benissimo senza muovere le gambe."
    },
    {
      id: "shadow-fermo", area: "martial", name: "Shadow a piedi fermi",
      goal: "Tornare a tirare in piedi con tutto il corpo, senza spostamenti né torsioni sul piede piantato.",
      how: "In guardia con i piedi al loro posto: tiri le combinazioni girando il bacino e lasciando ruotare il tallone dietro sull'avampiede.",
      steps: [
        "Guardia normale, ginocchia morbide. Se l'operata è la gamba dietro e il diretto ti dà fastidio, per ora mettila davanti.",
        "Nel diretto il tallone della gamba dietro si alza e gira insieme all'anca: il piede ruota sull'avampiede e il ginocchio lo segue.",
        "Dopo ogni combinazione torna in guardia.",
        "Niente passi: solo busto, anche e braccia."
      ],
      cues: [
        "Mai piede piantato con il ginocchio che gira sopra: il tallone si alza sempre.",
        "Espira sul colpo.",
        "Prima la precisione, poi la velocità."
      ],
      errors: [
        { e: "Tallone dietro incollato a terra nel diretto", fix: "Alzalo e giralo: così il ginocchio non si torce." },
        { e: "Peso tutto sulla gamba sana", fix: "Guardia con il peso uguale sui due piedi." }
      ],
      dose: { sets: 3, work: 120, rest: 60, tasks: ["Jab, diretto e 1-2 con ritorno in guardia.", "1-2-3 e 3-2: rotazione del bacino.", "Combinazioni libere con una difesa dopo ogni serie di colpi."] },
      levels: [
        { name: "2 minuti tecnici", text: "Ritmo lento." },
        { name: "3 minuti", text: "Come un round vero.", dose: { sets: 3, work: 180, rest: 60, tasks: ["Colpi dritti.", "Ganci e montanti.", "Libero con difese."] } },
        { name: "Ritmo alto", text: "4 round con esplosioni di velocità.", dose: { sets: 4, work: 120, rest: 45, tasks: ["Esplosioni di colpi dritti.", "Esplosioni di ganci.", "Esplosioni di montanti.", "Libero."] } }
      ],
      martial: "Il pugno parte dal piede: rimettere insieme gambe, bacino e braccia riporta alla tecnica completa."
    },
    {
      id: "colpi-equilibrio", area: "martial", name: "Colpi in equilibrio su una gamba",
      goal: "Equilibrio e tecnica insieme: stare sull'operata mentre le braccia lavorano.",
      how: "In piedi sulla gamba operata con l'altra sollevata, tiri jab e diretti senza perdere la posizione.",
      steps: [
        "Vicino al muro per sicurezza, in piedi sull'operata, ginocchio morbido.",
        "Guardia alta: tira colpi dritti lenti, poi più veloci.",
        "Il ginocchio d'appoggio resta sopra il piede.",
        "Cambia gamba a metà."
      ],
      cues: [
        "Bacino fermo e orizzontale.",
        "Colpi controllati, non lanciati.",
        "Se perdi l'equilibrio, appoggia e riparti."
      ],
      errors: [
        { e: "Ginocchio d'appoggio che oscilla verso l'interno", fix: "Colpi più lenti, sguardo fisso." },
        { e: "Busto che si piega per compensare", fix: "Colpi più corti, busto alto." }
      ],
      dose: { sets: 3, work: 30, rest: 20, perSide: true },
      levels: [
        { name: "Colpi dritti lenti", text: "Jab e diretto lenti." },
        { name: "Combinazioni", text: "1-2-3 lenti." },
        { name: "Su un cuscino", text: "In piedi su un cuscino piegato." },
        { name: "Ginocchiata", text: "Sull'operata, ginocchiata lenta con l'altra gamba e ritorno in guardia senza appoggiare." }
      ],
      martial: "Ogni volta che calci, o pari un calcio, stai su una gamba: questo esercizio prepara proprio quel momento."
    },
    {
      id: "passi-guardia", area: "martial", name: "Passi in guardia",
      goal: "Tornare a muoversi in guardia avanti e indietro, senza ancora girare o tagliare di lato.",
      how: "Passo-richiamo in linea retta: avanzando si muove prima il piede davanti, arretrando quello dietro.",
      steps: [
        "In guardia, peso uguale, ginocchia morbide, sugli avampiedi.",
        "Avanti: spingi con il piede dietro, il piede davanti fa un passo di 20–30 cm e quello dietro lo segue della stessa distanza.",
        "Indietro: il contrario, si muove prima il piede dietro.",
        "Quando il movimento è pulito, aggiungi un jab a ogni passo avanti."
      ],
      cues: [
        "I piedi non si incrociano e non si avvicinano.",
        "Passi piccoli e uguali.",
        "Testa sempre alla stessa altezza: niente saltelli."
      ],
      errors: [
        { e: "Piedi che si incrociano", fix: "Passi più corti e più lenti." },
        { e: "Saltellare", fix: "Striscia i piedi: l'impatto arriva in fase 3." }
      ],
      dose: { sets: 3, work: 90, rest: 45, tasks: ["Avanti e indietro su una linea.", "Jab a ogni passo avanti.", "1-2 entrando, uscita indietro con la guardia alta."] },
      levels: [
        { name: "Lento su una linea", text: "Passi lenti." },
        { name: "Con il jab", text: "Jab a ogni passo avanti." },
        { name: "Passi laterali", text: "Anche a destra e a sinistra, senza incrociare, quando avanti-indietro è pulito." },
        { name: "Cambi di ritmo", text: "Due passi lenti e uno veloce.", phase: 3 }
      ],
      martial: "La distanza si controlla con le gambe: chi si muove bene colpisce senza farsi colpire."
    },
    {
      id: "shadow-movimento", area: "martial", name: "Shadow in movimento",
      goal: "Shadow completo con spostamenti, angoli e pivot, a velocità controllata.",
      how: "Shadow libero muovendoti in tutte le direzioni, con il pivot sull'avampiede al 50–75% della velocità.",
      steps: [
        "Scaldati con 2 minuti di passi in guardia.",
        "Combina spostamenti avanti, indietro e laterali con le combinazioni.",
        "Pivot: ruoti sull'avampiede del piede davanti per cambiare angolo, a velocità media.",
        "Chiudi ogni round con 20 secondi di sole difese."
      ],
      cues: [
        "Il pivot è sull'avampiede, mai a piede piantato.",
        "Velocità al 50–75%: quella piena torna in fase 4.",
        "Ogni combinazione finisce fuori linea."
      ],
      errors: [
        { e: "Pivot sul tallone o a piede piantato", fix: "Alza il tallone e gira sulla parte davanti del piede." },
        { e: "Scatti improvvisi", fix: "Ritmo continuo: velocità costante e controllata." }
      ],
      dose: { sets: 3, work: 180, rest: 60, tasks: ["Avanti, indietro e combinazioni.", "Laterali e angoli.", "Un pivot dopo ogni combinazione."] },
      levels: [
        { name: "50%", text: "Tecnico." },
        { name: "75%", text: "Ritmo medio.", minMonths: 6 },
        { name: "Piena velocità", text: "Solo in fase 4.", phase: 4 }
      ],
      martial: "È lo shadow vero delle palestre: qui torni a combattere con il corpo intero."
    },
    {
      id: "corda", area: "martial", name: "Corda", impact: true,
      goal: "Ritmo, piedi leggeri e fiato: la corda è il riscaldamento di quasi tutte le palestre di combattimento.",
      how: "Saltelli bassi a piedi uniti con la corda (o senza, mimando il movimento), sugli avampiedi.",
      steps: [
        "Corda della lunghezza giusta: con un piede al centro, i manici arrivano alle ascelle.",
        "Saltelli bassi a piedi uniti, polsi che girano, gomiti vicini ai fianchi.",
        "Atterraggio sugli avampiedi, silenzioso.",
        "Quando è facile, passo del pugile alternando i piedi."
      ],
      cues: [
        "Bassi e leggeri.",
        "Girano i polsi, non le braccia.",
        "Fermati se l'atterraggio diventa pesante."
      ],
      errors: [
        { e: "Salti alti", fix: "Bastano 2–3 cm." },
        { e: "Braccia larghe", fix: "Gomiti ai fianchi, girano solo i polsi." }
      ],
      dose: { sets: 4, work: 60, rest: 45 },
      safety: "Solo dalla fase 3, quando i saltelli a piedi uniti non lasciano gonfiore il giorno dopo.",
      levels: [
        { name: "30 secondi a piedi uniti", text: "4 volte 30 secondi.", dose: { sets: 4, work: 30, rest: 45 } },
        { name: "1 minuto", text: "4 volte 1 minuto." },
        { name: "Passo del pugile", text: "Alternando i piedi, 3 volte 2 minuti.", dose: { sets: 3, work: 120, rest: 45 } },
        { name: "Round da 3 minuti", text: "3 volte 3 minuti con variazioni.", dose: { sets: 3, work: 180, rest: 60 } }
      ],
      martial: "Coordinazione, ritmo e polpacci per stare sugli avampiedi tutti i round."
    },
    {
      id: "calci-rallentatore", area: "martial", name: "Calci al rallentatore al muro",
      goal: "Allenare il calcio frontale e il laterale con la gamba operata senza velocità né impatto: ogni calcio finisce con il ginocchio dritto del tutto, che è proprio l'estensione da recuperare.",
      how: "In piedi sulla gamba sana, una mano al muro. Con l'operata carichi il ginocchio (la camera), stendi la gamba in 3 secondi fino al ginocchio dritto, contrai la coscia 2 secondi, ricarichi e appoggi. Calcio basso: all'altezza dell'anca o sotto.",
      steps: [
        "Di fianco al muro, mano sul muro, in appoggio sulla gamba sana con il ginocchio morbido.",
        "Camera: porta su il ginocchio dell'operata fino all'altezza dell'anca, punta del piede tirata.",
        "Stendi in 3 secondi fino al ginocchio dritto del tutto e contrai la coscia 2 secondi: il calcio finisce qui, senza scatto.",
        "Ricarica in 2 secondi e appoggia piano. Dal livello 2 anche il laterale: camera di lato, il tallone spinge in fuori."
      ],
      cues: [
        "Lento vuol dire lento: niente slancio e niente schiocco del ginocchio in fondo.",
        "Gli ultimi gradi contano di più: in fondo il ginocchio si chiude con la coscia, come nel tallone su rialzo.",
        "Il piede d'appoggio è già girato prima di alzare la gamba: non ruota sotto il carico."
      ],
      errors: [
        { e: "Calcio tirato veloce a ginocchio bloccato", fix: "Tre secondi per stendere, due di tenuta: è la frustata vista al rallentatore, non un calcio vero." },
        { e: "Calcio troppo alto", fix: "Anca o sotto: l'altezza arriva con la flessibilità della routine Estensione e calci, non forzando qui." },
        { e: "Busto che cade all'indietro", fix: "Busto dritto e mano al muro; abbassa il bersaglio." }
      ],
      dose: { sets: 3, reps: "6 per tipo", rest: 45 },
      safety: "Fino alla fase 2 calci solo con l'operata, in appoggio sulla sana. Se il ginocchio fa male in fondo all'estensione, fermati un po' prima e chiudi gli ultimi gradi con il tallone su rialzo.",
      levels: [
        { name: "Frontale al rallentatore", text: "Solo il frontale con l'operata, all'altezza del ginocchio di un avversario: camera, stendi in 3 secondi, tieni 2." },
        { name: "Frontale e laterale", text: "Aggiungi il laterale: camera di lato, il tallone spinge in fuori all'altezza dell'anca, ginocchio dritto in fondo." },
        { name: "Tenuta in fuori", text: "Frontale e laterale all'altezza dell'anca, 5 secondi di tenuta a gamba tesa: il quadricipite chiude e tiene.", dose: { sets: 3, reps: "5 per tipo" } },
        { name: "Anche in appoggio sull'operata", text: "Dopo l'operata calcia con la sana: la gamba operata fa da appoggio, ginocchio morbido sopra il piede.", phase: 2 },
        { name: "Circolare al rallentatore", text: "Aggiungi il circolare basso: piede d'appoggio già girato, camera di lato, stendi verso la coscia di un avversario.", phase: 2 }
      ],
      martial: "È il calcio frontale (ap chagi, mae geri) e il laterale (yeop chagi, yoko geri) visti al rallentatore: camera alta, estensione completa, ritorno controllato. Allena la frustata e insieme recupera gli ultimi gradi di estensione."
    },
    {
      id: "calci-lenti", area: "martial", name: "Calci tecnici lenti",
      goal: "Ritrovare i calci poco a poco: prima lenti e bassi, con la gamba d'appoggio che gira bene.",
      how: "Calci lenti e controllati a bassa altezza: prima il frontale spinto, poi il circolare basso, ruotando sull'avampiede della gamba d'appoggio.",
      steps: [
        "Nelle prime sessioni stai vicino a un muro o a una sedia per l'equilibrio.",
        "Calcio frontale spinto (teep) all'altezza della coscia, lento: carica il ginocchio, spingi, ricarica, appoggia.",
        "Circolare basso lento: il piede d'appoggio ruota sull'avampiede finché il tallone punta verso il bersaglio.",
        "Prima calci con la gamba sana (l'operata fa da appoggio), poi con l'operata."
      ],
      cues: [
        "La gamba d'appoggio gira sempre sull'avampiede: piede piantato e corpo che gira è il movimento da evitare.",
        "Altezza bassa: la coscia o il ginocchio dell'avversario immaginario.",
        "Ricarica la gamba dopo ogni calcio prima di appoggiarla."
      ],
      errors: [
        { e: "Calcio che «schiocca» a ginocchio bloccato", fix: "Lento e controllato fino alla fine del gesto." },
        { e: "Appoggio piantato", fix: "Alza il tallone d'appoggio e ruota." }
      ],
      dose: { sets: 3, reps: "8 per lato", rest: 60 },
      safety: "Calci veloci e alti, girati e saltati tornano solo in fase 4, dopo il nono mese e con i test simmetrici.",
      levels: [
        { name: "Frontale lento basso", text: "Teep lento all'altezza della coscia." },
        { name: "Circolare basso lento", text: "Circolare alla coscia al 50%." },
        { name: "Calci al 75%", text: "Frontale e circolare medi, al 75%.", minMonths: 6 },
        { name: "Calci pieni", text: "Velocità e altezza piene.", phase: 4 }
      ],
      martial: "Calci ritrovati con un ginocchio che si fida di nuovo: è il ponte tra il recupero e gli stili che stai imparando."
    },
    {
      id: "sparring", area: "martial", name: "Ritorno al contatto",
      goal: "Tornare allo sparring e alla lotta per gradi, con l'ok del chirurgo.",
      how: "Si sale un gradino alla volta: sparring tecnico leggero, poi a tema, poi libero. La lotta con proiezioni torna per ultima.",
      steps: [
        "Chiedi l'ok per il contatto al chirurgo o al fisioterapista.",
        "Prime due settimane: sparring tecnico leggero con un partner di fiducia (prima solo braccia, poi anche calci bassi).",
        "Settimane 3 e 4: sparring a tema, un compito per round, intensità media.",
        "Poi sparring libero; lotta in piedi con proiezioni solo quando tutto il resto è facile."
      ],
      cues: [
        "Partner esperto e collaborativo nelle prime settimane.",
        "Una ginocchiera può dare sicurezza, ma non sostituisce la forza.",
        "Il giorno dopo controlla gonfiore ed estensione come sempre."
      ],
      errors: [
        { e: "Ripartire dallo sparring libero", fix: "Le prime settimane sono tecniche: la fiducia nel ginocchio si ricostruisce un gradino alla volta." },
        { e: "Smettere la forza", fix: "Due sessioni di gambe a settimana restano anche dopo il ritorno." }
      ],
      dose: { sets: 3, work: 120, rest: 60 },
      safety: "Nello studio di Grindem (2016) tornare agli sport con pivot e contatto prima del nono mese, o con il quadricipite sotto il 90% dell'altra gamba, voleva dire molte più nuove lesioni.",
      levels: [
        { name: "Tecnico leggero", text: "Solo braccia, 30–40% di forza." },
        { name: "A tema", text: "Un compito per round, 50–60%." },
        { name: "Libero", text: "Intensità di allenamento normale." }
      ],
      martial: "Il traguardo: tornare a combattere davvero, con un ginocchio forte."
    }
  ];

  // Le sessioni di ogni fase (id degli esercizi, in ordine).
  // La rotazione: un gruppo al giorno, quasi tutti i giorni; le gambe tornano ogni tre giorni
  // e mai due giorni di fila. Un giorno saltato si recupera il giorno dopo con due sessioni.
  const CYCLE = ["legs", "chest", "back", "legs", "arms", "core"];

  const SESSIONS = {
    ext: ["prono-appeso", "tallone-rialzo", "arco-corto"],
    // la scheda con la Technogym Unica e il tapis roulant (senza Unica: SESSIONS_BASE).
    // Ogni sessione = riscaldamento (warmup) + esercizi del gruppo + stretching finale (cooldown).
    legs: {
      // sull'Unica tutto quello che si può; restano a corpo libero solo gli esercizi in appoggio
      // (sedia, affondi, gradino, equilibrio, salti, corsa), che una macchina da seduti non sostituisce
      1: ["slr", "un-legext", "sedia", "un-calcio-dietro", "un-abduzione", "equilibrio"],
      2: ["un-legext", "split-squat", "step-down", "un-curl-gamba", "un-calcio-dietro", "un-polpacci"],
      3: ["pogo", "atterraggio", "un-legext", "split-squat", "un-curl-gamba", "corsa"],
      4: ["agilita", "salto-una-gamba", "un-legext", "split-squat", "un-adduzione", "tm-round"]
    },
    chest: ["un-chest", "un-pec", "un-shoulder", "un-tirata"],
    back: ["un-lat", "un-row", "un-pulley", "un-alzate-dietro"],
    arms: ["un-curl-braccia", "un-curl-piedi", "un-tricipiti", "un-kickback"],
    core: ["un-crunch", "un-pullover", "un-taglio", "plank-laterale"],
    // per le gambe il blocco sul tapis cambia con la fase: passo, all'indietro, di lato
    warmup: {
      legs: { 1: ["tm-cammino", "risc-anche"], 2: ["tm-indietro", "risc-anche"], 3: ["tm-laterale", "risc-anche"], 4: ["tm-laterale", "risc-anche"] },
      chest: ["tm-cammino", "risc-braccia"],
      back: ["tm-cammino", "risc-braccia"],
      arms: ["tm-cammino", "risc-braccia"],
      core: ["tm-cammino", "risc-busto"]
    },
    cooldown: {
      legs: ["femorali-rialzo", "st-quadricipite"],
      chest: ["st-petto", "st-braccia"],
      back: ["st-dorsali", "st-fianchi"],
      arms: ["st-braccia", "st-petto"],
      core: ["st-cobra", "st-fianchi"]
    },
    // Estensione e calci: allungamenti a ginocchio dritto e slanci lenti, ogni giorno dopo l'allenamento
    kick: {
      1: ["polpaccio-muro", "femorali-rialzo", "estensione-attiva", "gambe-muro-v", "flessori-anca", "slancio-frontale", "slancio-laterale"],
      2: ["femorali-rialzo", "estensione-attiva", "divaricata", "flessori-anca", "polpaccio-muro", "slancio-frontale", "slancio-laterale"],
      3: ["slancio-frontale", "slancio-laterale", "femorali-rialzo", "divaricata", "flessori-anca", "estensione-attiva", "polpaccio-muro"],
      4: ["slancio-frontale", "slancio-laterale", "femorali-rialzo", "divaricata", "flessori-anca", "gambe-muro-v", "polpaccio-muro"]
    },
    martial: {
      1: ["shadow-seduto", "parate", "calci-rallentatore"],
      2: ["shadow-fermo", "colpi-equilibrio", "calci-rallentatore", "passi-guardia"],
      3: ["shadow-movimento", "corda", "calci-lenti"],
      4: ["shadow-movimento", "calci-lenti", "sparring"]
    }
  };

  // La scheda senza la Technogym Unica: manubri, sedia, gradino e corpo libero (con il tapis dove serve).
  // Riscaldamento e stretching sono gli stessi.
  const SESSIONS_BASE = {
    legs: {
      1: ["slr", "sedia", "muro", "ponte", "abduzione", "equilibrio"],
      2: ["estensione-seduto", "split-squat", "step-down", "stacco-rumeno", "curl-scivolato"],
      3: ["pogo", "atterraggio", "estensione-seduto", "split-squat", "corsa"],
      4: ["agilita", "salto-una-gamba", "estensione-seduto", "split-squat", "tm-round"]
    },
    chest: ["floor-press", "piegamenti", "lento"],
    back: ["rematore", "rematore-tavolo", "pullover", "ytw"],
    arms: ["curl", "tricipiti", "alzate-laterali", "contadino"],
    core: ["dead-bug", "plank-laterale", "hollow"]
  };

  const SESSION_INFO = {
    ext: { label: "Routine di estensione", short: "Estensione", minutes: 12 },
    kick: { label: "Estensione e calci", short: "Calci", minutes: 25 },
    legs: { label: "Gambe", short: "Gambe", minutes: 45 },
    chest: { label: "Petto e spalle", short: "Petto", minutes: 35 },
    back: { label: "Schiena", short: "Schiena", minutes: 30 },
    arms: { label: "Braccia", short: "Braccia", minutes: 30 },
    core: { label: "Addome", short: "Addome", minutes: 30 },
    martial: { label: "Tecnica marziale", short: "Tecnica", minutes: 12 },
    // vecchie sessioni: restano solo nello storico, non si scelgono piu'
    upperA: { label: "Parte alta A e tecnica", short: "Parte alta A", minutes: 50, old: true },
    upperB: { label: "Parte alta B e tecnica", short: "Parte alta B", minutes: 50, old: true },
    tapis: { label: "Tapis e tutto il corpo", short: "Tapis", minutes: 50, old: true }
  };

  /*
   * Test della settimana. perLeg: due numeri (operata, sana) e simmetria in percentuale.
   * from: fase da cui il test ha senso.
   */
  const TESTS = [
    {
      id: "heel", name: "Differenza dei talloni a pancia in giù", unit: "cm", step: 0.5, min: 0, max: 15, from: 1,
      how: "Sdraiato a pancia in giù sul letto con le ginocchia appena fuori dal bordo, come nel prono appeso, rilassato per un minuto. Qualcuno misura con un righello quanti centimetri il tallone operato resta più in alto dell'altro (oppure fotografa di lato e confronta). 0 vuol dire talloni alla stessa altezza: estensione uguale.",
      better: "low"
    },
    {
      id: "slr", name: "Sollevamenti a gamba tesa senza ritardo", unit: "rip.", step: 1, min: 0, max: 30, from: 1,
      how: "Quanti sollevamenti a gamba tesa riesci a fare di fila con il ginocchio che resta dritto del tutto mentre la gamba sale. Ti fermi alla prima ripetizione in cui il ginocchio si piega. Le linee guida MOON chiedono di arrivare a 20.",
      better: "high"
    },
    {
      id: "sit", name: "Seduto-in piedi su una gamba", unit: "rip.", step: 1, min: 0, max: 50, perLeg: true, from: 1,
      how: "Sempre dalla stessa seduta (una sedia normale, o una con un cuscino se oggi è troppo bassa: annota quale). Braccia incrociate, ti alzi e ti risiedi su una gamba sola, piano, finché la forma resta pulita (ginocchio in linea, niente spinta dell'altro piede). Prima la sana, poi l'operata. Se oggi non riesci, lascia vuoto: lo rifarai più avanti.",
      better: "high"
    },
    {
      id: "calf", name: "Polpacci su una gamba", unit: "rip.", step: 1, min: 0, max: 60, perLeg: true, from: 1,
      how: "Su una gamba, una mano al muro solo per l'equilibrio, ginocchio dritto: sali in punta fino in cima e scendi, al ritmo di una ripetizione ogni 2 secondi, finché arrivi in cima del tutto.",
      better: "high"
    },
    {
      id: "bridge", name: "Ponte su una gamba", unit: "rip.", step: 1, min: 0, max: 60, perLeg: true, from: 1,
      how: "Sdraiato, un piede a terra a circa 30 cm dal sedere e l'altra gamba tesa in alto: sali fino alla linea spalle-anche-ginocchio e scendi, al ritmo di una ripetizione ogni 2 secondi, finché il bacino arriva in alto dritto.",
      better: "high"
    },
    {
      id: "balance", name: "Equilibrio a occhi chiusi", unit: "s", step: 1, min: 0, max: 30, perLeg: true, from: 1,
      how: "Su una gamba, ginocchio morbido, mani sui fianchi, vicino al muro per sicurezza. Chiudi gli occhi e conta i secondi finché il piede alzato tocca terra o la mano cerca il muro. Massimo 30. Il migliore di 3 tentativi.",
      better: "high"
    },
    {
      id: "stepdown", name: "Discesa dal gradino filmata", from: 1,
      how: "Gradino di 15–20 cm, di lato, sull'operata: 5 discese lente fino a sfiorare il pavimento con il tallone dell'altra gamba. Filmati da davanti e guarda il video.",
      options: ["Il ginocchio entra verso l'interno o il bacino cade", "Quasi sempre in linea", "Sempre in linea, bacino dritto"]
    },
    {
      id: "gait", name: "Camminata e scale", from: 1,
      how: "Come cammini questa settimana, senza pensarci?",
      options: ["Zoppico, o il ginocchio resta un po' piegato", "Normale in piano, sulle scale un gradino alla volta", "Normale anche sulle scale, a passo alternato"]
    },
    {
      id: "swell", name: "Gonfiore dopo l'attività", from: 1,
      how: "Nell'ultima settimana, dopo le sessioni o una giornata in piedi, il ginocchio si è gonfiato?",
      options: ["Mai", "Qualche volta, poco", "Spesso, o in modo evidente"]
    },
    {
      id: "push", name: "Piegamenti massimi", unit: "rip.", step: 1, min: 0, max: 100, from: 1,
      how: "Piegamenti a terra con il corpo dritto e il petto che sfiora il pavimento: quanti di fila con la forma pulita. Se a terra non ne fai uno, scrivi 0.",
      better: "high"
    },
    {
      id: "reach", name: "Seduto e allungo a ginocchia tese", unit: "cm", step: 1, min: -40, max: 40, from: 1,
      how: "Seduto a terra con le gambe unite e dritte, i piedi contro uno scatolone o il muro. Senza piegare le ginocchia scivola in avanti con le mani una sopra l'altra, lento, e tieni 2 secondi. Misura dove arrivano le dita rispetto alle punte dei piedi: 0 vuol dire che le tocchi, numero negativo se ti fermi prima (−10 = 10 cm prima), positivo se le superi. Il migliore di 2.",
      better: "high"
    },
    {
      id: "straddle", name: "Divaricata da seduto", unit: "cm", step: 1, min: 40, max: 250, from: 1,
      how: "Seduto con la schiena al muro, gambe dritte e punte verso l'alto: apri le gambe quanto riesci senza fastidio al ginocchio e misura la distanza tra i due talloni. Sempre nello stesso modo (con o senza cuscino), così i numeri si confrontano.",
      better: "high"
    },
    {
      id: "kickH", name: "Slancio frontale: altezza del tallone", unit: "cm", step: 1, min: 30, max: 230, perLeg: true, from: 1,
      how: "Di fianco a una porta o a un muro, mano appoggiata: alza la gamba tesa davanti, lenta, con il ginocchio dritto del tutto, e tieni 1 secondo in cima. Qualcuno segna l'altezza del tallone e la misura da terra (oppure fai un video di lato). Prima la sana, poi l'operata. Il migliore di 3.",
      better: "high"
    },
    {
      id: "hop", name: "Salto in lungo su una gamba", unit: "cm", step: 1, min: 0, max: 300, perLeg: true, from: 3,
      how: "Da fermo su una gamba, salti in avanti il più lontano possibile e atterri fermo sulla stessa gamba per 2 secondi (se non sei fermo, non vale). Misura dalla punta di partenza al tallone di arrivo. Il migliore di 3, prima la sana. Solo dalla fase 3.",
      better: "high"
    },
    {
      id: "clear", name: "Ok del chirurgo per il contatto", from: 3,
      how: "Il chirurgo o il fisioterapista ti ha visto e ha dato l'ok a tornare a sparring e lotta?",
      options: ["Non ancora", "Sì, ho l'ok"]
    }
  ];

  const SOURCES = {
    moon: { label: "Wright RW e colleghi (gruppo MOON). Anterior Cruciate Ligament Reconstruction Rehabilitation: MOON Guidelines. Sports Health 2015;7(3):239–243.", url: "https://iro.uiowa.edu/esploro/outputs/journalArticle/Anterior-Cruciate-Ligament-Reconstruction-Rehabilitation-MOON/9984294953802771" },
    moonPdf: { label: "Protocollo MOON (Vanderbilt): fasi, criteri e tempi della riabilitazione dopo LCA.", url: "https://www.vumc.org/sports-medicine/sites/vumc.org.sports-medicine/files/public_files/documents/MOON%20VSM%20ACL%20Guidelines.pdf" },
    grindem: { label: "Grindem H e colleghi. Simple decision rules can reduce reinjury risk by 84% after ACL reconstruction: the Delaware-Oslo ACL cohort study. Br J Sports Med 2016;50(13):804–808.", url: "https://bjsm.bmj.com/content/50/13/804" },
    perriman: { label: "Perriman A, Leahy E, Semciw AI. The effect of open- versus closed-kinetic-chain exercises on anterior tibial laxity, strength, and function following ACL reconstruction: a systematic review and meta-analysis. JOSPT 2018;48(7):552–566.", url: "https://search.pedro.org.au/search-results/record-detail/54106" },
    shelbourne: { label: "Shelbourne KD e colleghi. Loss of normal knee motion after ACL reconstruction is associated with radiographic arthritic changes. Am J Sports Med 2012 (riassunto di Mike Reinold).", url: "https://mikereinold.com/what-has-the-biggest-impact-on-outcomes-following-acl-reconstruction-surgery/" },
    cyclops: { label: "Jackson DW, Schaefer RK. Cyclops syndrome: loss of extension following intra-articular ACL reconstruction. Arthroscopy 1990.", url: "https://pubmed.ncbi.nlm.nih.gov/2206179/" },
    schoenfeld: { label: "Schoenfeld BJ, Grgic J, Ogborn D, Krieger JW. Strength and hypertrophy adaptations between low- vs. high-load resistance training: a systematic review and meta-analysis. J Strength Cond Res 2017;31(12):3508–3523.", url: "https://pubmed.ncbi.nlm.nih.gov/28834797/" },
    behm: { label: "Behm DG, Blazevich AJ, Kay AD, McHugh M. Acute effects of muscle stretching on physical performance, range of motion, and injury incidence in healthy active individuals: a systematic review. Appl Physiol Nutr Metab 2016;41(1):1–11.", url: "https://pure.northampton.ac.uk/en/publications/acute-effects-of-muscle-stretching-on-physical-performance-range-/" },
    thomas: { label: "Thomas E, Bianco A, Paoli A, Palma A. The relation between stretching typology and stretching duration: the effects on range of motion. Int J Sports Med 2018;39(4):243–254.", url: "https://pubmed.ncbi.nlm.nih.gov/29506306/" },
    morton: { label: "Morton RW e colleghi. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength. Br J Sports Med 2018;52(6):376–384.", url: "https://bjsm.bmj.com/content/52/6/376" },
    lange: { label: "Lange GW, Hintermeister RA, Schlegel T, Dillman CJ, Steadman JR. Electromyographic and kinematic analysis of graded treadmill walking and the implications for knee rehabilitation. JOSPT 1996;23(5):294–301.", url: "https://pubmed.ncbi.nlm.nih.gov/8728527/" },
    cipriani: { label: "Cipriani DJ, Armstrong CW, Gaul S. Backward walking at three levels of treadmill inclination: an electromyographic and kinematic analysis. JOSPT 1995;22(3):95–102.", url: "https://digitalcommons.chapman.edu/pt_articles/19" },
    roos: { label: "Roos PE, Barton N, van Deursen RWM. Patellofemoral joint compression forces in backward and forward running. J Biomech 2012;45(9):1656–1660.", url: "https://pubmed.ncbi.nlm.nih.gov/22503882/" },
    gottschall: { label: "Gottschall JS, Kram R. Ground reaction forces during downhill and uphill running. J Biomech 2005;38(3):445–452.", url: "https://pubmed.ncbi.nlm.nih.gov/15652542/" },
    jones: { label: "Jones AM, Doust JH. A 1% treadmill grade most accurately reflects the energetic cost of outdoor running. J Sports Sci 1996;14(4):321–327.", url: "https://pubmed.ncbi.nlm.nih.gov/8887211/" },
    rambaud: { label: "Rambaud AJM, Ardern CL, Thoreux P, Regnaux JP, Edouard P. Criteria for return to running after anterior cruciate ligament reconstruction: a scoping review. Br J Sports Med 2018;52(22):1437–1444.", url: "https://pubmed.ncbi.nlm.nih.gov/29720478/" },
    vasconcelos: { label: "Vasconcelos BB, Protzen GV, Galliano LM, Kirk C, Del Vecchio FB. Effects of high-intensity interval training in combat sports: a systematic review with meta-analysis. J Strength Cond Res 2020;34(3):888–900.", url: "https://pubmed.ncbi.nlm.nih.gov/31904713/" },
    unicamanual: { label: "Technogym. Unica, manuale d'uso: i 21 esercizi con le stazioni, la cavigliera e la barra al gancio basso, e le avvertenze di sicurezza.", url: "https://manualmachine.com/technogym/unica/20172276-user-manual" },
    technogym: { label: "Technogym. Unica, la multistazione per la casa: scheda del prodotto (pacco pesi da 5 a 90 kg a passi di 5 kg, ganci alto e basso, cavigliera, più di 50 esercizi).", url: "https://www.technogym.com/it-IT/product/unica_M310.html" },
    who: { label: "Bull FC e colleghi. World Health Organization 2020 guidelines on physical activity and sedentary behaviour. Br J Sports Med 2020;54(24):1451–1462.", url: "https://bjsm.bmj.com/content/54/24/1451" },
    schoenfeld2019: { label: "Schoenfeld BJ, Grgic J, Krieger J. How many times per week should a muscle be trained to maximize muscle hypertrophy? A systematic review and meta-analysis of studies examining the effects of resistance training frequency. J Sports Sci 2019;37(11):1286–1295.", url: "https://vuir.vu.edu.au/38370/" },
    fradkin: { label: "Fradkin AJ, Zazryn TR, Smoliga JM. Effects of warming-up on physical performance: a systematic review with meta-analysis. J Strength Cond Res 2010;24(1):140–148.", url: "https://pubmed.ncbi.nlm.nih.gov/19996770/" }
  };

  const LESSONS = [
    {
      id: "estensione",
      title: "Prima di tutto l'estensione",
      lead: "Un ginocchio che non si stende del tutto si consuma prima. Pochi gradi sembrano niente, ma contano.",
      body: [
        "Shelbourne e colleghi hanno seguito 780 persone operate al crociato per più di dieci anni: chi aveva un movimento normale mostrava segni di artrosi nel 29% dei casi, chi aveva perso movimento nel 47%. Anche una perdita di 3–5 gradi di estensione faceva differenza.",
        "Per questo la routine di estensione è ogni giorno, due volte, finché il ginocchio operato si stende come l'altro (anche oltre la linea dritta, se l'altro lo fa). Funzionano i tempi lunghi a carico basso: minuti con il peso della gamba, non strappi.",
        "Se dopo 3–4 settimane di lavoro quotidiano la differenza dei talloni non cala, o senti un blocco duro alla fine del movimento, fai vedere il ginocchio al chirurgo. A volte un piccolo nodulo di cicatrice davanti all'innesto (la lesione «a ciclope», descritta da Jackson e Schaefer nel 1990) blocca gli ultimi gradi e lo stretching non basta."
      ],
      sources: ["shelbourne", "cyclops"]
    },
    {
      id: "quadricipite",
      title: "Il quadricipite decide il ritorno",
      lead: "Dopo il crociato il quadricipite della gamba operata resta più debole per mesi. È il numero che conta di più.",
      body: [
        "Nello studio di Grindem (106 persone seguite per due anni dopo la ricostruzione), chi tornava allo sport con il quadricipite sotto il 90% dell'altra gamba si rompeva di nuovo il ginocchio nel 33% dei casi; sopra il 90%, nel 12,5%. Ogni punto di simmetria in più abbassava il rischio di circa il 3%.",
        "Per questo il piano spinge sull'estensione da seduto, l'arco corto, la sedia e le salite sul gradino, e i test confrontano sempre le due gambe. I test di casa sono approssimati: il numero vero si misura dal fisioterapista con un dinamometro, ed è una buona idea farlo prima di tornare al contatto."
      ],
      sources: ["grindem"]
    },
    {
      id: "catena-aperta",
      title: "L'estensione da seduto non è nemica",
      lead: "Per anni si è detto che l'estensione della gamba da seduto «tira» il legamento nuovo. Le linee guida di oggi la usano.",
      body: [
        "Le linee guida MOON fanno partire l'estensione in catena aperta dalla 6ª settimana, prima con un arco limitato (da 90° a 40°) e poi su tutto l'arco. A 4 mesi sei oltre quei tempi.",
        "Una revisione degli studi (Perriman 2018) non ha trovato differenze di lassità del ginocchio, forza o funzione tra esercizi in catena aperta (gamba libera, come l'estensione da seduto) e in catena chiusa (piede a terra, come lo squat). Servono tutti e due: la catena aperta isola il quadricipite, la chiusa insegna a usarlo in piedi."
      ],
      sources: ["moon", "perriman"]
    },
    {
      id: "calci",
      title: "Estensione e calci: lo stesso lavoro",
      lead: "Gli ultimi gradi di estensione e l'altezza dei calci dipendono dagli stessi muscoli. Per questo ogni giorno c'è una routine che allena tutte e due le cose.",
      body: [
        "Dietro il ginocchio passano i femorali e il gemello del polpaccio: quando sono corti tengono il ginocchio un po' piegato e abbassano il calcio frontale. Allungarli con il ginocchio dritto e la coscia contratta (tallone sul rialzo, polpaccio al muro, divaricata, estensione attiva a 90°) recupera estensione e dà altezza ai calci. Le linee guida MOON mettono lo stretching di tutti i gruppi principali già dalle prime settimane, e l'estensione in catena aperta su tutto l'arco dalla 7ª–12ª settimana: a 4 mesi i calci al rallentatore, senza velocità né impatto, sono dentro questi tempi.",
        "Per l'ampiezza conta il tempo totale: nella revisione di Thomas (2018) lo stiramento statico ha dato più guadagni del balistico e del «contrai e rilassa», con almeno 5 giorni a settimana e almeno 5 minuti a settimana per ogni gruppo muscolare. La routine Estensione e calci li supera da sola.",
        "Prima di calciare forte, invece, meglio lo stretching dinamico: secondo la revisione di Behm (2016) le tenute statiche lunghe (oltre 60 secondi) subito prima tolgono un po' di forza, quelle brevi seguite da movimenti dinamici quasi niente. Per questo la routine si fa dopo l'allenamento, e gli slanci ritmici arrivano in fase 2, quando il ginocchio si stende come l'altro."
      ],
      sources: ["moonPdf", "thomas", "behm"]
    },
    {
      id: "criteri",
      title: "Criteri, non calendario",
      lead: "Si passa alla fase successiva quando il ginocchio supera i test, non quando passa il tempo.",
      body: [
        "Il protocollo MOON indica tempi medi, ma dice chiaramente che si avanza quando si raggiungono i criteri: per esempio 20 sollevamenti a gamba tesa senza ritardo, estensione completa, niente gonfiore, e più avanti test su una gamba al 75% e poi all'85% dell'altra.",
        "Qui succede lo stesso: ogni settimana fai i test e la fase si aggiorna da sola. Le date minime (corsa dal 3° mese, salti dal 4°, pivot e calci veloci dal 6°, contatto dal 9°) sono un limite in più, non un obiettivo."
      ],
      sources: ["moonPdf", "moon"]
    },
    {
      id: "nove-mesi",
      title: "Perché il contatto aspetta il nono mese",
      lead: "La lotta, lo sparring e i calci a piena velocità sono gli sport con pivot e contatto per eccellenza.",
      body: [
        "Nello studio di Grindem il rischio di una nuova lesione calava del 51% per ogni mese in cui il ritorno agli sport con pivot veniva rimandato, fino al nono mese. Il legamento nuovo ha bisogno di tempo per maturare, anche se la gamba sembra già pronta.",
        "Fino ad allora la tecnica non si ferma: mani, guardia, difese, spostamenti e calci lenti si allenano tutti, nella fase giusta. In Difesa trovi un avviso sugli esercizi che il ginocchio non deve ancora fare e cosa fare al loro posto."
      ],
      sources: ["grindem"]
    },
    {
      id: "muscoli",
      title: "Muscoli con i manubri di casa",
      lead: "Per crescere non servono pesi enormi: serve arrivare vicino al cedimento.",
      body: [
        "La revisione di Schoenfeld (2017) ha trovato una crescita muscolare simile con carichi leggeri e pesanti quando le serie arrivano vicino al cedimento; la forza massima, invece, cresce di più con i carichi pesanti. Con i manubri di casa la regola è: 10–20 ripetizioni per serie, e le ultime 1–3 devono essere davvero dure.",
        "Quando le ripetizioni diventano troppe, rallenta la discesa (4 secondi), aggiungi una pausa o passa alla versione a un braccio o a una gamba: il livello successivo di ogni esercizio fa proprio questo.",
        "Le proteine aiutano: nella meta-analisi di Morton (2018), in media oltre circa 1,6 g di proteine per kg di peso al giorno non si vedevano altri guadagni di massa muscolare (chi vuole il massimo può arrivare fino a circa 2,2)."
      ],
      sources: ["schoenfeld", "morton"]
    },
    {
      id: "tapis",
      title: "Il tapis roulant nel recupero",
      lead: "Velocità e pendenza sono due manopole: con la pendenza alleni le gambe senza impatto, con la velocità il fiato.",
      body: [
        "In salita le cosce lavorano molto di più. Lange e colleghi (1996) hanno misurato la camminata in piano, al 12% e al 24% di pendenza: salendo con la pendenza il lavoro medio del vasto mediale è più che raddoppiato e quello del bicipite femorale è cresciuto di circa la metà, con il ginocchio un po' più piegato all'appoggio. Gli autori indicavano una pendenza appena sopra il 12% come buon compromesso per la riabilitazione del ginocchio: quadricipite e femorali al lavoro, poco fastidio alla rotula e poco carico sul crociato. Per questo la camminata in salita arriva al 12–15%.",
        "All'indietro il ginocchio lavora in un altro modo. Camminando all'indietro a 4 km/h, dallo 0 al 10% di pendenza, cresceva il lavoro di quadricipite, femorali e polpaccio e il ginocchio toccava più piegato (Cipriani 1995). Nella corsa all'indietro la compressione dietro la rotula era più bassa che in avanti: 3,4 contro 4,5 volte il peso del corpo (Roos 2012). È utile se l'innesto viene dal tendine rotuleo o se senti fastidio davanti al ginocchio.",
        "Mai in discesa. Correndo in discesa i picchi d'impatto crescevano fino al 54% e la frenata fino al 73%; in salita l'impatto calava fino a sparire alla pendenza più alta studiata (Gottschall e Kram 2005). Per correre con la stessa fatica che fuori basta l'1% di pendenza (Jones e Doust 1996).",
        "La corsa torna per criteri. Negli studi raccolti da Rambaud (2018) si ripartiva di solito verso la 12ª settimana, ma meno di uno studio su cinque controllava anche forza, movimento e gonfiore. Qui la corsa arriva in fase 3 (almeno 4 mesi e test all'80%) e cresce sul tapis, a intervalli."
      ],
      sources: ["lange", "cipriani", "roos", "gottschall", "jones", "rambaud"]
    },
    {
      id: "tutto-corpo",
      title: "Tutto il corpo con l'Unica e il tapis",
      lead: "L'Unica dà un carico che sale di 5 kg alla volta per gambe, petto, schiena e spalle; il tapis entra nella scheda dove serve: per scaldarsi, per rieducare il passo e per il fiato.",
      body: [
        "La scheda usa l'Unica il più possibile, con le stazioni del suo manuale: petto e spalle (chest press, croci, shoulder press, tirata al petto), schiena (lat machine, rematore, pulley a terra, alzate a 90°) e braccia (curl seduto e in piedi, tricipiti al cavo alto e a 90°) sono tutte alla macchina; l'addome ha crunch, pullover e taglio dal basso più il plank laterale. Nelle gambe ci sono leg extension per il quadricipite dell'operata (da 90° a 45° all'inizio, poi tutto l'arco, poi una gamba alla volta), slancio indietro, apertura, chiusura e flessione della gamba con la cavigliera e i polpacci alla barra.",
        "Restano a corpo libero solo gli esercizi in appoggio, che una macchina non sostituisce: seduto-in piedi, affondi, gradino, equilibrio, salti e corsa. Sono quelli che insegnano al ginocchio operato a reggere il peso del corpo, e sono il criterio per passare di fase.",
        "Il tapis sta dentro le sessioni, non a parte: ogni sessione si apre con 5–6 minuti di camminata sul nastro (nel giorno delle gambe all'indietro in fase 2 e a passi laterali in fase 3 e 4); la sessione delle gambe porta anche la corsa (fase 3) e i round in salita (fase 4). Corsa, salti e scatti restano solo nel giorno delle gambe: negli altri giorni il ginocchio lavora senza impatto. La camminata in salita resta fra gli esercizi delle gambe, per i giorni di riposo attivo.",
        "Per la salute l'Organizzazione mondiale della sanità consiglia agli adulti 150–300 minuti a settimana di attività moderata (o 75–150 di attività intensa) e almeno due giorni di esercizi di forza (Bull 2020): con questa scheda li superi. Per le arti marziali, nella meta-analisi di Vasconcelos (2020) gli allenamenti a intervalli intensi hanno alzato il massimo consumo di ossigeno sia negli sport di colpi sia nella lotta.",
        "Sicurezza. Unica: regola sedile e leve prima di caricare, parti dal peso più basso, mani lontane dal pacco pesi e dai cavi in movimento. Tapis: clip della chiave sempre agganciata, si sale e si scende dalle pedane con il nastro lento, mai in discesa. Se una delle due macchine non c'è, in «Perché» lo dici e la scheda torna ai manubri o alla corsa fuori."
      ],
      sources: ["technogym", "unicamanual", "moon", "perriman", "who", "vasconcelos", "schoenfeld"]
    },
    {
      id: "divisa",
      title: "Un gruppo al giorno, con riscaldamento e stretching",
      lead: "Sessioni brevi quasi ogni giorno: un gruppo per volta, le gambe ogni tre giorni e mai due giorni di fila.",
      body: [
        "La rotazione è gambe, petto e spalle, schiena, gambe, braccia, addome, poi ricomincia. Le gambe tornano ogni tre giorni: il ginocchio operato ha bisogno di lavoro frequente, ma anche di un giorno per recuperare dopo carico, salti e corsa. Spalle e braccia lavorano anche negli altri giorni (le spalle e i tricipiti spingendo con il petto, i bicipiti tirando con la schiena), quindi ogni muscolo della parte alta si allena circa due volte ogni sei giorni.",
        "Quante volte alleni un muscolo conta meno del lavoro totale: nella meta-analisi di Schoenfeld (2019), a parità di serie settimanali allenare un muscolo una, due o tre volte a settimana ha dato la stessa crescita, mentre con più sedute è più facile fare più serie. Per questo qui le sessioni sono corte (30–35 minuti, le gambe 45–60 con la corsa delle fasi 3 e 4) e frequenti.",
        "Se salti un giorno, il giorno dopo l'app propone due sessioni brevi, una dopo l'altra o in due momenti, così il giro non resta indietro. Mai tre: se salti due giorni o più si riprende con una sola. Dopo sei giorni di fila arriva un giorno di riposo attivo, con camminata e routine di estensione. Le gambe non vengono mai proposte due giorni di fila, nemmeno per recuperare.",
        "Riscaldamento: 5–6 minuti di camminata sul tapis e 2–3 minuti di mobilità per le parti che lavorano. Nella revisione di Fradkin (2010) riscaldarsi ha migliorato la prestazione in quasi tutti i casi studiati. Il riscaldamento è fatto di movimenti, non di posizioni tenute: nella revisione di Behm (2016) lo stretching dinamico subito prima dell'attività dà un piccolo vantaggio, quello statico lungo (60 secondi o più per muscolo) una piccola perdita.",
        "Stretching finale: posizioni tenute 30 secondi, due volte per lato, a muscoli caldi. Secondo Behm (2016) lo stretching statico aumenta l'ampiezza di movimento ma non ha un effetto chiaro sugli infortuni, e il guadagno del momento dura meno di mezz'ora: per diventare più flessibile conta la costanza di ogni giorno in «Estensione e calci»; lo stretching di fine sessione serve a tornare calmo e a mantenere.",
        "La tecnica marziale ora è una sessione a sé («Tecnica», circa 12 minuti): la aggiungi quando vuoi, anche dopo un gruppo, senza allungare le sessioni di tutti i giorni."
      ],
      sources: ["schoenfeld2019", "fradkin", "behm", "who"]
    },
    {
      id: "segnali",
      title: "Quando fermarsi e chiamare il chirurgo",
      lead: "La maggior parte dei fastidi passa da sola. Alcuni segnali no.",
      body: [
        "Regola pratica di ogni giorno: un fastidio fino a 3 su 10 durante l'esercizio, che sparisce entro la mattina dopo, va bene. Se il giorno dopo il ginocchio è più gonfio, più rigido o si stende meno, la sessione successiva scendi di un livello.",
        "Senti il chirurgo o il fisioterapista se il ginocchio cede (si «sposta» o «scappa»), se il gonfiore cresce per più di 2–3 giorni, se si blocca, o se l'estensione non migliora in 3–4 settimane di lavoro quotidiano.",
        "Questo piano non sostituisce il fisioterapista: è il lavoro di tutti i giorni tra un controllo e l'altro. Un controllo con i test di forza misurati dal fisioterapista prima del ritorno al contatto vale molto."
      ],
      sources: ["cyclops", "moonPdf"]
    }
  ];

  /*
   * Arti marziali: le sei qualità che il recupero allena (l'esagono «Per le arti marziali»),
   * quanto ogni esercizio le allena (1–3) e quanto contano per ogni stile della Difesa (0–3).
   */
  const MA_GOALS = [
    { id: "alti", label: "Calci alti", text: "Femorali e polpacci lunghi con il ginocchio dritto: frontale, ascia e laterale che salgono." },
    { id: "aperti", label: "Calci laterali", text: "Adduttori lunghi e anca che si apre: laterale, circolare, calci ad arco e spaccata." },
    { id: "frusta", label: "Camera e frustata", text: "Il ginocchio sale veloce nella camera e la gamba si stende fino in fondo: è l'estensione completa." },
    { id: "appoggio", label: "Gamba d'appoggio", text: "Equilibrio su una gamba, ginocchio in linea sopra il piede, avampiede che gira." },
    { id: "potenza", label: "Spinta e potenza", text: "Gambe forti per spostamenti esplosivi, ginocchiate, cambi di livello e calci pesanti." },
    { id: "guardia", label: "Pugni e prese", text: "Spalle, braccia e tronco: guardia alta, colpi che arrivano, clinch e lotta." }
  ];
  const BUILDS = {
    "prono-appeso": { frusta: 1, alti: 1 }, "tallone-rialzo": { frusta: 1, appoggio: 1 }, "arco-corto": { frusta: 2 },
    "femorali-rialzo": { alti: 3 }, "polpaccio-muro": { appoggio: 2, alti: 1 }, "gambe-muro-v": { aperti: 3, alti: 1 },
    "estensione-attiva": { alti: 3, frusta: 2 }, "flessori-anca": { frusta: 2, alti: 1, potenza: 1 },
    "slancio-frontale": { alti: 3, frusta: 1, appoggio: 1 }, "slancio-laterale": { aperti: 3, appoggio: 1 }, "divaricata": { aperti: 3, alti: 2 },
    "slr": { frusta: 2, alti: 1 }, "sedia": { potenza: 2 }, "muro": { potenza: 1, appoggio: 1 }, "ponte": { potenza: 2 },
    "polpacci": { appoggio: 1, potenza: 1 }, "abduzione": { appoggio: 2, aperti: 1 }, "equilibrio": { appoggio: 3 },
    "step-up": { potenza: 2, appoggio: 1 }, "split-squat": { potenza: 2, appoggio: 1 }, "stacco-rumeno": { potenza: 2, alti: 1 },
    "estensione-seduto": { frusta: 3 }, "curl-scivolato": { frusta: 1, potenza: 1 }, "step-down": { appoggio: 3 }, "stella": { appoggio: 3 },
    "pogo": { potenza: 2, appoggio: 1 }, "atterraggio": { appoggio: 2, potenza: 1 }, "corsa": { potenza: 1, appoggio: 1 },
    "agilita": { appoggio: 2, potenza: 2 }, "salto-una-gamba": { potenza: 2, appoggio: 2 },
    "floor-press": { guardia: 3 }, "piegamenti": { guardia: 3 }, "rematore": { guardia: 3 }, "rematore-tavolo": { guardia: 3 },
    "lento": { guardia: 3 }, "alzate-laterali": { guardia: 2 }, "curl": { guardia: 2 }, "tricipiti": { guardia: 2 },
    "pullover": { guardia: 2 }, "ytw": { guardia: 2 }, "contadino": { guardia: 2, appoggio: 1 },
    "dead-bug": { guardia: 1, frusta: 1 }, "plank-laterale": { guardia: 1, appoggio: 1 }, "hollow": { guardia: 1, frusta: 1 },
    "shadow-seduto": { guardia: 3 }, "parate": { guardia: 3 }, "shadow-fermo": { guardia: 3, potenza: 1 },
    "colpi-equilibrio": { appoggio: 2, guardia: 1, frusta: 1 }, "passi-guardia": { appoggio: 2, potenza: 1 },
    "shadow-movimento": { guardia: 2, appoggio: 2 }, "corda": { appoggio: 2, potenza: 1 },
    "calci-rallentatore": { frusta: 3, alti: 1, aperti: 1, appoggio: 1 }, "calci-lenti": { frusta: 2, appoggio: 2, aperti: 1 },
    "sparring": { guardia: 2, appoggio: 1, potenza: 1 },
    "tm-cammino": { appoggio: 2, frusta: 1 }, "tm-salita": { potenza: 2, appoggio: 1 }, "tm-indietro": { frusta: 2, potenza: 1, appoggio: 1 },
    "tm-laterale": { appoggio: 2, aperti: 1, potenza: 1 }, "tm-round": { potenza: 2, appoggio: 1, guardia: 1 },
    "un-legext": { frusta: 3 }, "un-abduzione": { appoggio: 2, aperti: 2 }, "un-curl-gamba": { frusta: 1, potenza: 1 },
    "un-chest": { guardia: 3 }, "un-row": { guardia: 2 }, "un-shoulder": { guardia: 2 }, "un-lat": { guardia: 2 }, "un-taglio": { guardia: 2, potenza: 2 },
    "un-pec": { guardia: 2 }, "un-curl-braccia": { guardia: 2 }, "un-tricipiti": { guardia: 3 }, "un-crunch": { guardia: 1, potenza: 1 },
    "un-calcio-dietro": { potenza: 2, frusta: 1, appoggio: 1 }, "un-adduzione": { aperti: 2, appoggio: 1 }, "un-polpacci": { appoggio: 2, potenza: 1 },
    "un-tirata": { guardia: 2 }, "un-alzate-dietro": { guardia: 2 }, "un-pulley": { guardia: 2 }, "un-curl-piedi": { guardia: 2 }, "un-kickback": { guardia: 2 },
    "un-pullover": { guardia: 1, potenza: 1 },
    "risc-anche": { alti: 1, aperti: 1, appoggio: 1 }, "risc-braccia": { guardia: 1 }, "risc-busto": { potenza: 1, guardia: 1 },
    "st-quadricipite": { frusta: 2, alti: 1 }, "st-petto": { guardia: 1 }, "st-dorsali": { guardia: 1 }, "st-braccia": { guardia: 1 },
    "st-cobra": { potenza: 1 }, "st-fianchi": { aperti: 1, potenza: 1 }
  };
  EXERCISES.forEach((e) => { e.builds = BUILDS[e.id] || {}; });
  // gli stili della Difesa (stessi id di defense/martial-data.js)
  const STYLE_NEEDS = {
    taekwondo: { mine: "il tuo taekwondo", name: "Taekwondo", needs: { alti: 3, aperti: 3, frusta: 3, appoggio: 2, potenza: 1, guardia: 0 }, text: "Il taekwondo vive di calci alti e veloci: femorali e adduttori lunghi, una camera rapida e una gamba d'appoggio che gira stabile." },
    karate: { mine: "il tuo karate", name: "Karate", needs: { alti: 2, aperti: 2, frusta: 3, appoggio: 2, potenza: 1, guardia: 2 }, text: "Nel karate calci e pugni contano uguale: camera netta per mae, yoko e mawashi geri, posizioni stabili, pugni che partono dall'anca." },
    muaythai: { mine: "la tua muay thai", name: "Muay Thai", needs: { alti: 1, aperti: 1, frusta: 1, appoggio: 3, potenza: 3, guardia: 2 }, text: "Nella muay thai il circolare gira su una gamba d'appoggio solida e parte dall'anca; poi ginocchiate e clinch: servono forza ed equilibrio." },
    boxe: { mine: "la tua boxe", name: "Boxe", needs: { alti: 0, aperti: 0, frusta: 0, appoggio: 2, potenza: 2, guardia: 3 }, text: "Nella boxe le gambe portano i colpi: gioco di gambe sugli avampiedi e spinta del diretto da terra." },
    capoeira: { mine: "la tua capoeira", name: "Capoeira", needs: { alti: 2, aperti: 3, frusta: 1, appoggio: 2, potenza: 2, guardia: 1 }, text: "La capoeira chiede anche aperte per la ginga e i calci ad arco (meia lua), e tanta forza sulle gambe." },
    kungfu: { mine: "il tuo kung fu", name: "Kung Fu (Wing Chun)", needs: { alti: 0, aperti: 1, frusta: 1, appoggio: 2, potenza: 1, guardia: 3 }, text: "Nel Wing Chun conta la struttura: posizione stabile, calci bassi e diretti, mani veloci." },
    lotta: { mine: "la tua lotta", name: "Lotta", needs: { alti: 0, aperti: 1, frusta: 0, appoggio: 1, potenza: 3, guardia: 3 }, text: "Nella lotta servono gambe che spingono nei cambi di livello e braccia e tronco che tengono la presa." },
    sambo: { mine: "il tuo sambo", name: "Sambo", needs: { alti: 0, aperti: 1, frusta: 0, appoggio: 2, potenza: 3, guardia: 3 }, text: "Nel sambo proiezioni e leve: gambe esplosive, equilibrio nelle prese, braccia e tronco forti." },
    systema: { mine: "il tuo systema", name: "Systema", needs: { alti: 0, aperti: 1, frusta: 0, appoggio: 2, potenza: 1, guardia: 2 }, text: "Nel systema contano rilassamento, equilibrio e movimento morbido: gambe stabili e tronco forte." }
  };

  return { AREAS, PHASES, GATES, GRAFTS, FLEX, EXERCISES, CYCLE, SESSIONS, SESSIONS_BASE, SESSION_INFO, TESTS, SOURCES, LESSONS, MA_GOALS, STYLE_NEEDS };
});
