import {
  BONES,
  CLOCK,
  CLOCKS,
  FLOORS,
  type Game,
  PLAYER,
  TOP,
  WIDTH,
  clockX,
  isOffbeat,
} from './cortijo'
import { PALETTE } from './pixels'

/** How cortijo.exe looks: everything painted pixel by pixel, no image files. */

export const VIEW = { w: WIDTH, h: 150 }

const HAT = [
  '..kkkkkk..',
  '.kkkkkkkk.',
  '..kNNNNk..',
  '..kNkNkk..',
  '..kNNNNk..',
]
const BODY = [
  '...kNNk...',
  '..kRwwRk..',
  '.kRRwwRRk.',
  '.kNRRRRNk.',
  '.kkRRRRkk.',
]
const SPRITES = {
  idle: [
    ...HAT,
    ...BODY,
    '..kbbbbk..',
    '..kbkkbk..',
    '..kbkkbk..',
    '..kk..kk..',
  ],
  run1: [
    ...HAT,
    ...BODY,
    '..kbbbbk..',
    '.kbbkkbbk.',
    '.kbk..kbk.',
    '.kk....kk.',
  ],
  run2: [
    ...HAT,
    ...BODY,
    '..kbbbbk..',
    '...kbbk...',
    '..kkbkbk..',
    '...kkkkk..',
  ],
  jump: [
    ...HAT,
    '.k.kNNk.k.',
    'kNkRwwRkNk',
    '.kRRwwRRk.',
    '..kRRRRk..',
    '..kRRRRk..',
    '.kbbbbbbk.',
    'kbbkkkbbk.',
    'kkk...kkk.',
    '..........',
  ],
  clock: [
    '..k......k..',
    '.kRk.kk.kRk.',
    '..kkRRRRkk..',
    '.kRRwwwwRRk.',
    '.kRwwkwwwRk.',
    'kRwwwkwwwwRk',
    'kRwwwkkkwwRk',
    'kRwwwwwwwwRk',
    '.kRwwwwwwRk.',
    '.kRRwwwwRRk.',
    '..kkRRRRkk..',
    '..kk....kk..',
  ],
  bones: [
    '..................',
    '.kk...kkkkk....kk.',
    'kwwk.kwwwwwk..kwwk',
    'kwwwkkwkwkwkkkwwwk',
    '.kwwwwwwwwwwwwwwk.',
    'kwwwkkwwkwwkkkwwwk',
    'kwwk..kkkkk...kwwk',
    '.kk............kk.',
  ],
  olive: [
    '......gGGg......',
    '...gGGGGGGGg....',
    '..gGGGgGGGGGGg..',
    '.gGGgGGGGgGGGGg.',
    '.ggGGGgGGGGgGGg.',
    'gGgGgGGGgGGGgGgg',
    '.gggGgGgGgGgGgg.',
    '...gggngggngg...',
    '......nNnn......',
    '.......Nn.......',
    '.......Nn.......',
    '......nNnn......',
  ],
  chair: [
    'k......',
    'k......',
    'k......',
    'kkkkkk.',
    'k....k.',
    'k....k.',
    'k....k.',
  ],
} satisfies Record<string, string[]>

type Ctx = CanvasRenderingContext2D

function sprite(
  ctx: Ctx,
  rows: string[],
  x: number,
  y: number,
  { flip = false, swap = {} as Record<string, string> } = {},
) {
  const left = Math.round(x)
  const top = Math.round(y)
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const c = row[flip ? row.length - 1 - i : i]
      if (c === '.') continue
      ctx.fillStyle = PALETTE[swap[c] ?? c]
      ctx.fillRect(left + i, top + j, 1, 1)
    }
  })
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const dither = (x: number, y: number) =>
  (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16

/** Small seeded noise, so the sky is the same every night. */
function noise(seed: number) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), s | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const SKY = ['#5b77f2', '#2a3fc4', '#16248c', '#0d1457', '#070a2e', '#05061c']
const SOIL = 26
/** Height in px of the painted backdrop, ground included. */
const TALL = TOP + 130 + SOIL

/**
 * The whole climb painted once: the inn in the fog, the olive trees, the night,
 * and the supernovas up where the god of time lives. `h` counts from the ground.
 */
