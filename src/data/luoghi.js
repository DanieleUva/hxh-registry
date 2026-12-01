// Posizioni (x, y) sulla mappa stilizzata, che misura 1000 x 640.
// "etichetta" = nome breve scritto accanto al segnaposto
// "lato" = dove scriverlo: right | left | top | bottom
// "personaggi" = id dei personaggi (vedi personaggi.js)

export const luoghi = [
  {
    id: "isola-balena",
    nome: "Isola Balena",
    etichetta: "Isola Balena",
    tipo: "Isola",
    x: 845,
    y: 365,
    lato: "right",
    descrizione:
      "Una piccola isola tranquilla, lontana dal resto del mondo, dove Gon è cresciuto con la zia Mito. È il punto di partenza del suo viaggio.",
    eventi: [
      {
        titolo: "Una scoperta importante",
        testo:
          "Sull'isola Gon scopre che suo padre Ging è un Hunter famoso e decide di diventarlo a sua volta.",
      },
      {
        titolo: "La partenza",
        testo: "Saluta la zia e si imbarca per sostenere l'esame da Hunter.",
      },
    ],
    personaggi: ["gon-freecss", "mito-freecss"],
  },
  {
    id: "zaban-city",
    nome: "Zaban City",
    etichetta: "Zaban City",
    tipo: "Città",
    x: 690,
    y: 290,
    lato: "left",
    descrizione:
      "Città da cui prende il via l'esame da Hunter, dove i candidati si radunano prima di mettersi alla prova.",
    eventi: [
      {
        titolo: "L'arrivo dei candidati",
        testo:
          "Gon, Kurapika e Leorio raggiungono la città per l'esame e incontrano gli altri partecipanti.",
      },
    ],
    personaggi: ["gon-freecss", "kurapika", "leorio-paradinight"],
  },
  {
    id: "monte-kukuroo",
    nome: "Monte Kukuroo",
    etichetta: "Monte Kukuroo",
    tipo: "Montagna",
    x: 620,
    y: 165,
    lato: "top",
    descrizione:
      "Sulle sue pendici sorge la tenuta della famiglia Zoldyck, una fortezza isolata e sorvegliata dove nessuno entra senza permesso.",
    eventi: [
      {
        titolo: "Il ritorno di Killua",
        testo:
          "Dopo l'esame Killua torna alla sua famiglia, e questo spinge i suoi amici a muoversi.",
      },
      {
        titolo: "Il viaggio dei tre amici",
        testo: "Gon, Kurapika e Leorio raggiungono la montagna per riportare Killua con loro.",
      },
    ],
    personaggi: [
      "killua-zoldyck",
      "illumi-zoldyck",
      "zeno-zoldyck",
      "silva-zoldyck",
      "kalluto-zoldyck",
      "gon-freecss",
      "kurapika",
      "leorio-paradinight",
    ],
  },
  {
    id: "arena-dei-cieli",
    nome: "Arena dei Cieli",
    etichetta: "Arena dei Cieli",
    tipo: "Torre",
    x: 500,
    y: 285,
    lato: "bottom",
    descrizione:
      "Un grattacielo altissimo dove si svolgono incontri di combattimento: più si sale di piano, più gli avversari sono forti e i premi ricchi.",
    eventi: [
      {
        titolo: "La scalata",
        testo: "Gon e Killua combattono per salire di piano e guadagnare denaro.",
      },
      {
        titolo: "L'incontro con il Nen",
        testo: "Qui scoprono il Nen e iniziano ad allenarsi con l'aiuto di Wing.",
      },
      {
        titolo: "Il duello con Hisoka",
        testo: "Gon affronta Hisoka, un avversario imprevedibile e molto più forte di lui.",
      },
    ],
    personaggi: ["gon-freecss", "killua-zoldyck", "hisoka-morow", "wing"],
  },
  {
    id: "yorknew-city",
    nome: "Yorknew City",
    etichetta: "Yorknew City",
    tipo: "Città",
    x: 330,
    y: 250,
    lato: "bottom",
    descrizione:
      "Metropoli affollata e caotica che ogni anno ospita una grande asta clandestina, frequentata da collezionisti e malavitosi di tutto il mondo.",
    eventi: [
      {
        titolo: "L'asta clandestina",
        testo: "Un evento enorme in cui si vendono oggetti rari e illegali, ambiti da molti.",
      },
      {
        titolo: "La Brigata Fantasma colpisce",
        testo:
          "I ladri entrano in azione in città e attirano su di sé la vendetta di Kurapika.",
      },
      {
        titolo: "La caccia di Kurapika",
        testo:
          "Per avvicinarsi alla Brigata, Kurapika lavora come guardia del corpo della figlia dei Nostrade.",
      },
      {
        titolo: "Destini che si compiono",
        testo: "In questa città Uvogin e Pakunoda incontrano la loro fine.",
      },
    ],
    personaggi: [
      "gon-freecss",
      "killua-zoldyck",
      "kurapika",
      "leorio-paradinight",
      "hisoka-morow",
      "chrollo-lucilfer",
      "uvogin",
      "machi-komacine",
      "feitan-portor",
      "nobunaga-hazama",
      "phinks-magcub",
      "shalnark",
      "shizuku-murasaki",
      "pakunoda",
      "neon-nostrade",
    ],
  },
  {
    id: "meteor-city",
    nome: "Meteor City",
    etichetta: "Meteor City",
    tipo: "Città",
    x: 215,
    y: 305,
    lato: "right",
    descrizione:
      "Un'immensa discarica a cielo aperto, abitata da persone che ufficialmente non esistono e che il resto del mondo preferisce ignorare.",
    eventi: [
      {
        titolo: "La culla della Brigata",
        testo: "Qui nasce la Brigata Fantasma, la banda di ladri più temuta del mondo.",
      },
    ],
    personaggi: [
      "chrollo-lucilfer",
      "machi-komacine",
      "feitan-portor",
      "uvogin",
      "nobunaga-hazama",
      "phinks-magcub",
      "shalnark",
      "shizuku-murasaki",
      "pakunoda",
    ],
  },
  {
    id: "greed-island",
    nome: "Greed Island",
    etichetta: "Greed Island",
    tipo: "Isola",
    x: 190,
    y: 515,
    lato: "right",
    descrizione:
      "Un gioco di abilità creato da un gruppo di Hunter, con regole tutte sue: ci si sfida per completare una raccolta di carte speciali.",
    eventi: [
      {
        titolo: "Sulle tracce di Ging",
        testo:
          "Gon e Killua entrano nel gioco perché potrebbe aiutarli a ritrovare il padre di Gon.",
      },
      {
        titolo: "L'allenamento",
        testo: "Durante la sfida si allenano sotto la guida severa di Biscuit.",
      },
    ],
    personaggi: ["gon-freecss", "killua-zoldyck", "biscuit-krueger", "ging-freecss"],
  },
  {
    id: "ngl",
    nome: "NGL (Neo Green Life)",
    etichetta: "NGL",
    tipo: "Nazione",
    x: 430,
    y: 175,
    lato: "left",
    descrizione:
      "Piccola repubblica isolata che rifiuta la tecnologia moderna e vive secondo uno stile di vita naturale.",
    eventi: [
      {
        titolo: "La regina delle Formiche",
        testo:
          "Gon, Killua e Kite seguono le tracce delle Formiche Chimera fino a questo paese.",
      },
      {
        titolo: "Il sacrificio di Kite",
        testo:
          "Kite si sacrifica per far scappare Gon e Killua, che avvisano l'Associazione Hunter.",
      },
      {
        titolo: "La nascita del Re",
        testo: "Qui nasce Meruem, il Re delle Formiche Chimera.",
      },
    ],
    personaggi: ["gon-freecss", "killua-zoldyck", "kite", "neferpitou", "meruem"],
  },
  {
    id: "est-gorteau",
    nome: "Repubblica dell'Est Gorteau",
    etichetta: "Est Gorteau",
    tipo: "Nazione",
    x: 520,
    y: 170,
    lato: "bottom",
    descrizione:
      "Stato vicino all'NGL, chiuso e autoritario, che le Formiche Chimera conquistano in segreto per farne la loro base.",
    eventi: [
      {
        titolo: "La conquista",
        testo:
          "Le Formiche rovesciano il governo di nascosto e iniziano a costringere la popolazione a risvegliare il Nen.",
      },
      {
        titolo: "La squadra di sterminio",
        testo: "L'Associazione Hunter manda un gruppo di Hunter per fermare l'invasione.",
      },
      {
        titolo: "Lo scontro al palazzo",
        testo: "Netero affronta il Re delle Formiche in un duello decisivo.",
      },
    ],
    personaggi: [
      "gon-freecss",
      "killua-zoldyck",
      "isaac-netero",
      "morel-mackernasey",
      "knov",
      "knuckle-bine",
      "shoot-mcmahon",
      "meruem",
      "neferpitou",
    ],
  },
  {
    id: "continente-oscuro",
    nome: "Continente Oscuro",
    etichetta: "Continente Oscuro",
    tipo: "Regione ignota",
    x: 640,
    y: 565,
    lato: "top",
    descrizione:
      "Un territorio sterminato oltre i confini del mondo conosciuto, pericoloso e ancora in gran parte inesplorato. Per ora nel nostro archivio non ha né eventi né personaggi.",
    eventi: [],
    personaggi: [],
  },
]

export function getLuogo(id) {
  return luoghi.find((luogo) => luogo.id === id) ?? null
}

// I luoghi in cui compare un personaggio
export function luoghiDi(idPersonaggio) {
  return luoghi.filter((luogo) => luogo.personaggi.includes(idPersonaggio))
}