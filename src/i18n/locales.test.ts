import { describe, it, expect } from 'vitest'
import { LOCALES, LOCALE_CODES, localeFromPath, pickLocale } from './locales'
import ca from './resources/ca'
import en from './resources/en'
import es from './resources/es'
import eu from './resources/eu'
import gl from './resources/gl'
import ja from './resources/ja'

describe('locales', () => {
  it('speaks six languages, the ones of Spain first', () => {
    expect(LOCALE_CODES).toEqual(['es', 'ca', 'gl', 'eu', 'en', 'ja'])
    expect(LOCALES.ca).toEqual({
      htmlLang: 'ca-ES',
      ogLocale: 'ca_ES',
      label: 'Català',
    })
    expect(LOCALES.gl).toEqual({
      htmlLang: 'gl-ES',
      ogLocale: 'gl_ES',
      label: 'Galego',
    })
    expect(LOCALES.eu).toEqual({
      htmlLang: 'eu-ES',
      ogLocale: 'eu_ES',
      label: 'Euskara',
    })
  })

  it.each([
    [['ca-ES', 'es-ES'], 'ca'],
    [['ca-ES-valencia', 'es'], 'ca'],
    [['gl-ES', 'es-ES'], 'gl'],
    [['eu'], 'eu'],
    [['es-ES', 'ca'], 'es'],
    [['fr-FR'], 'en'],
  ] as const)('picks for a browser in %j: %s', (preferences, locale) => {
    expect(pickLocale(preferences)).toBe(locale)
  })

  it('reads the language from the address', () => {
    expect(localeFromPath('/eu/portones')).toBe('eu')
    expect(localeFromPath('/portones')).toBeNull()
  })
})

/** Every text of a language, with the path to it. Lists count as one. */
function texts(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]]
  if (Array.isArray(value)) return [[path, value.join('\n')]]
  return Object.entries(value as object).flatMap(([key, child]) =>
    texts(child, `${path}.${key}`),
  )
}

describe.each(Object.entries({ ca, gl, eu, en, ja }))(
  'the words of the site in %s',
  (_lang, resource) => {
    const original = texts(es)
    const words = texts(resource)

    it('leaves nothing out', () => {
      expect(words.map(([path]) => path)).toEqual(
        original.map(([path]) => path),
      )
      expect(words.filter(([, text]) => !text.trim())).toEqual([])
    })

    it('tells the same biography, with no paragraph of its own', () => {
      expect(resource.bio.body).toHaveLength(es.bio.body.length)
    })

    it('keeps what gets filled in', () => {
      const slots = (list: [string, string][]) =>
        list.map(([path, text]) => [path, text.match(/\{\{\w+\}\}/g)])
      expect(slots(words)).toEqual(slots(original))
    })

    it('has no sentence left in Spanish', () => {
      const spanish = new Map(original)
      // Written the same in Catalan or Galician, and right that way.
      const same = [
        'Reproductor de Spotify: {{title}}',
        '«{{title}}», música de Antonio Procesos Heredia.',
        'Antonio Procesos Heredia — Sitio oficial',
        'Biografía — Antonio Procesos Heredia',
      ]
      const left = words.filter(
        ([path, text]) =>
          text.split(' ').length > 3 &&
          spanish.get(path) === text &&
          !same.includes(text),
      )
      expect(left).toEqual([])
    })
  },
)
