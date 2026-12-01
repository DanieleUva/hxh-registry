// Uso (dalla cartella del progetto): node scripts/scarica-immagini.mjs
// Chiede ad AniList l'elenco dei personaggi di Hunter x Hunter (2011),
// li abbina ai nostri per nome e salva i link in src/data/immagini.json

import { writeFile } from 'node:fs/promises'
import { personaggi } from '../src/data/personaggi.js'

const ENDPOINT = 'https://graphql.anilist.co'
const MAL_ID = 11061 // Hunter x Hunter (2011)

const QUERY = `
query ($idMal: Int, $page: Int) {
  Media(idMal: $idMal, type: ANIME) {
    title { romaji }
    characters(page: $page, perPage: 25) {
      pageInfo { hasNextPage }
      nodes {
        name { full alternative }
        image { large }
      }
    }
  }
}`

const pausa = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Minuscolo, senza accenti né simboli
function normalizza(testo) {
  return testo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Parole in ordine alfabetico: "Gon Freecss" e "Freecss Gon" diventano uguali
const chiave = (testo) => normalizza(testo).split(' ').sort().join(' ')

async function chiedi(pagina) {
  const risposta = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { idMal: MAL_ID, page: pagina } }),
  })

  if (!risposta.ok) {
    throw new Error(`AniList ha risposto con errore ${risposta.status}`)
  }

  const json = await risposta.json()
  if (json.errors) throw new Error(json.errors[0].message)
  return json.data.Media
}

// 1. Scarica tutti i personaggi della serie, 25 per pagina
const elenco = []
let pagina = 1
let continua = true

while (continua) {
  const media = await chiedi(pagina)
  if (pagina === 1) console.log(`Serie trovata: ${media.title.romaji}\n`)

  for (const nodo of media.characters.nodes) {
    const immagine = nodo.image?.large
    if (!immagine || immagine.includes('default')) continue

    const nomi = [nodo.name.full, ...(nodo.name.alternative ?? [])]
      .filter(Boolean)
      .map(normalizza)

    elenco.push({ nomi, immagine })
  }

  continua = media.characters.pageInfo.hasNextPage
  pagina += 1
  await pausa(1000) // una pausa tra le richieste, per non esagerare
}

console.log(`Personaggi con immagine su AniList: ${elenco.length}\n`)

// 2. Abbina i nostri personaggi a quelli di AniList
function cerca(nome) {
  // Prima prova: stesso nome
  const cercato = chiave(nome)
  const esatto = elenco.find((p) => p.nomi.some((n) => chiave(n) === cercato))
  if (esatto) return esatto

  // Seconda prova: un solo personaggio con lo stesso primo nome
  const primo = normalizza(nome).split(' ')[0]
  const candidati = elenco.filter((p) => p.nomi.some((n) => n.split(' ').includes(primo)))
  return candidati.length === 1 ? candidati[0] : null
}

const risultato = {}
const nonTrovati = []

for (const p of personaggi) {
  const trovato = cerca(p.nome)
  if (trovato) {
    risultato[p.id] = trovato.immagine
    console.log(`[ok] ${p.nome}`)
  } else {
    nonTrovati.push(p.nome)
    console.log(`[--] ${p.nome} (non trovato)`)
  }
}

// 3. Salva i link
await writeFile(
  new URL('../src/data/immagini.json', import.meta.url),
  JSON.stringify(risultato, null, 2) + '\n'
)

console.log(`\nFatto: ${Object.keys(risultato).length} immagini su ${personaggi.length}.`)
if (nonTrovati.length > 0) {
  console.log(`Senza immagine: ${nonTrovati.join(', ')}`)
}