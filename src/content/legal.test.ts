import { describe, it, expect } from 'vitest'
import { LEGAL, type LegalDoc } from './legal'

/** Every paragraph and list of a document, by section: what must match. */
const shape = ({ sections }: LegalDoc) =>
  sections.map(({ body }) =>
    body.map((part) => (typeof part === 'string' ? 'p' : part.list.length)),
  )

describe.each(Object.entries(LEGAL))('the privacy page in %s', (_lang, doc) => {
  const [, data] = doc.sections

  it('says the same as the Spanish one, which is the binding one', () => {
    expect(shape(doc)).toEqual(shape(LEGAL.es))
  })

  it('tells about the visit counter, and never denies it', () => {
    // Cloudflare injects it: nothing in this repository shows it is there.
    expect(JSON.stringify(data)).toContain('Cloudflare Web Analytics')
    const claims = [doc.intro, data.body.at(-1)].join(' ')
    expect(claims).not.toMatch(/anal[iíy]t/i)
    expect(claims).not.toContain('解析')
  })

  it('carries the date of that change', () => {
    expect(doc.updated).toMatch(/27/)
    expect(doc.updated).toMatch(/2026/)
  })
})
