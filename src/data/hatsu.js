import { categorieNen } from './nen'

// Ordine delle categorie sull'esagono (lo stesso di nen.js)
const ORDINE = categorieNen.map((c) => c.id)

// Efficienza in base alla distanza sull'esagono: 0 = la tua categoria, 3 = l'opposta
const PERCENTUALI = [100, 80, 60, 40]

export const BONUS_MASSIMO = 200
export const POTENZA_MASSIMA = 100 * (1 + BONUS_MASSIMO / 100)

export function efficienza(da, a) {
  const distanza = Math.abs(ORDINE.indexOf(da) - ORDINE.indexOf(a))
  return PERCENTUALI[Math.min(distanza, 6 - distanza)]
}

// Esempio: tabellaEfficienza("potenziamento") -> { potenziamento: 100, trasformazione: 80, ... }
export function tabellaEfficienza(nen) {
  return Object.fromEntries(ORDINE.map((id) => [id, efficienza(nen, id)]))
}

// bonus = quanto potenza aggiunge, difficolta = quanto è facile violarla
export const limitazioni = [
  {
    id: "bersaglio",
    label: "Un solo tipo di bersaglio",
    descrizione: "Funziona solo contro una persona o un gruppo preciso.",
    bonus: 40,
    difficolta: 10,
  },
  {
    id: "contatto",
    label: "Solo a contatto",
    descrizione: "Devi toccare il bersaglio per attivare il potere.",
    bonus: 15,
    difficolta: 10,
  },
  {
    id: "giornaliero",
    label: "Una volta al giorno",
    descrizione: "Dopo l'uso devi aspettare ventiquattro ore.",
    bonus: 20,
    difficolta: 15,
  },
  {
    id: "preparazione",
    label: "Lunga preparazione",
    descrizione: "Servono molti secondi di concentrazione prima di usarlo.",
    bonus: 15,
    difficolta: 10,
  },
  {
    id: "condizione",
    label: "Solo in certe condizioni",
    descrizione: "Per esempio solo di notte o solo sotto la pioggia.",
    bonus: 15,
    difficolta: 15,
  },
  {
    id: "rivelare",
    label: "Rivelare il potere",
    descrizione: "Devi spiegare all'avversario come funziona prima di usarlo.",
    bonus: 25,
    difficolta: 20,
  },
  {
    id: "sacrificio",
    label: "Sacrificio personale",
    descrizione: "Ogni uso ti costa energia vitale o salute.",
    bonus: 30,
    difficolta: 25,
  },
]

// moltiplicatore = quanto la penalità amplifica il bonus delle limitazioni
export const penalita = [
  {
    id: "nessuna",
    label: "Nessuna",
    descrizione: "Rompere il voto non ha conseguenze, quindi il Nen non lo prende sul serio.",
    moltiplicatore: 0.5,
    conseguenza: "Nessuna conseguenza",
  },
  {
    id: "debolezza",
    label: "Debolezza temporanea",
    descrizione: "Se rompi il voto perdi le forze per un periodo.",
    moltiplicatore: 1,
    conseguenza: "Perdi le forze per un periodo",
  },
  {
    id: "perdita",
    label: "Perdita del Nen",
    descrizione: "Se rompi il voto non potrai più usare il Nen.",
    moltiplicatore: 1.5,
    conseguenza: "Perdi il Nen per sempre",
  },
  {
    id: "morte",
    label: "Morte",
    descrizione: "Se rompi il voto muori. È il prezzo più alto, e dà il bonus maggiore.",
    moltiplicatore: 2,
    conseguenza: "Muori",
  },
]

export function calcola({ nen, abilita, limiti, idPenalita }) {
  const base = efficienza(nen, abilita)
  const scelte = limitazioni.filter((l) => limiti.includes(l.id))
  const pen = penalita.find((p) => p.id === idPenalita)

  const bonusGrezzo = scelte.reduce((totale, l) => totale + l.bonus, 0)
  const bonus = Math.min(Math.round(bonusGrezzo * pen.moltiplicatore), BONUS_MASSIMO)
  const potenza = Math.round(base * (1 + bonus / 100))

  const difficolta = scelte.reduce((totale, l) => totale + l.difficolta, 0)
  const rischio = Math.min(95, difficolta)

  return {
    base,
    bonus,
    potenza,
    rischio,
    conseguenza: pen.conseguenza,
    numeroLimiti: scelte.length,
  }
}

export function giudizio({ numeroLimiti, rischio, idPenalita }) {
  if (numeroLimiti === 0) {
    return "Nessun voto: il tuo potere è stabile e senza rischi, ma anche senza bonus."
  }
  if (idPenalita === "nessuna") {
    return "Senza una penalità il Nen non prende sul serio il tuo voto, e il bonus si dimezza."
  }
  if (idPenalita === "morte" && rischio >= 50) {
    return "Un potere enorme, ma ti basta un errore per morire. Solo per chi non sbaglia mai."
  }
  if (rischio >= 60) {
    return "Voto estremo: la potenza cresce, ma rispettarlo ogni volta è molto difficile."
  }
  if (rischio >= 30) {
    return "Voto impegnativo: un buon equilibrio tra potenza e rischio."
  }
  return "Voto sicuro: facile da rispettare, con un bonus contenuto."
}