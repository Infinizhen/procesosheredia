import { describe, it, expect } from 'vitest'
import {
  BEAT,
  BONES,
  CLOCK,
  CLOCKS,
  type Game,
  type Input,
  PLAYER,
  ROUTE,
  STEP,
  TOP,
  VERSE,
  bonesCount,
  clockX,
  createGame,
  isOffbeat,
  step,
  verseLength,
} from './cortijo'

const IDLE: Input = { left: false, right: false, jump: false }

function run(g: Game, seconds: number, input: Input = IDLE) {
  for (let i = 0; i < seconds / STEP; i++) step(g, input)
}

/** Put the player right above clock `i`, falling onto it at time `t`. */
function dropOnClock(g: Game, i: number, t: number) {
  g.t = t
  g.x = clockX(i, t)
  g.y = CLOCKS[i].y + CLOCK.h + 1
  g.vy = -100
  g.grounded = false
}

describe('clocks and bones', () => {
  it('a stomped clock gives seconds, a bounce and its bones', () => {
    const g = createGame()
    dropOnClock(g, 0, 0)
    const before = g.left
    step(g, IDLE)
    expect(g.events).toContain('stomp')
    expect(g.left).toBeCloseTo(before + 3 - STEP)
    expect(g.vy).toBeGreaterThan(0)
    expect(bonesCount(g)).toBe(1)
  })

  it('off the beat it pays double', () => {
    expect(isOffbeat(0)).toBe(false)
    expect(isOffbeat(BEAT / 2)).toBe(true)
    const g = createGame()
    dropOnClock(g, 0, BEAT / 2)
    const before = g.left
    step(g, IDLE)
    expect(g.events).toContain('offbeat')
    expect(g.left).toBeCloseTo(before + 6 - STEP)
  })

  it('bumping into one charges two seconds, once', () => {
    const g = createGame()
    g.x = clockX(0, 0)
    g.y = CLOCKS[0].y
    g.vy = 50
    const before = g.left
    step(g, IDLE)
    expect(g.events).toContain('toll')
    expect(g.left).toBeCloseTo(before - 2 - STEP)
    step(g, IDLE)
    expect(g.events).not.toContain('toll')
  })

  it('bones hold your weight', () => {
    const g = createGame()
    g.bones[0] = { x: 30, y: 66, gain: 3 }
    Object.assign(g, { x: 30, y: 90, vy: 0, grounded: false })
    run(g, 0.6)
    expect(g.grounded).toBe(true)
    expect(g.y).toBe(66 + BONES.h)
  })
})

describe('the verse', () => {
  it('runs out, rewinds to the start and keeps the bones and their seconds', () => {
    const g = createGame()
    g.bones[0] = { x: 30, y: 66, gain: 3 }
    run(g, 5, { ...IDLE, right: true })
    run(g, VERSE - 4.9)
    expect(g.mode).toBe('rewind')
    run(g, 2)
    expect(g).toMatchObject({ mode: 'play', verse: 2, x: 24, y: 0 })
    expect(verseLength(g)).toBe(VERSE + 3)
    expect(g.left).toBeGreaterThan(VERSE + 1)
    expect(bonesCount(g)).toBe(1)
  })

  it('falling only costs time: there is no way to die', () => {
    const g = createGame()
    Object.assign(g, { y: 700, x: 4, grounded: false })
    run(g, 4)
    expect(g.mode).toBe('play')
    expect(g.y).toBeGreaterThanOrEqual(0)
    expect(g.grounded).toBe(true)
  })
})

describe('the top', () => {
  it('holds the time, and there the jump button does something else', () => {
    const g = createGame()
    Object.assign(g, { x: 96, y: TOP + 6, grounded: false })
    run(g, 0.5)
    expect(g.onTop).toBe(true)
    const left = g.left
    run(g, 3)
    expect(g.left).toBe(left)
    step(g, { ...IDLE, jump: true })
    expect(g.mode).toBe('won')
    expect(g.events).toContain('won')
  })
})

/**
 * A decent but unhurried player: always heads for the next step of the route,
 * walks to the take-off spot, waits for the clock to swing by, and jumps.
 */
