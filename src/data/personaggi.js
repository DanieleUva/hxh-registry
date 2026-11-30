export const STATI = {
  vivo: "Vivo",
  deceduto: "Deceduto",
  incerto: "Incerto",
}

const dati = [
  {
    id: "gon-freecss",
    nome: "Gon Freecss",
    ruolo: "Protagonista",
    nen: "potenziamento",
    stato: "vivo",
    affiliazioni: ["Associazione Hunter"],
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
]

// Aggiunge a ogni personaggio un numero di licenza (0001, 0002, ...)
export const personaggi = dati.map((p, i) => ({
  ...p,
  numero: String(i + 1).padStart(4, "0"),
}))

// Elenco delle affiliazioni, senza doppioni e in ordine alfabetico
export const affiliazioni = [...new Set(personaggi.flatMap((p) => p.affiliazioni))].sort()