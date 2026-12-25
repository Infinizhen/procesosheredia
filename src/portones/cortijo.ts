/**
 * cortijo.exe — the game inside Portones 4095, after "Compases y contratiempos".
 * The god of time keeps you looping in one verse. His dead are clocks: stomp them
 * for seconds, and their bones stay where they fell. When the verse runs out the
 * tape rewinds and everything resets except the bones and the seconds they gave:
 * every verse is a bit longer and the ladder reaches a bit higher. Nobody dies here; that is the whole problem.
 *
 * Pure simulation: no canvas, no audio, no Math.random. `y` grows upwards and is
 * the height of the feet; units are game pixels and seconds.
 */

export const WIDTH = 192
export const STEP = 1 / 60
/** The song runs at 86.6 BPM. */
export const BEAT = 60 / 86.6
/** A bare verse, eight bars. Every dead clock makes it longer, for good. */
export const VERSE = 32 * BEAT

const RUN = 78
const GRAVITY = 620
const JUMP = 212
const BOUNCE = 238
const FALL = -330
const COYOTE = 0.09
const BUFFER = 0.12
const TRAIL_EVERY = 4
const REWIND = 1.4

export const GAIN = 3
export const OFFBEAT_GAIN = 6
export const TOLL = 2

export interface Floor {
  x: number
  y: number
  w: number
  /** The mother of all clocks: the top of the game. */
  goal?: boolean
}
export interface ClockSpot {
  /** Centre of its swing. */
  x: number
  y: number
  range: number
}

const floor = (x: number, y: number, w: number): Floor => ({ x, y, w })
const clock = (x: number, y: number, range = 0): ClockSpot => ({ x, y, range })

/**
 * The way up, in order. Every gap a jump can't cross has a clock in it. Bones are
 * for ever, so wherever a clock is caught mid-swing its bones must still work as a
 * step: cortijo.test.ts measures every gap at its worst.
 */
export const ROUTE: (Floor | ClockSpot)[] = [
  floor(0, 0, WIDTH),
  floor(112, 26, 48),
  floor(52, 52, 44),
  clock(30, 66),
  floor(58, 102, 44),
  floor(120, 128, 48),
  clock(162, 142, 8),
  floor(104, 178, 40),
  floor(44, 204, 40),
  clock(22, 218, 6),
  floor(50, 254, 36),
  clock(108, 268, 14),
  floor(128, 304, 44),
  floor(70, 330, 38),
  clock(44, 344, 10),
  clock(66, 374, 10),
  floor(92, 410, 36),
  floor(140, 436, 40),
  clock(160, 450, 10),
  floor(100, 486, 34),
  clock(72, 500, 12),
  floor(20, 536, 36),
  floor(76, 562, 34),
  clock(130, 576, 12),
  clock(118, 606, 12),
  floor(60, 642, 34),
  floor(108, 670, 30),
  clock(150, 684, 12),
  { x: 64, y: 720, w: 64, goal: true },
]

const isFloor = (s: Floor | ClockSpot): s is Floor => 'w' in s
export const FLOORS = ROUTE.filter(isFloor)
export const CLOCKS = ROUTE.filter((s): s is ClockSpot => !isFloor(s))
export const TOP = Math.max(...FLOORS.map((f) => f.y))

export const PLAYER = { w: 8, h: 14 }
export const CLOCK = { w: 12, h: 12 }
export const BONES = { w: 18, h: 8 }

export interface Bones {
  x: number
  y: number
  /** Seconds this clock paid; they stay in the verse. */
  gain: number
}

export interface Input {
  left: boolean
  right: boolean
  /** Held down; the simulation finds the press by itself. */
  jump: boolean
}

export type GameEvent =
  | 'jump'
  | 'stomp'
  | 'offbeat'
  | 'toll'
  | 'rewind'
  | 'verse'
  | 'top'
  | 'won'

export interface Game {
  mode: 'play' | 'rewind' | 'won'
  x: number
  y: number
  vx: number
  vy: number
  facing: 1 | -1
  grounded: boolean
  /** Standing on the mother clock: time holds its breath, jump changes job. */
  onTop: boolean
  /** Seconds left in this verse. */
  left: number
  /** Seconds since this verse began (drives the beat and the clocks). */
  t: number
  verse: number
  /** Everything played so far, rewinds not included. */
  total: number
  /** One per clock: where its bones lie, or null while it still ticks. */
  bones: (Bones | null)[]
  /** Seconds of grace after a clock robs you. */
  dizzy: number
  coyote: number
  buffer: number
  held: boolean
  trail: { x: number; y: number }[]
  ticks: number
  /** What happened in the last step, for sounds and flashes. */
  events: GameEvent[]
}

export function createGame(): Game {
  return {
    mode: 'play',
    x: 24,
    y: 0,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: true,
    onTop: false,
    left: VERSE,
    t: 0,
    verse: 1,
    total: 0,
    bones: CLOCKS.map(() => null),
    dizzy: 0,
    coyote: 0,
    buffer: 0,
    held: false,
    trail: [],
    ticks: 0,
    events: [],
  }
}

/** Clocks light up on the off-beat, "a contratiempo": then they pay double. */
export function isOffbeat(t: number): boolean {
  const phase = (t % BEAT) / BEAT
  return phase > 0.28 && phase < 0.72
}

