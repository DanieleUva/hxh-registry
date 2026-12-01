export const categorieNen = [
  {
    id: "potenziamento",
    label: "Potenziamento",
    descrizione: "Aumenta le capacità fisiche e la resistenza di corpo e oggetti.",
  },
  {
    id: "trasformazione",
    label: "Trasformazione",
    descrizione: "Cambia la natura dell'aura, dandole proprietà come elasticità o elettricità.",
  },
  {
    id: "materializzazione",
    label: "Materializzazione",
    descrizione: "Crea oggetti concreti a partire dall'aura.",
  },
  {
    id: "specializzazione",
    label: "Specializzazione",
    descrizione: "Abilità uniche che non rientrano nelle altre cinque categorie.",
  },
  {
    id: "manipolazione",
    label: "Manipolazione",
    descrizione: "Controlla oggetti, animali o persone.",
  },
  {
    id: "emissione",
    label: "Emissione",
    descrizione: "Separa l'aura dal corpo per usarla a distanza.",
  },
]

// Per i personaggi che non usano il Nen o il cui tipo non è stato rivelato
export const nenNessuna = {
  id: "nessuna",
  label: "Non nota",
  descrizione: "Il personaggio non usa il Nen oppure la sua categoria non è mai stata rivelata.",
}

export function getNen(id) {
  return categorieNen.find((categoria) => categoria.id === id) ?? nenNessuna
}