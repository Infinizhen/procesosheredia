import { describe, it, expect } from 'vitest'
import { VERSE } from './cortijo'
import { CHORUS_NOTES, VERSE_NOTES } from './song'
import { hitsBetween, readExcerpt } from './sounds'

describe('the chip version of the song', () => {
  it.each([
    ['verse', VERSE_NOTES],
    ['chorus', CHORUS_NOTES],
  ])('the %s fits exactly in a verse of the game', (_, excerpt) => {
    const hits = readExcerpt(excerpt)
    expect(hits.length).toBeGreaterThan(300)
    expect(hits[0].at).toBeLessThan(0.5)
    expect(hits[hits.length - 1].at).toBeLessThan(VERSE)
  })

  it('loops without dropping or repeating a note, whatever the frame length', () => {
    const hits = readExcerpt(VERSE_NOTES)
    let played = 0
    for (let t = 0; t < VERSE * 2 - 1e-9; t += VERSE / 1000) {
      played += hitsBetween(
        hits,
        t,
        Math.min(t + VERSE / 1000, VERSE * 2),
      ).length
    }
    expect(played).toBe(hits.length * 2)
  })
})