/** Centre of clock `i` at time `t`. Each one swings on its own schedule. */
export function clockX(i: number, t: number): number {
  const c = CLOCKS[i]
  return c.x + c.range * Math.sin(((t / BEAT) * Math.PI) / 2 + i * 1.7)
}

export const bonesCount = (g: Game) => g.bones.filter(Boolean).length

/** What a full verse lasts by now. */
export const verseLength = (g: Game) =>
  g.bones.reduce((sum, b) => sum + (b?.gain ?? 0), VERSE)

function restartVerse(g: Game) {
  Object.assign(g, {
    mode: 'play',
    x: 24,
    y: 0,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: true,
    left: verseLength(g),
    t: 0,
    verse: g.verse + 1,
    dizzy: 0,
    coyote: 0,
    buffer: 0,
    trail: [],
  })
  g.events.push('verse')
}

function rewind(g: Game) {
  const frames = Math.max(1, Math.round(REWIND / STEP))
  const speed = Math.max(1, Math.ceil(g.ticks / frames))
  for (let i = 0; i < speed && g.trail.length; i++) {
    const p = g.trail.pop()!
    g.x = p.x
    g.y = p.y
  }
  if (!g.trail.length) restartVerse(g)
}

/** The highest surface crossed while falling from `from` to `to`, if any. */
function landing(g: Game, from: number, to: number) {
  let best: { y: number; goal: boolean } | null = null
  const reach = PLAYER.w / 2
  const consider = (x: number, w: number, y: number, goal: boolean) => {
    if (g.x + reach <= x || g.x - reach >= x + w) return
    if (from < y || to > y) return
    if (!best || y > best.y) best = { y, goal }
  }
  for (const f of FLOORS) consider(f.x, f.w, f.y, f.goal === true)
  for (const b of g.bones) {
    if (b) consider(b.x - BONES.w / 2, BONES.w, b.y + BONES.h, false)
  }
  return best as { y: number; goal: boolean } | null
}

function meetClocks(g: Game, before: number) {
  for (let i = 0; i < CLOCKS.length; i++) {
    if (g.bones[i]) continue
    const x = clockX(i, g.t)
    const { y } = CLOCKS[i]
    if (Math.abs(g.x - x) > (PLAYER.w + CLOCK.w) / 2) continue
    if (g.y > y + CLOCK.h || g.y + PLAYER.h < y) continue
    if (g.vy < 0 && before >= y + CLOCK.h / 2) {
      const off = isOffbeat(g.t)
      const gain = off ? OFFBEAT_GAIN : GAIN
      g.bones[i] = { x, y, gain }
      g.left += gain
      g.vy = BOUNCE
      g.grounded = false
      g.coyote = 0
      g.events.push(off ? 'offbeat' : 'stomp')
    } else if (g.dizzy <= 0) {
      // Bumping into one doesn't kill you, of course. It charges you.
      g.left -= TOLL
      g.dizzy = 1
      g.vx = g.x < x ? -RUN : RUN
      g.events.push('toll')
    }
  }
}

/** Advance the game by one fixed step (STEP seconds). Mutates `g`. */
export function step(g: Game, input: Input): void {
  g.events = []
  if (g.mode === 'won') return
  if (g.mode === 'rewind') return rewind(g)

  g.t += STEP
  if (!g.onTop) {
    g.left -= STEP
    g.total += STEP
  }
  g.dizzy -= STEP

  const pressed = input.jump && !g.held
  g.held = input.jump
  if (g.onTop && g.grounded && pressed) {
    g.mode = 'won'
    g.events.push('won')
    return
  }
  g.buffer = pressed ? BUFFER : g.buffer - STEP
  g.coyote = g.grounded ? COYOTE : g.coyote - STEP

  const dir = Number(input.right) - Number(input.left)
  if (dir) g.facing = dir > 0 ? 1 : -1
  const grip = g.grounded ? 0.35 : 0.16
  g.vx += (dir * RUN - g.vx) * grip

  if (g.buffer > 0 && g.coyote > 0) {
    g.vy = JUMP
    g.grounded = false
    g.buffer = 0
    g.coyote = 0
    g.events.push('jump')
  }

  const before = g.y
  g.vy = Math.max(FALL, g.vy - GRAVITY * STEP)
  g.x = Math.min(
    WIDTH - PLAYER.w / 2,
    Math.max(PLAYER.w / 2, g.x + g.vx * STEP),
  )
  g.y += g.vy * STEP
  g.grounded = false
  const wasOnTop = g.onTop
  g.onTop = false
  if (g.vy <= 0) {
    const land = landing(g, before, g.y)
    if (land) {
      g.y = land.y
      g.vy = 0
      g.grounded = true
      g.onTop = land.goal
      if (land.goal && !wasOnTop) g.events.push('top')
    }
  }
  meetClocks(g, before)

  g.ticks++
  if (g.ticks % TRAIL_EVERY === 0) g.trail.push({ x: g.x, y: g.y })

  if (g.left <= 0) {
    g.left = 0
    g.mode = 'rewind'
    // From here `ticks` is the length of the tape, so any verse rewinds alike.
    g.ticks = g.trail.length
    g.events.push('rewind')
  }
}
