import { describe, it, expect } from 'vitest'
import { LOCALE_CODES, type LocaleCode } from '../i18n/locales'
import { ALERTS, CASTING_FILES, COPY } from './copy'
import type { AlertId } from './desk'

const { es } = COPY

/** Every text in a copy, with the path to it. */
function texts(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]]
  if (typeof value === 'function') return [[path, String(value('1', '2'))]]
  return Object.entries(value as object).flatMap(([key, child]) =>
    texts(child, `${path}.${key}`),
  )
}

describe.each(LOCALE_CODES)('the words of Portones in %s', (lang) => {
  const copy = COPY[lang]

  it('leaves nothing out', () => {
    // Lists too: the same lines, buttons and claims as the original.
    expect(texts(copy).map(([path]) => path)).toEqual(
      texts(es).map(([path]) => path),
    )
    // `cpu` is blank for the sadness: that one is measured live.
    const blank = texts(copy).filter(([, text]) => !text.trim())
    expect(blank.map(([path]) => path)).toEqual(['.tasks.sadness.cpu'])
  })

  it('has a label for every button that does something', () => {
    for (const id of Object.keys(ALERTS) as AlertId[]) {
      const { actions } = ALERTS[id]
      if (actions) {
        expect(copy.alerts[id].buttons, id).toHaveLength(actions.length)
      }
    }
  })

  it('names in the diary the photos that prove it', () => {
    const { criatura1, criatura2, criatura3 } = copy.creature
    for (const { name } of [criatura1, criatura2, criatura3]) {
      const proof = name.replace('.jpg', '').toLowerCase()
      expect(copy.creatureNotes.toLowerCase()).toContain(proof)
    }
  })

  it("doesn't tell how the audition went", () => {
    // Antonio's call: nobody knows, so nothing here may give it away.
    const told = Object.values(copy.casting).join(' ')
    expect(told).not.toMatch(
      /\b(gan[aoó]|perdi|won|wins?|lost|loses)\b|trof[eè]|elegid|cogid|trophy|chosen|優勝|合格|落選|トロフィー|guany|perdut|triad|escollid|gañ|perdeu|elixid|irabaz|galdu|garaikur|aukeratu/i,
    )
  })

  it('never gives two things on the same list the same name', () => {
    const photos = Object.values(copy.photos).map(({ name }) => name)
    const creature = Object.values(copy.creature).map(({ name }) => name)
    const antonio = Object.values(copy.antonio).map(({ name }) => name)
    const lists = [
      copy.memories,
      photos,
      creature,
      [copy.folders.casting, ...antonio],
      CASTING_FILES,
      copy.folders,
      copy.titles,
      copy.dying,
    ]
    for (const list of lists) {
      const names = Object.values(list)
      expect(new Set(names).size).toBe(names.length)
    }
  })
})

/** What a language writes just like Spanish: every text, path aside. */
function sameAsSpanish(lang: LocaleCode) {
  const original = new Map(texts(es))
  const same = texts(COPY[lang]).filter(
    ([path, text]) => original.get(path) === text,
  )
  return new Set(same.map(([, text]) => text))
}

it('gives every name its article in Catalan, as the artist asked', () => {
  const { ca } = COPY
  const { ui } = ca
  const all = [
    ...texts(ca).map(([, text]) => text),
    ...['Antonio', 'Manu'].flatMap((user) => [
      ui.heading(user),
      ui.processesOf(user),
    ]),
  ].filter((text) => text !== ca.folders.paquita) // a label, not a phrase
  const bare = all.flatMap(
    (text) =>
      text.match(
        /(?<!\b(?:el|del|al|la) |\bl’)\b(?:Manu|Antonio|Josete|Paquita)\b(?! la Lenta).{0,20}/gi,
      ) ?? [],
  )
  // Labels too: the inn's and the audition's.
  expect(bare).toEqual(['paquita jaen', 'josete (no shi veu re).jpg'])
})

it.each(['en', 'ja', 'eu'] as const)(
  '%s is not Spanish left behind',
  (lang) => {
    // Duende has no translation, her song keeps its title and a doctor is a doctor.
    expect(sameAsSpanish(lang)).toEqual(
      new Set([
        ...(lang === 'en' ? ['Duende', 'doctor 1.jpg', 'doctor 2.jpg'] : []),
        'Entrevista con mi diálogo',
        '',
      ]),
    )
  },
)

it.each(['ca', 'gl'] as const)('%s has no sentence left in Spanish', (lang) => {
  // Neighbours: they share plenty of single words, but hardly a phrase.
  const phrases = [...sameAsSpanish(lang)].filter(
    (text) => text.split(' ').length > 3,
  )
  expect(phrases.sort()).toEqual(
    [
      ...(lang === 'gl'
        ? ['Brazos tensores para guitarra', 'casting superidol paquita jaen']
        : []),
      'Entrevista con mi diálogo',
    ].sort(),
  )
})