function paintBackdrop(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = TALL
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  const ground = TALL - SOIL
  const rnd = noise(4095)
  const dot = (x: number, h: number, c: string, w = 1, t = 1) => {
    ctx.fillStyle = c
    ctx.fillRect(Math.round(x), Math.round(ground - h), w, t)
  }

  for (let h = 0; h < ground; h++) {
    const v = Math.min(1, h / 520) ** 0.8 * (SKY.length - 1)
    const i = Math.floor(v)
    for (let x = 0; x < WIDTH; x++) {
      const k = i + (v - i > dither(x, h) ? 1 : 0)
      dot(x, h, SKY[Math.min(SKY.length - 1, k)])
    }
  }
  for (let i = 0; i < 520; i++) {
    const h = 170 + rnd() * (ground - 170)
    dot(rnd() * WIDTH, h, rnd() < h / 900 ? '#f6f1e4' : '#5b77f2')
  }
  // Supernovas
  const burst: [number, number, number, string, string][] = [
    [150, 372, 12, '#cf3b28', '#f3cd63'],
    [34, 452, 17, '#5b77f2', '#f6f1e4'],
    [152, 540, 21, '#d39a22', '#f6f1e4'],
    [30, 612, 15, '#cf3b28', '#f3cd63'],
    [172, 742, 24, '#5b77f2', '#f3cd63'],
  ]
  for (const [cx, ch, r, outer, core] of burst) {
    for (let j = -r; j <= r; j++) {
      for (let i = -r; i <= r; i++) {
        const d = Math.hypot(i, j) / r
        if (d > 1) continue
        const ring = d > 0.7 && d < 0.95
        const ray =
          (i === 0 || j === 0 || Math.abs(i) === Math.abs(j)) && d < 0.62
        if (d < 0.2 || ray) dot(cx + i, ch + j, core)
        else if (dither(cx + i, ch + j) > (ring ? 0.45 : 0.55 + d * 0.5)) {
          dot(cx + i, ch + j, outer)
        }
      }
    }
  }
  // Hills, the inn of Josete the humanoid, fog
  for (let x = 0; x < WIDTH; x++) {
    const far = 44 + 12 * Math.sin(x / 31) + 5 * Math.sin(x / 11 + 1)
    const near = 22 + 8 * Math.sin(x / 40 + 2.4)
    dot(x, far, '#0b1040', 1, far)
    dot(x, near, '#131b3a', 1, near)
  }
  dot(6, 30, '#d9d2bd', 42, 30)
  dot(4, 36, '#8f1d14', 46, 6)
  dot(3, 31, '#1c1412', 48, 1)
  dot(12, 22, '#1c1412', 10, 22)
  dot(13, 21, '#f3cd63', 8, 21)
  dot(30, 23, '#1c1412', 10, 10)
  dot(31, 22, '#f3cd63', 8, 8)
  for (const [x, h] of [
    [92, 12],
    [168, 12],
    [66, 12],
  ]) {
    sprite(ctx, SPRITES.olive, x, ground - h)
  }
  for (let h = 0; h < 96; h++) {
    const thick = 0.42 * Math.sin((h / 96) * Math.PI)
    for (let x = 0; x < WIDTH; x++) {
      const drift = 0.12 * Math.sin(x / 17 + h / 9)
      if (dither(x, h) < thick + drift) dot(x, h, '#8d92b8')
    }
  }
  // Ground
  for (let j = 0; j < SOIL; j++) {
    for (let x = 0; x < WIDTH; x++) {
      const c =
        j < 2 ? '#4f5d29' : j / 22 > dither(x, j) ? '#2b2a1c' : '#3f3a22'
      dot(x, -j, c)
    }
  }
  sprite(ctx, SPRITES.chair, 54, ground - 7)
  return canvas
}

function paintFloor(ctx: Ctx, x: number, y: number, w: number, h: number) {
  const row = (dx: number, dy: number, dw: number, dh: number, c: string) => {
    ctx.fillStyle = PALETTE[c]
    ctx.fillRect(x + dx, y + dy, dw, dh)
  }
  if (h < 250) {
    // Roof tiles
    row(-1, 0, w + 2, 6, 'k')
    for (let i = 0; i < w; i++) row(i, 1, 1, 3, i % 4 === 3 ? 'r' : 'R')
    row(0, 4, w, 1, 'r')
  } else if (h < 420) {
    // Whitewashed ledges with their painted skirting
    row(-1, 0, w + 2, 7, 'k')
    row(0, 1, w, 3, 'w')
    row(0, 4, w, 2, 'b')
  } else {
    // Comets, up where there is nothing else to step on
    row(0, 0, w, 1, 'w')
    row(0, 1, w, 2, 'Y')
    row(2, 3, w - 4, 1, 'y')
    row(5, 4, w - 10, 1, 'r')
  }
}

