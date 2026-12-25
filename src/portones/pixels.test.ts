import { describe, it, expect } from 'vitest'
import { ICONS, MEMORIES, PALETTE } from './pixels'

const drawings: [string, string[], number, number][] = [
  ...Object.entries(ICONS).map(
    ([name, rows]) =>
      [name, rows, 16, 16] as [string, string[], number, number],
  ),
  ...Object.entries(MEMORIES).map(
    ([name, rows]) => [name, rows, 12, 8] as [string, string[], number, number],
  ),
]

describe('pixel drawings', () => {
  it.each(drawings)(
    '%s has the right size and only known colours',
    (_, rows, w, h) => {
      expect(rows).toHaveLength(h)
      for (const row of rows) {
        expect(row).toHaveLength(w)
        for (const c of row) expect(c === '.' || c in PALETTE).toBe(true)
      }
    },
  )
})
