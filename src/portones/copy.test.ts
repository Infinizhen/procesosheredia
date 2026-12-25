import { describe, it, expect } from 'vitest'
import { LOCALE_CODES } from '../i18n/locales'
import { ALERTS, COPY } from './copy'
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

  it('never gives two things on the same list the same name', () => {
    const lists = [copy.memories, copy.folders, copy.titles, copy.dying]
    for (const list of lists) {
      const names = Object.values(list)
      expect(new Set(names).size).toBe(names.length)
    }
  })
})

it.each(['en', 'ja'] as const)('%s is not Spanish left behind', (lang) => {
  const original = new Map(texts(es))
  const same = texts(COPY[lang]).filter(
    ([path, text]) => original.get(path) === text,
  )
  // Duende has no translation, and her song keeps its title.
  expect(new Set(same.map(([, text]) => text))).toEqual(
    new Set(
      lang === 'en'
        ? ['Duende', 'Entrevista con mi diálogo', '']
        : ['Entrevista con mi diálogo', ''],
    ),
  )
})