/** The mother of all clocks, plugged in with the adapter. */
function paintMother(ctx: Ctx, y: number, t: number, stopped: boolean) {
  const goal = FLOORS[FLOORS.length - 1]
  const x = goal.x
  const cx = x + goal.w / 2
  const cy = y + 33
  const row = (dx: number, dy: number, w: number, h: number, c: string) => {
    ctx.fillStyle = PALETTE[c]
    ctx.fillRect(dx, dy, w, h)
  }
  row(x, y, goal.w, 64, 'k')
  row(x + 1, y + 1, goal.w - 2, 4, 'Y')
  row(x + 1, y + 5, goal.w - 2, 58, 'n')
  row(x + 3, y + 7, goal.w - 6, 54, 'N')
  for (let j = -23; j <= 23; j++) {
    const half = Math.round(Math.sqrt(23 * 23 - j * j))
    row(cx - half, cy + j, half * 2, 1, 'k')
    const inner = 21 * 21 - j * j
    if (inner > 0) {
      const w = Math.round(Math.sqrt(inner))
      row(cx - w, cy + j, w * 2, 1, 'w')
    }
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    row(
      Math.round(cx + Math.sin(a) * 17) - 1,
      Math.round(cy - Math.cos(a) * 17) - 1,
      2,
      2,
      'k',
    )
  }
  const hand = (a: number, len: number, c: string) => {
    for (let k = 0; k < len; k++) {
      row(
        Math.round(cx + Math.sin(a) * k) - 1,
        Math.round(cy - Math.cos(a) * k) - 1,
        2,
        2,
        c,
      )
    }
  }
  hand(t * 1.1, 14, 'r')
  hand(t * 0.12, 9, 'k')
  // The cable and the adapter
  row(x + goal.w, y + 52, 22, 2, 'k')
  row(x + goal.w + 20, y + 47, 12, 12, 'k')
  row(x + goal.w + 21, y + 48, 10, 10, stopped ? 'x' : 'R')
  row(x + goal.w + 24, y + 51, 4, 4, stopped ? 'k' : 'Y')
}

export interface Scene {
  draw: (ctx: Ctx, g: Game, wonFor: number) => void
}

export function createScene(): Scene {
  const backdrop = paintBackdrop()
  let camera = 0 // height of the view's bottom edge

  return {
    draw(ctx, g, wonFor) {
      const wanted = Math.max(-SOIL, Math.min(g.y - 58, TOP + 130 - VIEW.h))
      // Glide after the player; a rewind drags the tape with it.
      camera += (wanted - camera) * (g.mode === 'rewind' ? 0.5 : 0.14)
      const base = Math.round(camera)
      const toY = (h: number) => VIEW.h + base - h

      ctx.drawImage(
        backdrop,
        0,
        TALL - SOIL - base - VIEW.h,
        VIEW.w,
        VIEW.h,
        0,
        0,
        VIEW.w,
        VIEW.h,
      )

      const seen = (h: number) => toY(h) > -20 && toY(h) < VIEW.h + 20
      const goal = FLOORS[FLOORS.length - 1]
      if (toY(goal.y) < VIEW.h) {
        paintMother(ctx, toY(goal.y), g.t, g.mode === 'won')
      }
      for (const f of FLOORS) {
        if (f.y > 0 && !f.goal && seen(f.y))
          paintFloor(ctx, f.x, toY(f.y), f.w, f.y)
      }
      const lit = isOffbeat(g.t)
      CLOCKS.forEach((c, i) => {
        if (!seen(c.y)) return
        const bones = g.bones[i]
        if (bones) {
          sprite(
            ctx,
            SPRITES.bones,
            bones.x - BONES.w / 2,
            toY(bones.y + BONES.h),
          )
        } else {
          sprite(
            ctx,
            SPRITES.clock,
            clockX(i, g.t) - CLOCK.w / 2,
            toY(c.y + CLOCK.h) + (lit ? -1 : 0),
            {
              swap: lit ? { w: 'Y', R: 'y' } : undefined,
            },
          )
        }
      })

      // What the third button does up here.
      if (g.mode === 'won') {
        const drop = Math.min(5, Math.floor(wonFor * 8))
        const x = Math.round(g.x) - 4
        const y = toY(goal.y)
        ctx.fillStyle = PALETTE.n
        if (drop > 0) ctx.fillRect(x, y - 2, 9, 2)
        if (drop > 1) ctx.fillRect(x + 1, y - 4, 7, 2)
        if (drop > 2) ctx.fillRect(x + 3, y - 6, 4, 2)
        if (drop > 3) ctx.fillRect(x + 4, y - 7, 1, 1)
      }

      const walking = Math.abs(g.vx) > 12 && g.grounded
      const pose =
        g.mode === 'won'
          ? SPRITES.idle
          : !g.grounded
            ? SPRITES.jump
            : walking
              ? Math.floor(g.t * 9) % 2
                ? SPRITES.run1
                : SPRITES.run2
              : SPRITES.idle
      // Dizzy after a toll: blink, slowly enough to be harmless.
      if (!(g.dizzy > 0 && Math.floor(g.dizzy * 5) % 2)) {
        const hop = g.mode === 'won' ? 7 : 0
        sprite(ctx, pose, g.x - 5, toY(g.y + PLAYER.h) - hop, {
          flip: g.facing < 0,
        })
      }

      if (g.mode === 'rewind') {
        ctx.fillStyle = 'rgb(246 241 228 / 0.22)'
        for (let y = (g.trail.length * 7) % 12; y < VIEW.h; y += 12) {
          ctx.fillRect(0, y, VIEW.w, 2)
        }
      }
    },
  }
}
