const STORAGE = {
  progress: "neuroflash_progress_v1",
  custom: "neuroflash_custom_cards_v1",
};

const groups = [
  {
    partial: "Primo parziale",
    section: "Dinamica ionica ed equazioni fondamentali",
    topic: "Concentrazioni ioniche fisiologiche",
    items: [
      ["Calcio esterno ≈ 1,5 mM", "V", "Il calcio extracellulare fisiologico e nell'ordine di 1-2 mM; 1,5 mM e un valore didatticamente corretto."],
      ["Sodio intracellulare ≈ 140 mM", "F", "Il valore di circa 140 mM appartiene soprattutto al potassio intracellulare. Il sodio intracellulare viene mantenuto basso, circa 10-15 mM."],
      ["Potassio esterno ≈ 4 mM", "V", "Il potassio extracellulare fisiologico e vicino a 4 mM, molto piu basso del potassio intracellulare."],
      ["Sodio esterno ≈ 255 mM", "F", "Il sodio extracellulare e normalmente circa 140-145 mM, non 255 mM."],
      ["Sodio interno ≈ 10 mM", "V", "Il sodio intracellulare e mantenuto basso dalla pompa Na+/K+ e dai gradienti di membrana; 10 mM e un riferimento corretto."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Dinamica ionica ed equazioni fondamentali",
    topic: "Concentrazioni ioniche fisiologiche - Variante 2023",
    items: [
      ["Calcio esterno ≈ 1,5 mM", "V", "La concentrazione extracellulare del calcio libero e circa 1-2 mM; il valore 1,5 mM rientra nel riferimento fisiologico."],
      ["Sodio intracellulare ≈ 140 mM", "F", "140 mM descrive il potassio intracellulare, mentre il sodio dentro la cellula resta circa 10-15 mM."],
      ["Potassio esterno ≈ 4 mM", "V", "Il K+ extracellulare e basso rispetto all'interno della cellula e si colloca intorno a 4 mM."],
      ["Sodio interno ≈ 55 mM", "F", "Il sodio intracellulare fisiologico non e 55 mM: e molto piu basso, circa 10-15 mM."],
      ["Sodio interno ≈ 10 mM", "V", "Un valore di circa 10 mM e compatibile con la bassa concentrazione intracellulare di Na+ nelle cellule eccitabili."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Dinamica ionica ed equazioni fondamentali",
    topic: "Equazione di Nernst",
    items: [
      ["Misura sperimentalmente il potenziale di equilibrio di ogni ione permeante la membrana", "F", "L'equazione di Nernst calcola teoricamente il potenziale di equilibrio a partire dalle concentrazioni e dalla valenza dello ione."],
      ["Misura il numero di ioni a cavallo della membrana", "F", "Non conta gli ioni: usa il rapporto tra concentrazioni intra- ed extracellulari per stimare un potenziale elettrico."],
      ["E una misura sperimentale del potenziale di membrana", "F", "Il potenziale di membrana si misura con strumenti elettrofisiologici; Nernst e una relazione matematica."],
      ["Verifica a quale potenziale elettrico il passaggio netto dello ione attraverso la membrana e zero", "V", "Il potenziale di equilibrio e proprio il valore in cui gradiente chimico e gradiente elettrico si bilanciano per quello ione."],
      ["Calcola il potenziale di inversione/equilibrio della corrente per ogni singolo ione permeabile", "V", "Per un singolo ione permeante, Nernst fornisce il potenziale al quale la corrente netta cambia verso o si annulla."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Dinamica ionica ed equazioni fondamentali",
    topic: "Equazione di Nernst - Variante 2023",
    items: [
      ["Misurare il potenziale di riposo delle cellule nervose", "F", "Il potenziale di riposo dipende da piu ioni e dalle relative permeabilita; per questo si usa l'equazione di Goldman."],
      ["Misura il numero di ioni permeanti attraverso una membrana", "F", "Nernst non misura quantita di ioni o flussi sperimentali: calcola un potenziale di equilibrio."],
      ["E una misura sperimentale del potenziale di membrana", "F", "E una formula teorica, non una registrazione sperimentale del voltaggio."],
      ["Calcola le concentrazioni ioniche delle soluzioni", "F", "Nel suo uso classico parte dalle concentrazioni note e restituisce il potenziale di equilibrio, non il contrario."],
      ["Calcola il potenziale di inversione della corrente per ogni ione permeabile", "V", "Il potenziale di inversione per un singolo ione coincide con il suo potenziale di equilibrio calcolabile con Nernst."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Proprieta biofisiche della membrana",
    topic: "Capacita di membrana (Cm)",
    items: [
      ["E responsabile del cambiamento di potenziale immediatamente dopo lo stimolo", "V", "La membrana si comporta come un condensatore: all'inizio dello stimolo assorbe corrente capacitiva e modifica il voltaggio."],
      ["In assenza di variazione del voltaggio/stimolo ha resistenza infinita", "V", "A regime, un condensatore ideale blocca la corrente continua e quindi equivale a una resistenza infinita."],
      ["E responsabile dell'accumulo di cariche a cavallo della membrana", "V", "Il doppio strato lipidico separa cariche sui due lati e si comporta come un condensatore biologico."],
      ["Fa entrare sodio e potassio attraverso la membrana", "F", "Il passaggio di Na+ e K+ avviene attraverso canali ionici resistivi, non attraverso la componente capacitiva lipidica."],
      ["E la struttura biologica che permette di separare cariche elettriche in una soluzione ionica", "V", "La membrana isola due soluzioni conduttive e permette accumulo di carica sulle superfici opposte."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Proprieta biofisiche della membrana",
    topic: "Resistenza di membrana biologica (Rm)",
    items: [
      ["Dipendente dal voltaggio", "V", "Nelle membrane eccitabili molti canali cambiano stato in funzione del voltaggio, modificando la resistenza complessiva."],
      ["In assenza di canali ionici voltaggio- e tempo-dipendenti risponde alla legge di Ohm", "V", "Se resta solo una componente passiva di leakage, la relazione corrente-voltaggio e approssimativamente ohmica."],
      ["Indipendente dal tempo", "V/F", "E vero per la sola componente passiva, ma falso per membrane con canali attivi il cui gating cambia nel tempo."],
      ["Inversamente proporzionale al diametro/area del poro aperto sulla membrana", "V", "Piu area conduttiva aperta significa maggiore conduttanza e quindi minore resistenza."],
      ["Voltaggio- e tempo-dipendente", "V", "Quando sono coinvolti canali attivi, apertura e chiusura dipendono sia dal voltaggio sia dalla cinetica temporale."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Proprieta biofisiche della membrana",
    topic: "Resistenza di membrana in una cellula nervosa - Variante 2023",
    items: [
      ["Dipendenza dal voltaggio", "V", "La resistenza cambia quando il voltaggio modifica la probabilita di apertura dei canali ionici."],
      ["In assenza di canali ionici voltaggio- e tempo-dipendenti risponde alla legge di Ohm", "V", "Senza gating attivo, il comportamento elettrico passivo puo essere descritto dalla legge di Ohm."],
      ["Non e dipendente dal tempo", "F", "Nelle cellule nervose i canali hanno cinetiche di apertura e chiusura, quindi la resistenza puo cambiare nel tempo."],
      ["E direttamente proporzionale all'area della cellula", "F", "Aumentando l'area aumentano i percorsi conduttivi in parallelo; la resistenza totale tende a diminuire."],
      ["E voltaggio- e tempo-dipendente", "V", "La membrana nervosa contiene canali attivi la cui conduttanza dipende da voltaggio e tempo."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Elettrofisiologia cellulare e modelli matematici",
    topic: "Corrente di sodio fast TTX-sensibile",
    items: [
      ["Risponde alla legge di Ohm", "F", "La corrente del Na+ voltaggio-dipendente ha una conduttanza variabile e non lineare, legata alla probabilita di gating."],
      ["Mostra un'inattivazione voltaggio- e tempo-dipendente", "V", "I canali del Na+ si aprono rapidamente e poi inattivano con una cinetica dipendente da voltaggio e tempo."],
      ["E importante per determinare la concentrazione di sodio", "F", "La corrente usa il gradiente di Na+ gia esistente; non e il meccanismo principale che stabilisce la concentrazione ionica."],
      ["E importante durante la fase di ripolarizzazione del potenziale d'azione", "F", "La corrente rapida del Na+ sostiene soprattutto la depolarizzazione; la ripolarizzazione dipende principalmente dal K+."],
      ["L'attivazione e descritta da un esponenziale alla terza potenza", "V", "Nel modello di Hodgkin-Huxley l'attivazione del sodio e descritta dalla variabile m elevata alla terza potenza."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Elettrofisiologia cellulare e modelli matematici",
    topic: "Corrente di sodio TTX-sensibile - Variante 2023",
    items: [
      ["Dipende dal tempo e dal voltaggio", "V", "Il gating dei canali del Na+ ha attivazione e inattivazione con cinetiche tempo- e voltaggio-dipendenti."],
      ["Ha un potenziale di Nernst di circa +50 mV", "V", "Con concentrazioni fisiologiche, il potenziale di equilibrio del Na+ e positivo, spesso intorno a +50/+60 mV."],
      ["Non e dipendente dal tempo", "F", "La corrente sodica cambia nel tempo per attivazione rapida e inattivazione."],
      ["E responsabile della depolarizzazione veloce del potenziale d'azione", "V", "L'ingresso rapido di Na+ produce la fase ascendente rapida del potenziale d'azione."],
      ["Per rimuovere l'inattivazione deve essere riportata a potenziali inferiori a circa -60 mV", "V", "La ripolarizzazione a potenziali negativi consente ai canali inattivati di tornare nello stato chiuso attivabile."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Elettrofisiologia cellulare e modelli matematici",
    topic: "Corrente di potassio delayed rectifier TEA-sensibile",
    items: [
      ["Dipende dalla concentrazione di sodio", "F", "La corrente delayed rectifier e una corrente di K+ e dipende dal gradiente elettrochimico del potassio."],
      ["Non mostra una cinetica di inattivazione", "V", "Nel modello classico si attiva e si de-attiva, ma non ha una rapida inattivazione intrinseca come il Na+."],
      ["E determinante per stabilire il potenziale di riposo delle cellule", "F", "Il riposo e sostenuto soprattutto da correnti leak e canali di K+ di riposo, non dal delayed rectifier voltaggio-dipendente."],
      ["Contribuisce a ripolarizzare la cellula durante il potenziale d'azione", "V", "L'apertura ritardata dei canali K+ favorisce l'uscita di K+ e riporta il potenziale verso valori negativi."],
      ["L'attivazione viene descritta da una funzione a singolo esponenziale", "F", "Nel modello Hodgkin-Huxley l'attivazione e sigmoidale e descritta da n^4, non da un singolo esponenziale semplice."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Elettrofisiologia cellulare e modelli matematici",
    topic: "Potenziale d'azione della cellula nervosa",
    items: [
      ["Dura 1-2 millisecondi", "V", "Nel neurone il potenziale d'azione classico ha durata breve, tipicamente nell'ordine di 1-2 ms."],
      ["La sua ampiezza e compresa tra E_Na ed E_K", "V", "Il voltaggio oscilla tra valori vicini ai limiti imposti dai potenziali di equilibrio di Na+ e K+."],
      ["Mostra una ripolarizzazione piu veloce della depolarizzazione", "F", "La depolarizzazione sodica e piu rapida; la ripolarizzazione potassica e ritardata e piu lenta."],
      ["E dovuto a correnti di sodio e potassio che si attivano contemporaneamente", "F", "Le correnti sono temporalmente sfasate: Na+ si attiva rapidamente, K+ con ritardo."],
      ["E in grado di modificare la composizione lipidica delle membrane biologiche", "F", "Il potenziale d'azione e un evento elettrico e di gating ionico, non un meccanismo di rimodellamento lipidico."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Elettrofisiologia cellulare e modelli matematici",
    topic: "Potenziale d'azione della cellula nervosa - Variante 2023",
    items: [
      ["Dura 1-2 millisecondi", "V", "La durata tipica dello spike nervoso e nell'ordine dei millisecondi."],
      ["La sua ampiezza e compresa tra E_Na ed E_K", "V", "I potenziali di equilibrio di sodio e potassio delimitano la dinamica di ampiezza dello spike."],
      ["Mostra una depolarizzazione piu veloce della ripolarizzazione", "V", "La fase ascendente mediata dal Na+ e piu rapida della ripolarizzazione mediata dal K+."],
      ["E dovuto a correnti sodio e potassio che si attivano contemporaneamente", "F", "L'attivazione non e simultanea: il Na+ domina prima, il K+ interviene con latenza."],
      ["E in grado di modificare la composizione lipidica delle membrane biologiche", "F", "Non cambia la composizione lipidica; cambia transitoriamente il potenziale di membrana."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Elettrofisiologia cellulare e modelli matematici",
    topic: "Voltage-clamp",
    items: [
      ["Misurare le caratteristiche biofisiche delle membrane biologiche", "V", "Il voltage-clamp permette di controllare il voltaggio e studiare le proprieta biofisiche della membrana."],
      ["Misurare la capacita di membrana", "V", "Le correnti capacitive evocate da step di voltaggio permettono di stimare la capacita di membrana."],
      ["Misurare le resistenze di membrana", "V", "Dalla relazione tra corrente e voltaggio si possono stimare conduttanza e resistenza di membrana."],
      ["Misurare le correnti ioniche che attraversano la membrana", "V", "Il voltage-clamp registra la corrente necessaria a mantenere il potenziale imposto, rivelando correnti ioniche."],
      ["Misurare le concentrazioni ioniche a cavallo della membrana", "F", "Le concentrazioni si determinano con metodi chimici o ionoselettivi; il clamp misura correnti e proprieta elettriche."],
    ],
  },
  {
    partial: "Primo parziale",
    section: "Elettrofisiologia cellulare e modelli matematici",
    topic: "Modello di Hodgkin-Huxley",
    items: [
      ["E in contrasto con la formulazione I_Na = i_Na · N_Na · P(V,t)", "F", "Quella formulazione e coerente con il modello: corrente come prodotto di singolo canale, numero di canali e probabilita di apertura."],
      ["Considera V_M - E_Na e V_M - E_K come forze trainanti per gli ioni", "V", "La driving force e la differenza tra potenziale di membrana e potenziale di equilibrio dello ione."],
      ["Mostra un'interpretazione matematica delle correnti ioniche responsabili dell'eccitabilita cellulare", "V", "Il modello formalizza correnti Na+ e K+ con variabili di gating e conduttanze dipendenti dal voltaggio."],
      ["Sfrutta la capacita di membrana per far fluire gli ioni attraverso la membrana", "F", "Gli ioni fluiscono nei pori canale; la capacita descrive accumulo di carica, non passaggio ionico."],
      ["E basato su una modifica della legge di Ohm", "V", "Le correnti sono descritte come conduttanza variabile moltiplicata per la driving force, una forma ohmica modificata."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Comunicazione sinaptica e recettori",
    topic: "Sinapsi elettriche",
    items: [
      ["La cellula presinaptica contiene molte vescicole di neurotrasmettitore", "F", "Le vescicole sono tipiche delle sinapsi chimiche; nelle sinapsi elettriche il passaggio avviene tramite gap junction."],
      ["Ci sono ponti citoplasmatici tra cellule adiacenti", "V", "Le gap junction creano continuita funzionale tra citoplasmi, consentendo passaggio diretto di corrente."],
      ["E possibile trasmettere anche iperpolarizzazioni", "V", "Una sinapsi elettrica trasmette variazioni elettrotoniche di entrambi i segni."],
      ["Le correnti elettrotoniche possono fluire anche tra cellule di dimensioni diverse", "V", "La connessione elettrica non richiede cellule identiche; l'effetto dipende pero dalle proprieta passive delle cellule accoppiate."],
      ["Le cellule devono essere di uguali dimensioni", "F", "La dimensione uguale non e una condizione necessaria per il coupling elettrico."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Comunicazione sinaptica e recettori",
    topic: "Sinapsi elettriche - Variante 2023",
    items: [
      ["Sono bidirezionali nel condurre la corrente elettrotonica", "V", "Le gap junction permettono spesso passaggio bidirezionale di corrente tra cellule accoppiate."],
      ["Sono utilizzate per sincronizzare l'insorgenza del potenziale d'azione in molte cellule", "V", "L'accoppiamento elettrico coordina rapidamente l'attivita di popolazioni cellulari."],
      ["Hanno vescicole di neurotrasmettitore nella membrana presinaptica", "F", "Il rilascio vescicolare di neurotrasmettitore appartiene alle sinapsi chimiche."],
      ["Sono voltaggio- e tempo-dipendenti", "F", "In prima approssimazione funzionano come conduttanze passive di accoppiamento, non come canali di gating rapido responsabili dello spike."],
      ["Funzionano solo tra cellule di uguali dimensioni", "F", "Possono connettere cellule di dimensioni diverse; cambiera l'efficacia del trasferimento elettrico."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Comunicazione sinaptica e recettori",
    topic: "Eccitazione di una sinapsi chimica dipendente da",
    items: [
      ["Dalla corrente di potassio sensibile al TEA", "V", "Il blocco del K+ puo allungare il potenziale presinaptico, aumentare ingresso di Ca2+ e quindi rilascio vescicolare."],
      ["Dalla corrente sodio TTX-sensibile nella membrana presinaptica", "V", "La corrente sodica presinaptica contribuisce alla propagazione del potenziale d'azione fino al terminale."],
      ["Dal numero di vescicole rilasciate dalla membrana presinaptica", "V", "Piu vescicole rilasciate significano piu neurotrasmettitore e maggiore risposta postsinaptica."],
      ["Dal calcio intracellulare", "V", "L'aumento di Ca2+ nel terminale presinaptico e il segnale chiave che innesca l'esocitosi."],
      ["Dal numero di recettori nella membrana presinaptica", "F", "La risposta eccitatoria principale dipende dai recettori postsinaptici; quelli presinaptici modulano, ma non sono il bersaglio primario."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Comunicazione sinaptica e recettori",
    topic: "Recettori nicotinici",
    items: [
      ["Sono capaci di attivare un secondo messaggero", "F", "I recettori nicotinici sono ionotropici: aprono direttamente un canale ionico senza cascata metabotropica primaria."],
      ["Attivati, depolarizzano la membrana", "V", "L'apertura del canale cationico favorisce ingresso netto di cariche positive e depolarizzazione."],
      ["Sono dipendenti dal calcio", "F", "Sono attivati dall'acetilcolina; possono far passare cationi, ma non sono recettori dipendenti dal Ca2+."],
      ["Hanno un potenziale di inversione a circa -20 mV", "V", "Nel set didattico e accettato questo valore; fisicamente il reversal e spesso vicino a 0 mV per permeabilita a Na+ e K+."],
      ["Sono composti da 5 subunita", "V", "Il recettore nicotinico e un canale ionotropico pentamerico."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Comunicazione sinaptica e recettori",
    topic: "Recettori NMDA",
    items: [
      ["Producono un secondo messaggero", "F", "Sono recettori ionotropici; il Ca2+ che entra puo agire a valle come messaggero, ma il recettore non e metabotropico."],
      ["Hanno un blocco da magnesio", "V", "A potenziali negativi Mg2+ blocca il poro; la depolarizzazione rimuove il blocco."],
      ["Sono selettivi per lo ione calcio", "F", "Sono permeabili al Ca2+, ma lasciano passare anche Na+ e K+."],
      ["Sono sulle cellule inibitorie", "F", "Sono recettori del glutammato tipicamente associati alla trasmissione eccitatoria, anche se possono essere presenti in diversi circuiti."],
      ["Non basta l'aggancio del glutammato per poterli attivare", "V", "Servono co-agonista come glicina o D-serina e rimozione del blocco da Mg2+ tramite depolarizzazione."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Fisiologia muscolare e sistemi sensoriali",
    topic: "Accoppiamento eccitazione-contrazione",
    items: [
      ["I recettori rianodinici (RyR) sono canali di calcio", "V", "I RyR sono canali del reticolo sarcoplasmatico che rilasciano Ca2+ nel citosol."],
      ["Le membrane dei tubuli a T sono eccitabili", "V", "I tubuli T propagano il segnale elettrico all'interno della fibra muscolare."],
      ["I recettori diidropiridinici (DHPR) sono strutturalmente canali di calcio", "V", "I DHPR appartengono ai canali del calcio di tipo L; nel muscolo scheletrico agiscono soprattutto come sensori di voltaggio."],
      ["I recettori rianodinici nelle cellule del ventricolo sono fisicamente connessi con i recettori diidropiridinici", "F", "Nel cuore l'accoppiamento e chimico tramite calcium-induced calcium release, non meccanico diretto come nello scheletrico."],
      ["I canali CICR sono voltaggio-dipendenti", "F", "I canali del calcium-induced calcium release sono attivati dal Ca2+ intracellulare, non direttamente dal voltaggio."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Fisiologia muscolare e sistemi sensoriali",
    topic: "Contrazione del muscolo scheletrico",
    items: [
      ["Gli elementi passivi hanno una relazione di Hooke lineare tra forza e lunghezza", "V", "Nel modello elastico semplice, la componente passiva puo essere approssimata da una relazione lineare forza-lunghezza."],
      ["Gli elementi passivi del muscolo sono elementi visco-elastici", "V", "Tessuti connettivi e componenti elastiche muscolari mostrano proprieta sia viscose sia elastiche."],
      ["La massima forza isometrica e prodotta con distanza tra le linee Z del sarcomero di 3 μm", "F", "La sovrapposizione ottimale actina-miosina si ha circa a 2,0-2,2 μm, non a 3 μm."],
      ["Le teste della miosina sono rilasciate dal legame con l'actina solo in presenza di ATP", "V", "Il legame dell'ATP alla miosina permette il distacco dall'actina; senza ATP compare rigidita."],
      ["Le teste della miosina hanno attivita ATPasica", "V", "La miosina idrolizza ATP per alimentare il ciclo dei ponti trasversali."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Fisiologia muscolare e sistemi sensoriali",
    topic: "Contrazione isotonica del muscolo scheletrico",
    items: [
      ["La lunghezza del muscolo rimane costante", "F", "Nella contrazione isotonica la tensione resta circa costante mentre la lunghezza cambia."],
      ["La forza e proporzionale alla distanza tra le linee Z del sarcomero", "F", "La relazione forza-lunghezza dipende dalla sovrapposizione dei filamenti e non e una semplice proporzionalita lineare alle linee Z."],
      ["La lunghezza del muscolo rimane costante solo se la forza applicata e uguale alla massima forza isometrica del muscolo", "V", "Se il carico e pari alla massima forza isometrica, il muscolo non riesce ad accorciarsi e la lunghezza resta costante."],
      ["Gli elementi non smorzati hanno una relazione lineare tra forza e lunghezza", "V", "Una componente elastica ideale non smorzata segue una relazione tipo Hooke tra deformazione e forza."],
      ["La troponina viene modificata dalla presenza degli ioni calcio", "V", "Il Ca2+ si lega alla troponina C e sposta il complesso troponina-tropomiosina, liberando i siti dell'actina."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Fisiologia muscolare e sistemi sensoriali",
    topic: "Bastoncelli della retina",
    items: [
      ["I canali del sodio sono chiusi al buio", "F", "Al buio i canali cGMP-dipendenti sono aperti e sostengono la corrente di buio."],
      ["La rodopsina e una proteina di membrana", "V", "La rodopsina e un fotopigmento transmembrana dei dischi dei bastoncelli."],
      ["La transducina e una proteina G", "V", "La transducina e la proteina G attivata dalla rodopsina nella cascata fototrasduttiva."],
      ["Al buio il potenziale di membrana dei bastoncelli e circa -60 mV", "F", "Al buio i bastoncelli sono relativamente depolarizzati, circa -40 mV; la luce causa iperpolarizzazione verso -60/-70 mV."],
      ["Al buio i canali di potassio sono costantemente aperti", "V", "I canali K+ contribuiscono alla corrente di uscita che bilancia la corrente entrante al buio."],
    ],
  },
  {
    partial: "Secondo parziale",
    section: "Fisiologia muscolare e sistemi sensoriali",
    topic: "Percezione del suono",
    items: [
      ["Esistono cellule ciliate che traducono il segnale pressorio in frequenze di potenziali d'azione", "F", "Le cellule ciliate generano potenziali recettoriali graduati; i potenziali d'azione nascono nelle fibre afferenti."],
      ["Il meccanismo martello-incudine-staffa e di origine elastica", "F", "La catena degli ossicini funziona come adattatore meccanico di impedenza, non come meccanismo puramente elastico."],
      ["La membrana timpanica e responsabile della prima trasformazione delle onde sonore", "V", "Il timpano converte onde pressorie dell'aria in vibrazioni meccaniche."],
      ["I canali semicircolari sono responsabili dell'orientamento spaziale quando si e nella posizione supina", "F", "I canali semicircolari rilevano accelerazioni angolari; la gravita statica dipende da utricolo e sacculo."],
      ["I canali ionici di potassio meccano-attivati sono responsabili della depolarizzazione delle cellule ciliate", "V", "La deflessione delle stereociglia apre canali meccano-sensibili e l'endolinfa ricca di K+ favorisce ingresso di K+."],
    ],
  },
];

const baseCards = groups.flatMap((group, groupIndex) =>
  group.items.map(([question, answer, reason], itemIndex) => ({
    id: `card-${String(groupIndex + 1).padStart(2, "0")}-${String(itemIndex + 1).padStart(2, "0")}`,
    partial: group.partial,
    section: group.section,
    topic: group.topic,
    question,
    answer,
    reason,
  })),
);

const baseById = Object.fromEntries(baseCards.map((card) => [card.id, card]));

const els = {
  partialButtons: [...document.querySelectorAll("[data-partial]")],
  topicFilter: document.querySelector("#topicFilter"),
  statusFilter: document.querySelector("#statusFilter"),
  searchBox: document.querySelector("#searchBox"),
  visibleCount: document.querySelector("#visibleCount"),
  knownCount: document.querySelector("#knownCount"),
  reviewCount: document.querySelector("#reviewCount"),
  resetFiltersButton: document.querySelector("#resetFiltersButton"),
  deckLabel: document.querySelector("#deckLabel"),
  topicTitle: document.querySelector("#topicTitle"),
  cardCounter: document.querySelector("#cardCounter"),
  partialTag: document.querySelector("#partialTag"),
  sectionTag: document.querySelector("#sectionTag"),
  editedBadge: document.querySelector("#editedBadge"),
  questionText: document.querySelector("#questionText"),
  answerBlock: document.querySelector("#answerBlock"),
  answerPill: document.querySelector("#answerPill"),
  resultCopy: document.querySelector("#resultCopy"),
  reasonText: document.querySelector("#reasonText"),
  answerButtons: [...document.querySelectorAll("[data-answer]")],
  previousButton: document.querySelector("#previousButton"),
  nextButton: document.querySelector("#nextButton"),
  flipButton: document.querySelector("#flipButton"),
  markButtons: [...document.querySelectorAll("[data-status]")],
  shuffleButton: document.querySelector("#shuffleButton"),
  exportButton: document.querySelector("#exportButton"),
  importButton: document.querySelector("#importButton"),
  importFile: document.querySelector("#importFile"),
  progressRing: document.querySelector("#progressRing"),
  progressPercent: document.querySelector("#progressPercent"),
  sessionTitle: document.querySelector("#sessionTitle"),
  sessionCopy: document.querySelector("#sessionCopy"),
  toggleReasonButton: document.querySelector("#toggleReasonButton"),
  reasonPanelText: document.querySelector("#reasonPanelText"),
  editForm: document.querySelector("#editForm"),
  editQuestion: document.querySelector("#editQuestion"),
  editAnswer: document.querySelector("#editAnswer"),
  editPartial: document.querySelector("#editPartial"),
  editReason: document.querySelector("#editReason"),
  saveState: document.querySelector("#saveState"),
  restoreCardButton: document.querySelector("#restoreCardButton"),
  resetProgressButton: document.querySelector("#resetProgressButton"),
  resetEditsButton: document.querySelector("#resetEditsButton"),
};

const state = {
  partial: "Primo parziale",
  topic: "all",
  status: "all",
  search: "",
  index: 0,
  revealed: false,
  selectedAnswer: null,
  reasonHidden: false,
  order: null,
};

let progress = readStorage(STORAGE.progress, {});
let custom = readStorage(STORAGE.custom, {});
let filteredCards = [];

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCards() {
  return baseCards.map((card) => ({ ...card, ...(custom[card.id] || {}) }));
}

function getStatus(card) {
  return progress[card.id]?.status || "new";
}

function isEdited(card) {
  return Boolean(custom[card.id]);
}

function answerLabel(answer) {
  return {
    V: "Vero",
    F: "Falso",
    "V/F": "Dipende",
  }[answer] || answer;
}

function normalize(value) {
  return String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function updateTopicOptions(cards) {
  const previous = state.topic;
  const topics = [...new Set(cards
    .filter((card) => state.partial === "Tutte" || card.partial === state.partial)
    .map((card) => card.topic))]
    .sort((a, b) => a.localeCompare(b, "it"));

  els.topicFilter.innerHTML = [
    `<option value="all">Tutti gli argomenti</option>`,
    ...topics.map((topic) => `<option value="${escapeHtml(topic)}">${escapeHtml(topic)}</option>`),
  ].join("");

  state.topic = previous === "all" || topics.includes(previous) ? previous : "all";
  els.topicFilter.value = state.topic;
}

function getFilteredCards(cards) {
  let list = cards.filter((card) => {
    const byPartial = state.partial === "Tutte" || card.partial === state.partial;
    const byTopic = state.topic === "all" || card.topic === state.topic;
    const bySearch = !state.search || normalize(`${card.question} ${card.reason} ${card.topic} ${card.section}`).includes(normalize(state.search));
    const byStatus = state.status === "all"
      || (state.status === "edited" ? isEdited(card) : getStatus(card) === state.status);
    return byPartial && byTopic && bySearch && byStatus;
  });

  if (state.order) {
    const orderMap = new Map(state.order.map((id, index) => [id, index]));
    list = [...list].sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
  }

  return list;
}

function currentCard() {
  return filteredCards[state.index] || null;
}

function render() {
  const cards = getCards();
  updateTopicOptions(cards);
  filteredCards = getFilteredCards(cards);

  if (state.index >= filteredCards.length) state.index = Math.max(0, filteredCards.length - 1);

  renderFilterButtons();
  renderStats(cards);
  renderCard();
}

function renderFilterButtons() {
  els.partialButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.partial === state.partial);
  });
}

function renderStats(cards) {
  const scoped = cards.filter((card) => state.partial === "Tutte" || card.partial === state.partial);
  const known = scoped.filter((card) => getStatus(card) === "known").length;
  const review = scoped.filter((card) => getStatus(card) === "later" || getStatus(card) === "unknown").length;
  const progressValue = scoped.length ? Math.round((known / scoped.length) * 100) : 0;

  els.visibleCount.textContent = filteredCards.length;
  els.knownCount.textContent = known;
  els.reviewCount.textContent = review;
  els.progressRing.style.setProperty("--progress", progressValue);
  els.progressPercent.textContent = `${progressValue}%`;
  els.sessionTitle.textContent = state.partial;
  els.sessionCopy.textContent = `${known} conosciute su ${scoped.length}. ${review} da rivedere.`;
}

function renderCard() {
  const card = currentCard();
  const empty = !card;

  toggleControls(empty);

  if (empty) {
    els.deckLabel.textContent = state.partial;
    els.topicTitle.textContent = "Nessuna card";
    els.cardCounter.textContent = "0 / 0";
    els.partialTag.textContent = "Filtro vuoto";
    els.sectionTag.textContent = "Allarga la ricerca";
    els.editedBadge.hidden = true;
    els.questionText.textContent = "Non ci sono card che corrispondono ai filtri attuali.";
    els.answerBlock.hidden = true;
    els.reasonPanelText.textContent = "Rimuovi un filtro o seleziona un altro parziale per continuare.";
    clearEditor();
    return;
  }

  const status = getStatus(card);
  const attempt = progress[card.id];
  const revealed = state.revealed || Boolean(state.selectedAnswer);
  const correct = state.selectedAnswer ? state.selectedAnswer === card.answer : null;

  els.deckLabel.textContent = card.partial;
  els.topicTitle.textContent = card.topic;
  els.cardCounter.textContent = `${state.index + 1} / ${filteredCards.length}`;
  els.partialTag.textContent = card.partial;
  els.sectionTag.textContent = card.section;
  els.editedBadge.hidden = !isEdited(card);
  els.questionText.textContent = card.question;

  els.answerBlock.hidden = !revealed;
  els.answerPill.textContent = answerLabel(card.answer);
  els.answerPill.className = `answer-pill ${card.answer === "F" ? "is-false" : ""} ${card.answer === "V/F" ? "is-mixed" : ""}`;
  els.resultCopy.textContent = correct === null
    ? "Risposta ufficiale"
    : correct
      ? "Hai risposto correttamente"
      : `Hai scelto ${answerLabel(state.selectedAnswer)}`;
  els.reasonText.textContent = card.reason;

  els.reasonPanelText.hidden = state.reasonHidden;
  els.reasonPanelText.textContent = card.reason;
  els.toggleReasonButton.textContent = state.reasonHidden ? "Mostra" : "Nascondi";

  els.flipButton.textContent = revealed ? "Nascondi risposta" : "Mostra risposta";
  els.answerButtons.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.answer === state.selectedAnswer);
  });
  els.markButtons.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.status === status);
  });

  els.sessionCopy.textContent = attempt?.attempts
    ? `Ultima risposta: ${answerLabel(attempt.lastAnswer)}. Tentativi: ${attempt.attempts}, corrette: ${attempt.correct || 0}.`
    : `Card ${state.index + 1} di ${filteredCards.length}. Rispondi Vero, Falso o Dipende.`;

  populateEditor(card);
}

function toggleControls(disabled) {
  [
    ...els.answerButtons,
    ...els.markButtons,
    els.previousButton,
    els.nextButton,
    els.flipButton,
    els.restoreCardButton,
    ...els.editForm.querySelectorAll("button, input, select, textarea"),
  ].forEach((control) => {
    control.disabled = disabled;
  });
}

function populateEditor(card) {
  const active = document.activeElement;
  const activeField = active && ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName);
  if (activeField && els.editForm.contains(active)) return;
  els.editQuestion.value = card.question;
  els.editAnswer.value = card.answer;
  els.editPartial.value = card.partial;
  els.editReason.value = card.reason;
  els.saveState.textContent = isEdited(card) ? "Corretta" : "Originale";
}

function clearEditor() {
  els.editQuestion.value = "";
  els.editAnswer.value = "V";
  els.editPartial.value = "Primo parziale";
  els.editReason.value = "";
  els.saveState.textContent = "Vuota";
}

function chooseAnswer(answer) {
  const card = currentCard();
  if (!card) return;

  const entry = progress[card.id] || { attempts: 0, correct: 0, status: "new" };
  const correct = answer === card.answer;
  entry.attempts += 1;
  entry.correct = (entry.correct || 0) + (correct ? 1 : 0);
  entry.lastAnswer = answer;
  entry.lastCorrect = correct;
  entry.lastSeen = new Date().toISOString();
  if (entry.status === "new" || !entry.status) entry.status = correct ? "known" : "unknown";
  progress[card.id] = entry;
  writeStorage(STORAGE.progress, progress);

  state.selectedAnswer = answer;
  state.revealed = true;
  render();
}

function markCard(status) {
  const card = currentCard();
  if (!card) return;

  progress[card.id] = {
    ...(progress[card.id] || { attempts: 0, correct: 0 }),
    status,
    lastSeen: new Date().toISOString(),
  };
  writeStorage(STORAGE.progress, progress);
  move(1);
}

function move(delta) {
  if (!filteredCards.length) return;
  state.index = (state.index + delta + filteredCards.length) % filteredCards.length;
  state.revealed = false;
  state.selectedAnswer = null;
  render();
}

function saveCurrentCard(event) {
  event?.preventDefault();
  const card = currentCard();
  if (!card) return;

  custom[card.id] = {
    question: els.editQuestion.value.trim() || baseById[card.id].question,
    answer: els.editAnswer.value,
    partial: els.editPartial.value,
    reason: els.editReason.value.trim() || baseById[card.id].reason,
  };
  writeStorage(STORAGE.custom, custom);

  state.partial = custom[card.id].partial;
  state.topic = "all";
  state.status = "all";
  state.search = "";
  state.index = 0;
  state.revealed = true;
  state.selectedAnswer = null;
  els.searchBox.value = "";
  els.statusFilter.value = "all";
  render();
  els.saveState.textContent = "Salvata";
}

function restoreCurrentCard() {
  const card = currentCard();
  if (!card) return;
  delete custom[card.id];
  writeStorage(STORAGE.custom, custom);
  state.partial = baseById[card.id].partial;
  state.topic = "all";
  state.status = "all";
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  render();
  els.saveState.textContent = "Originale";
}

function shuffleDeck() {
  const ids = getFilteredCards(getCards()).map((card) => card.id);
  for (let i = ids.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  state.order = ids;
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  render();
}

function resetFilters() {
  state.partial = "Primo parziale";
  state.topic = "all";
  state.status = "all";
  state.search = "";
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  state.order = null;
  els.statusFilter.value = "all";
  els.searchBox.value = "";
  render();
}

function exportState() {
  const payload = {
    app: "NeuroFlash",
    version: 1,
    exportedAt: new Date().toISOString(),
    progress,
    custom,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `neuroflash-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importState(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      progress = payload.progress && typeof payload.progress === "object" ? payload.progress : {};
      custom = payload.custom && typeof payload.custom === "object" ? payload.custom : {};
      writeStorage(STORAGE.progress, progress);
      writeStorage(STORAGE.custom, custom);
      state.index = 0;
      state.revealed = false;
      state.selectedAnswer = null;
      render();
    } catch {
      window.alert("File non valido: importa un export NeuroFlash in formato JSON.");
    } finally {
      els.importFile.value = "";
    }
  };
  reader.readAsText(file);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

els.partialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.partial = button.dataset.partial;
    state.topic = "all";
    state.status = "all";
    state.search = "";
    state.index = 0;
    state.revealed = false;
    state.selectedAnswer = null;
    state.order = null;
    els.statusFilter.value = "all";
    els.searchBox.value = "";
    render();
  });
});

els.topicFilter.addEventListener("change", (event) => {
  state.topic = event.target.value;
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  state.order = null;
  render();
});

els.statusFilter.addEventListener("change", (event) => {
  state.status = event.target.value;
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  state.order = null;
  render();
});

els.searchBox.addEventListener("input", (event) => {
  state.search = event.target.value;
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  state.order = null;
  render();
});

els.answerButtons.forEach((button) => {
  button.addEventListener("click", () => chooseAnswer(button.dataset.answer));
});

els.markButtons.forEach((button) => {
  button.addEventListener("click", () => markCard(button.dataset.status));
});

els.previousButton.addEventListener("click", () => move(-1));
els.nextButton.addEventListener("click", () => move(1));
els.flipButton.addEventListener("click", () => {
  state.revealed = !state.revealed;
  render();
});
els.shuffleButton.addEventListener("click", shuffleDeck);
els.resetFiltersButton.addEventListener("click", resetFilters);
els.toggleReasonButton.addEventListener("click", () => {
  state.reasonHidden = !state.reasonHidden;
  render();
});

els.editForm.addEventListener("input", () => {
  els.saveState.textContent = "Modificata";
});
els.editForm.addEventListener("submit", saveCurrentCard);
els.restoreCardButton.addEventListener("click", restoreCurrentCard);

els.resetProgressButton.addEventListener("click", () => {
  if (!window.confirm("Azzerare tutto il progresso salvato in questo browser?")) return;
  progress = {};
  writeStorage(STORAGE.progress, progress);
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  render();
});

els.resetEditsButton.addEventListener("click", () => {
  if (!window.confirm("Rimuovere tutte le correzioni salvate in questo browser?")) return;
  custom = {};
  writeStorage(STORAGE.custom, custom);
  state.index = 0;
  state.revealed = false;
  state.selectedAnswer = null;
  render();
});

els.exportButton.addEventListener("click", exportState);
els.importButton.addEventListener("click", () => els.importFile.click());
els.importFile.addEventListener("change", (event) => importState(event.target.files[0]));

document.addEventListener("keydown", (event) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
  if (event.key.toLowerCase() === "v") chooseAnswer("V");
  if (event.key.toLowerCase() === "f") chooseAnswer("F");
  if (event.key.toLowerCase() === "d") chooseAnswer("V/F");
  if (event.key === " ") {
    event.preventDefault();
    state.revealed = !state.revealed;
    render();
  }
});

render();