function makeBot() {
  let at = 0 // the step of the route it last stood (or bounced) on
  return (g: Game): Input => {
    let c = -1
    const spots = ROUTE.map((s) => {
      if ('w' in s) return { x: s.x, w: s.w, y: s.y }
      const bones = g.bones[++c]
      return bones
        ? { x: bones.x - BONES.w / 2, w: BONES.w, y: bones.y + BONES.h }
        : { x: clockX(c, g.t), w: 0, y: s.y + CLOCK.h }
    })
    const under = spots.findIndex(
      (s) => Math.abs(s.y - g.y) < 1 && g.x > s.x - 5 && g.x < s.x + s.w + 5,
    )
    if (g.grounded && under >= 0) at = under
    if (g.events.includes('stomp') || g.events.includes('offbeat')) {
      at = Math.min(at + 1, spots.length - 1)
    }
    if (g.onTop) return { ...IDLE, jump: !g.held }

    const here = spots[at]
    const next = spots[Math.min(at + 1, spots.length - 1)]
    const inset = Math.min(6, next.w / 9)
    const aim = next.w
      ? Math.min(Math.max(g.x, next.x + inset), next.x + next.w - inset)
      : next.x
    if (!g.grounded) {
      return { left: g.x > aim + 2, right: g.x < aim - 2, jump: false }
    }
    const from = Math.min(
      Math.max(aim, here.x + PLAYER.w / 2),
      here.x + here.w - PLAYER.w / 2,
    )
    return {
      left: g.x > from + 2,
      right: g.x < from - 2,
      jump: Math.abs(g.x - from) < 3 && Math.abs(aim - g.x) < 38 && !g.held,
    }
  }
}

function play(g: Game, limit: number) {
  const bot = makeBot()
  let time = 0
  let best = 0
  while (g.mode !== 'won' && time < limit) {
    step(g, bot(g))
    best = Math.max(best, g.y)
    time += STEP
  }
  return {
    won: g.mode === 'won',
    verses: g.verse,
    best: Math.round(best),
    seconds: Math.round(g.total),
  }
}

describe('fair play', () => {
  const everyBone = (side: number) =>
    CLOCKS.map((c) => ({ x: c.x + side * c.range, y: c.y, gain: 3 }))

  /** How far a standing jump carries you when landing `rise` higher. */
  function reach(rise: number) {
    const g = createGame()
    g.x = 10
    let far = 0
    for (let i = 0; i < 60; i++) {
      const before = g.y
      step(g, { left: false, right: true, jump: true })
      if (before >= rise && g.y < rise) break
      far = g.x - 10
    }
    return far + PLAYER.w // half a body may hang over each edge
  }

  it('has no gap longer than a jump, however the clocks were swinging', () => {
    const steps = ROUTE.map((s) =>
      'w' in s
        ? { from: s.x, to: s.x + s.w, y: s.y, swing: 0 }
        : {
            from: s.x - BONES.w / 2,
            to: s.x + BONES.w / 2,
            y: s.y + BONES.h,
            swing: s.range,
          },
    )
    const tight = steps.slice(1).flatMap((b, i) => {
      const a = steps[i]
      const swing = a.swing + b.swing
      const gap = Math.max(b.from - a.to, a.from - b.to) + swing
      const spare = reach(b.y - a.y) - gap
      return spare < 6 ? [`step ${i + 1}: ${spare.toFixed(1)} px to spare`] : []
    })
    expect(tight).toEqual([])
  })

  it('can be finished, and the bones make it a matter of insisting', () => {
    const result = play(createGame(), 15 * 60)
    expect(result).toMatchObject({ won: true })
    expect(result.verses).toBeLessThanOrEqual(8)
  })

  it('with every bone in place the climb fits in one verse, without extra time', () => {
    const g = createGame()
    g.bones = everyBone(0)
    const result = play(g, 5 * 60)
    expect(result).toMatchObject({ won: true, verses: 1 })
  })

  it.each([-1, 1])(
    'the bones never leave a dead end, wherever the clock was swinging (%i)',
    (side) => {
      const g = createGame()
      g.bones = everyBone(side)
      expect(play(g, 60)).toMatchObject({ won: true })
    },
  )
})
