export const STATI = {
  vivo: "Vivo",
  deceduto: "Deceduto",
  incerto: "Incerto",
}

// Come aggiungere un personaggio: copia un blocco, incollalo in fondo all'array
// e cambia i dati. Il campo "id" è anche il nome della foto:
// public/personaggi/<id>.jpg
//
// nen: potenziamento | trasformazione | materializzazione |
//      specializzazione | manipolazione | emissione | nessuna
// poteri: può essere vuoto ([]) se il personaggio non usa il Nen
//         o se non lo abbiamo ancora catalogato.

const dati = [
  {
    id: "gon-freecss",
    nome: "Gon Freecss",
    ruolo: "Protagonista",
    nen: "potenziamento",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter", "Famiglia Freecss"],
    aspetto: "Ragazzino dai capelli neri e ispidi, quasi sempre in verde e in movimento.",
    storia:
      "Cresciuto sull'Isola Balena da sua zia, Gon scopre che il padre è un Hunter famoso e decide di diventarlo a sua volta per ritrovarlo. Lungo il cammino stringe amicizie profonde e scopre il Nen.",
    poteri: [
      {
        nome: "Jajanken",
        descrizione:
          "Concentra l'aura nel pugno per un colpo devastante, con tre varianti ispirate alle mosse di sasso, carta e forbici.",
      },
    ],
  },
  {
    id: "killua-zoldyck",
    nome: "Killua Zoldyck",
    ruolo: "Ex assassino e migliore amico di Gon",
    nen: "trasformazione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter", "Famiglia Zoldyck"],
    aspetto: "Capelli bianchi e ribelli, occhi azzurri e movenze feline.",
    storia:
      "Cresciuto in una famiglia di assassini professionisti, Killua se ne va per vivere come un ragazzino qualsiasi e trova in Gon il suo primo vero amico.",
    poteri: [
      {
        nome: "Elettricità",
        descrizione:
          "Trasforma l'aura in scariche elettriche, usate per sferrare colpi e per potenziare i riflessi fino a muoversi a velocità altissime.",
      },
    ],
  },
  {
    id: "kurapika",
    nome: "Kurapika",
    ruolo: "Ultimo sopravvissuto del clan Kurta",
    nen: "materializzazione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter", "Clan Kurta"],
    aspetto: "Biondo, dai modi composti. I suoi occhi diventano rossi quando prova emozioni forti.",
    storia:
      "Ha giurato di vendicare il suo popolo, sterminato per i suoi occhi scarlatti. Diventa Hunter per avere i mezzi e le informazioni per rintracciare i colpevoli.",
    poteri: [
      {
        nome: "Catene",
        descrizione:
          "Crea catene dotate di capacità particolari, la più nota delle quali serve a immobilizzare l'avversario.",
      },
    ],
  },
  {
    id: "leorio-paradinight",
    nome: "Leorio Paradinight",
    ruolo: "Aspirante medico",
    nen: "emissione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Alto e slanciato, indossa quasi sempre un completo scuro con la cravatta.",
    storia:
      "Vuole diventare medico per curare chi non può permetterselo, e punta alla licenza da Hunter per ottenere il denaro necessario agli studi. Dietro i modi bruschi nasconde un cuore generoso.",
    poteri: [
      {
        nome: "Pugno a distanza",
        descrizione: "Proietta l'aura fuori dal corpo e la usa per colpire a distanza.",
      },
    ],
  },
  {
    id: "hisoka-morow",
    nome: "Hisoka Morow",
    ruolo: "Illusionista imprevedibile",
    nen: "trasformazione",
    stato: "incerto",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Capelli rossi, trucco da clown con una stella e una lacrima sul viso, sorriso inquietante.",
    storia:
      "Eccentrico e imprevedibile, vive per affrontare avversari forti. Tiene d'occhio Gon e aspetta che maturi abbastanza da diventare una sfida degna di lui.",
    poteri: [
      {
        nome: "Bungee Gum",
        descrizione:
          "Dà all'aura le proprietà della gomma elastica e di un adesivo, per agganciare e tirare a sé gli avversari.",
      },
    ],
  },
  {
    id: "chrollo-lucilfer",
    nome: "Chrollo Lucilfer",
    ruolo: "Capo della Brigata Fantasma",
    nen: "specializzazione",
    stato: "vivo",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Capelli neri, una croce sulla fronte e un lungo mantello nero con una croce rovesciata sul retro.",
    storia:
      "Carismatico e freddo, guida una banda di ladri cresciuta a Meteor City. Per lui il furto è un'arte, e non esita a sacrificare i suoi per raggiungere un obiettivo.",
    poteri: [
      {
        nome: "Ruba-abilità",
        descrizione:
          "Con un libro sottrae i poteri altrui, ma solo se si verificano precise condizioni.",
      },
    ],
  },
  {
    id: "illumi-zoldyck",
    nome: "Illumi Zoldyck",
    ruolo: "Fratello maggiore di Killua",
    nen: "manipolazione",
    stato: "vivo",
    affiliazioni: ["Famiglia Zoldyck"],
    aspetto: "Lunghi capelli neri e occhi enormi, sempre privi di espressione.",
    storia:
      "Assassino impeccabile e devoto alla famiglia, è convinto che Killua sia nato solo per uccidere e cerca di riportarlo a casa con ogni mezzo.",
    poteri: [
      {
        nome: "Aghi di controllo",
        descrizione:
          "Inserisce aghi nel corpo dei bersagli per comandarli a distanza, e li usa anche per cambiare il proprio aspetto.",
      },
    ],
  },
  {
    id: "isaac-netero",
    nome: "Isaac Netero",
    ruolo: "Presidente dell'Associazione Hunter",
    nen: "potenziamento",
    stato: "deceduto",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Anziano minuto con una lunga barba bianca e un sorriso sornione.",
    storia:
      "Presidente dell'Associazione per molti anni, è considerato tra i combattenti più forti del mondo. Dopo una vita di allenamento, si misura con l'avversario più temibile che abbia mai incontrato.",
    poteri: [
      {
        nome: "Bodhisattva",
        descrizione:
          "Evoca una gigantesca statua dalle molte braccia che colpisce con una velocità impressionante.",
      },
    ],
  },
  {
    id: "feitan-portor",
    nome: "Feitan Portor",
    ruolo: "Torturatore della Brigata Fantasma",
    nen: "trasformazione",
    stato: "vivo",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Basso di statura, con il volto in gran parte nascosto dal colletto alto.",
    storia:
      "Combattente rapido e spietato, ha una naturale inclinazione per la crudeltà e per gli interrogatori.",
    poteri: [
      {
        nome: "Sole Nascente",
        descrizione: "Trasforma l'aura in fuoco per bruciare gli avversari.",
      },
    ],
  },
  {
    id: "kite",
    nome: "Kite",
    ruolo: "Esploratore e mentore di Gon",
    nen: "materializzazione",
    stato: "deceduto",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Giovane esploratore dal portamento tranquillo e dallo sguardo attento.",
    storia:
      "Ex allievo del padre di Gon ed esperto di creature rare, aiuta Gon a ritrovare le tracce del padre e gli fa da guida. Per il ragazzo diventa una figura di riferimento.",
    poteri: [
      {
        nome: "Crazy Slots",
        descrizione:
          "Evoca un'arma scelta a sorte tra quelle del suo repertorio, con effetti diversi a seconda del risultato.",
      },
    ],
  },
  {
    id: "uvogin",
    nome: "Uvogin",
    ruolo: "Forza bruta della Brigata Fantasma",
    nen: "potenziamento",
    stato: "deceduto",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Un colosso muscoloso, dal fisico imponente.",
    storia:
      "Il membro della Brigata più forte sul piano fisico. Ama le sfide e non sopporta di tirarsi indietro. Incontra il suo destino a Yorknew, scontrandosi con Kurapika.",
    poteri: [
      {
        nome: "Big Bang Impact",
        descrizione: "Concentra tutta l'aura nel pugno per un colpo di potenza enorme.",
      },
    ],
  },
  {
    id: "machi-komacine",
    nome: "Machi Komacine",
    ruolo: "Cucitrice della Brigata Fantasma",
    nen: "trasformazione",
    stato: "vivo",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Donna riservata e composta, con lo sguardo serio di chi osserva prima di agire.",
    storia:
      "Fredda e pragmatica, si occupa spesso di curare i compagni e di tenere sotto controllo le situazioni delicate.",
    poteri: [
      {
        nome: "Filo di aura",
        descrizione:
          "Crea fili sottilissimi con cui cuce ferite, lega i nemici e ripara oggetti e persone.",
      },
    ],
  },

  // ===== Nuovi personaggi =====
  {
    id: "ging-freecss",
    nome: "Ging Freecss",
    ruolo: "Padre di Gon e Hunter leggendario",
    nen: "nessuna",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter", "Famiglia Freecss"],
    aspetto: "Dall'aria spensierata e un po' trasandata, ha lo sguardo di chi non si prende mai troppo sul serio.",
    storia:
      "Hunter celebre e quasi mitico, ha lasciato Gon ancora piccolo per inseguire le sue avventure. Per il figlio diventa l'obiettivo da raggiungere: il motivo per cui parte per il suo viaggio.",
    poteri: [],
  },
  {
    id: "mito-freecss",
    nome: "Mito Freecss",
    ruolo: "Zia e tutrice di Gon",
    nen: "nessuna",
    stato: "vivo",
    affiliazioni: ["Famiglia Freecss"],
    aspetto: "Donna dal carattere deciso e dall'aria alla mano.",
    storia:
      "Ha cresciuto Gon sull'Isola Balena con affetto e fermezza. Teme per lui, ma sa che non può trattenerlo dal seguire la sua strada.",
    poteri: [],
  },
  {
    id: "biscuit-krueger",
    nome: "Biscuit Krueger",
    ruolo: "Maestra di Nen di Gon e Killua",
    nen: "trasformazione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Ha l'aspetto di una ragazzina dal vestito vistoso, ma è molto più grande di quanto sembri.",
    storia:
      "Insegnante severa ed esigente, prende Gon e Killua sotto la sua guida per far loro padroneggiare davvero il Nen. È ossessionata dalla bellezza e dalla giovinezza, e non perdona la mancanza di impegno.",
    poteri: [
      {
        nome: "Estetica magica",
        descrizione:
          "Modifica l'aspetto e le proporzioni del proprio corpo, mostrando una forza che il suo aspetto da ragazzina non lascia sospettare.",
      },
    ],
  },
  {
    id: "wing",
    nome: "Wing",
    ruolo: "Istruttore di Nen",
    nen: "potenziamento",
    stato: "vivo",
    affiliazioni: ["Arena dei Cieli"],
    aspetto: "Uomo dai modi educati e dall'aria pacata, sempre composto.",
    storia:
      "Combattente dell'Arena dei Cieli e maestro paziente, introduce Gon e Killua ai principi del Nen. Prende il suo ruolo di insegnante con grande serietà.",
    poteri: [],
  },
  {
    id: "zeno-zoldyck",
    nome: "Zeno Zoldyck",
    ruolo: "Nonno di Killua",
    nen: "trasformazione",
    stato: "vivo",
    affiliazioni: ["Famiglia Zoldyck"],
    aspetto: "Anziano di bassa statura, dall'aria apparentemente innocua.",
    storia:
      "Uno dei più esperti assassini della famiglia. Dietro i modi spicci e l'aspetto minuto si nasconde un'esperienza di combattimento immensa.",
    poteri: [],
  },
  {
    id: "silva-zoldyck",
    nome: "Silva Zoldyck",
    ruolo: "Capofamiglia degli Zoldyck",
    nen: "trasformazione",
    stato: "vivo",
    affiliazioni: ["Famiglia Zoldyck"],
    aspetto: "Uomo imponente, dal fisico massiccio e dallo sguardo severo.",
    storia:
      "Guida la famiglia di assassini più temuta del mondo e ha cresciuto i figli secondo le regole ferree del loro mestiere.",
    poteri: [],
  },
  {
    id: "nobunaga-hazama",
    nome: "Nobunaga Hazama",
    ruolo: "Spadaccino della Brigata Fantasma",
    nen: "potenziamento",
    stato: "vivo",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Porta una katana alla cintura e un abbigliamento che ricorda quello dei samurai.",
    storia:
      "Impulsivo e diretto, è uno dei membri più legati ai compagni della Brigata. Si lascia guidare dall'istinto più che dalla strategia.",
    poteri: [],
  },
  {
    id: "phinks-magcub",
    nome: "Phinks Magcub",
    ruolo: "Combattente della Brigata Fantasma",
    nen: "potenziamento",
    stato: "vivo",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Individuo rude e diretto, dal fisico allenato.",
    storia:
      "Combattente robusto e dal carattere battagliero, è fedele alla Brigata e pronto a lanciarsi nelle missioni più rischiose.",
    poteri: [],
  },
  {
    id: "shalnark",
    nome: "Shalnark",
    ruolo: "Stratega e informatico della Brigata Fantasma",
    nen: "manipolazione",
    stato: "vivo",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Ragazzo dall'aria giovanile e allegra, con un cellulare sempre a portata di mano.",
    storia:
      "Si occupa della raccolta di informazioni e della parte tecnologica delle operazioni. Dietro i modi tranquilli è un avversario pericoloso.",
    poteri: [
      {
        nome: "Black Voice",
        descrizione:
          "Inserisce un'antenna di aura nel bersaglio e lo controlla a distanza tramite un cellulare.",
      },
    ],
  },
  {
    id: "shizuku-murasaki",
    nome: "Shizuku Murasaki",
    ruolo: "Raccoglitrice della Brigata Fantasma",
    nen: "materializzazione",
    stato: "vivo",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Ragazza con grandi occhiali e un'aria assente.",
    storia:
      "Distratta e quasi svagata, sembra sempre altrove. Questo non le impedisce di essere una combattente affidabile quando serve.",
    poteri: [
      {
        nome: "Blinky",
        descrizione:
          "Materializza un aspirapolvere dalla forma di creatura che inghiotte ciò che le interessa.",
      },
    ],
  },
  {
    id: "pakunoda",
    nome: "Pakunoda",
    ruolo: "Lettrice di ricordi della Brigata Fantasma",
    nen: "specializzazione",
    stato: "deceduto",
    affiliazioni: ["Brigata Fantasma"],
    aspetto: "Donna composta e dallo sguardo attento.",
    storia:
      "Profondamente legata ai compagni, mette il benessere della Brigata prima di tutto. Il suo destino si compie durante gli eventi di Yorknew.",
    poteri: [
      {
        nome: "Lettura della memoria",
        descrizione:
          "Legge i ricordi di chi tocca e può trasferirli ad altri sotto forma di proiettili di aura.",
      },
    ],
  },
  {
    id: "neon-nostrade",
    nome: "Neon Nostrade",
    ruolo: "Figlia del boss dei Nostrade",
    nen: "specializzazione",
    stato: "vivo",
    affiliazioni: ["Famiglia Nostrade"],
    aspetto: "Giovane viziata e capricciosa, abituata a ottenere tutto ciò che desidera.",
    storia:
      "Figlia del capo della Famiglia Nostrade, ha la passione ossessiva di collezionare oggetti rari e macabri. Il suo potere divinatorio la rende preziosa per il padre.",
    poteri: [
      {
        nome: "Lovely Ghostwriter",
        descrizione:
          "Scrive previsioni sul futuro delle persone in uno stato simile alla trance, quasi senza accorgersene.",
      },
    ],
  },
  {
    id: "meruem",
    nome: "Meruem",
    ruolo: "Re delle Formiche Chimera",
    nen: "specializzazione",
    stato: "deceduto",
    affiliazioni: ["Formiche Chimera"],
    aspetto: "Imponente e inquietante, ha un portamento regale e uno sguardo che incute timore.",
    storia:
      "Nato con intelligenza e forza fuori dal comune, considera gli umani inferiori. Il confronto con una giovane giocatrice di gungi inizia però a cambiare il suo modo di vedere il mondo.",
    poteri: [],
  },
  {
    id: "neferpitou",
    nome: "Neferpitou",
    ruolo: "Guardia reale del Re delle Formiche",
    nen: "specializzazione",
    stato: "deceduto",
    affiliazioni: ["Formiche Chimera"],
    aspetto: "Creatura dall'aspetto felino, dai movimenti sinuosi e dallo sguardo imperscrutabile.",
    storia:
      "Una delle guardie reali del Re, fedelissima al suo sovrano e indifferente alla sorte altrui. Diventa uno degli avversari più temibili affrontati da Gon.",
    poteri: [
      {
        nome: "Terpsichora",
        descrizione: "Controlla corpi senza vita, facendoli muovere come marionette.",
      },
    ],
  },
  {
    id: "morel-mackernasey",
    nome: "Morel Mackernasey",
    ruolo: "Allievo di Netero e fumatore di pipa",
    nen: "manipolazione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Uomo dall'aspetto imponente, con una pipa quasi sempre in bocca.",
    storia:
      "Hunter esperto e allievo di Netero, si unisce alla squadra incaricata di fermare le Formiche Chimera mettendo la sua esperienza al servizio del gruppo.",
    poteri: [
      {
        nome: "Controllo del fumo",
        descrizione:
          "Manipola il fumo della sua pipa per intrappolare e spostare gli avversari.",
      },
    ],
  },
  {
    id: "knuckle-bine",
    nome: "Knuckle Bine",
    ruolo: "Allievo di Netero e combattente a mani nude",
    nen: "emissione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Uomo robusto e dall'aria battagliera, sempre pronto allo scontro.",
    storia:
      "Hunter dal carattere impulsivo ma leale, è uno degli allievi di Netero. Affronta le sfide di petto e non sopporta le ingiustizie.",
    poteri: [],
  },
  {
    id: "shoot-mcmahon",
    nome: "Shoot McMahon",
    ruolo: "Allievo di Netero e compagno di Knuckle",
    nen: "manipolazione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Giovane Hunter dall'aria seria, spesso al fianco di Knuckle.",
    storia:
      "Fa parte del gruppo di allievi di Netero e lavora in coppia con Knuckle. Più giovane dei compagni, cerca di non essere da meno.",
    poteri: [],
  },
  {
    id: "knov",
    nome: "Knov",
    ruolo: "Allievo di Netero e osservatore prudente",
    nen: "materializzazione",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter"],
    aspetto: "Uomo dall'aria calma e riflessiva.",
    storia:
      "Un altro degli allievi di Netero. Pragmatico e prudente, preferisce valutare bene la situazione prima di agire.",
    poteri: [],
  },
  {
    id: "kalluto-zoldyck",
    nome: "Kalluto Zoldyck",
    ruolo: "Fratello minore di Killua",
    nen: "manipolazione",
    stato: "vivo",
    affiliazioni: ["Famiglia Zoldyck"],
    aspetto: "Il più giovane dei fratelli Zoldyck, riservato e dal portamento misurato.",
    storia:
      "Cresciuto secondo le regole della famiglia di assassini, è il più giovane dei figli di Silva e Kikyo. Parla poco e osserva molto.",
    poteri: [],
  },
]

// Aggiunge a ogni personaggio un numero di licenza (0001, 0002, ...)
export const personaggi = dati.map((p, i) => ({
  ...p,
  numero: String(i + 1).padStart(4, "0"),
}))

// Elenco delle affiliazioni, senza doppioni e in ordine alfabetico
export const affiliazioni = [...new Set(personaggi.flatMap((p) => p.affiliazioni))].sort()