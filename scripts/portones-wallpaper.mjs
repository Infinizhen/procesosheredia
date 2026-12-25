// Draws the Portones 4095 wallpaper (a cortijo at night) and writes it as a
// small palette PNG. Run after editing: node scripts/portones-wallpaper.mjs
import { writeFileSync } from 'node:fs'
import { deflateSync, crc32 } from 'node:zlib'

const W = 384
const H = 216
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16))
const NAMES = {
  sky0: '#070a2e',
  sky1: '#0d1457',
  sky2: '#16248c',
  sky3: '#2a3fc4',
  sky4: '#5b77f2',
  star: '#f6f1e4',
  moon: '#f3cd63',
  hill1: '#0b1040',
  hill2: '#131b3a',
  ground: '#2b2a1c',
  earth: '#3f3a22',
  leafD: '#28331a',
  leaf: '#4f5d29',
  leafL: '#76863d',
  trunk: '#3d2616',
  wall: '#d9d2bd',
  wallS: '#9d9a9b',
  wallD: '#6c6c80',
  roof: '#8f1d14',
  roofL: '#cf3b28',
  light: '#f3cd63',
  lightD: '#d39a22',
  dark: '#14100f',
}
const keys = Object.keys(NAMES)
const px = new Uint8Array(W * H)
const set = (x, y, c) => {
  x |= 0
  y |= 0
  if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = keys.indexOf(c)
}
const rect = (x, y, w, h, c) => {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c)
}
let seed = 4095
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), seed | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const dither = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16

// Sky: cobalt, dithered down to the horizon
const SKY = ['sky0', 'sky1', 'sky2', 'sky3', 'sky4']
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const v = Math.pow(Math.min(1, y / 158), 1.5) * (SKY.length - 1)
    const i = Math.floor(v)
    set(x, y, SKY[Math.min(SKY.length - 1, i + (v - i > dither(x, y) ? 1 : 0))])
  }
for (let i = 0; i < 170; i++) {
  const x = rnd() * W
  const y = Math.pow(rnd(), 1.4) * 120
  set(x, y, 'star')
  if (rnd() < 0.09) {
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      set(x + a, y + b, 'sky4')
  }
}
// Moon
for (let y = -13; y <= 13; y++)
  for (let x = -13; x <= 13; x++)
    if (x * x + y * y <= 170) {
      const bite = (x + 6) ** 2 + (y + 3) ** 2 <= 130
      if (!bite)
        set(
          316 + x,
          36 + y,
          x * x + y * y > 140 && dither(x + 16, y + 16) > 0.5
            ? 'lightD'
            : 'moon',
        )
    }
// Far hills
const ridge = (x, base, a, b, p) =>
  base - a * Math.sin(x / b + p) - (a / 2.4) * Math.sin(x / (b / 2.7) + p * 2)
for (let x = 0; x < W; x++) {
  for (let y = ridge(x, 150, 9, 46, 0.6) | 0; y < H; y++) set(x, y, 'hill1')
  for (let y = ridge(x, 160, 7, 62, 2.4) | 0; y < H; y++) set(x, y, 'hill2')
}
// Near ground, with ploughed dots
const floor = (x) => ridge(x, 178, 5, 90, 4.2)
for (let x = 0; x < W; x++)
  for (let y = floor(x) | 0; y < H; y++) {
    const depth = (y - floor(x)) / 40
    set(x, y, depth > dither(x, y) * 1.1 ? 'ground' : 'earth')
  }
// Olive trees
const olive = (x, y, r) => {
  rect(x - 1, y - r * 0.6, 3, r * 0.6 + 1, 'trunk')
  set(x + 2, y - r * 0.5, 'trunk')
  for (let j = -r; j <= r * 0.7; j++)
    for (let i = -r * 1.35; i <= r * 1.35; i++) {
      const d = (i / (r * 1.35)) ** 2 + (j / r) ** 2
      if (d > 0.72 + rnd() * 0.28) continue
      const lit = (i - j) / (r * 2) + (rnd() - 0.5) * 0.8
      set(
        x + i,
        y - r * 1.25 + j,
        lit > 0.42 ? 'leafL' : lit > -0.05 ? 'leaf' : 'leafD',
      )
    }
}
for (const [x, r] of [
  [18, 7],
  [52, 6],
  [88, 7],
  [352, 7],
  [376, 6],
])
  olive(x, floor(x) + 2, r)
// The cortijo
const cx = 206
const cy = (floor(cx) | 0) + 6
const house = (x, w, h, roofH) => {
  const top = cy - h
  rect(x, top, w, h, 'wall')
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++)
      if ((w - i) / w < 0.55 * dither(i, j) + 0.06) set(x + i, top + j, 'wallS')
  rect(x, cy - 5, w, 5, 'roof') // the painted plinth
  for (let j = 0; j < roofH; j++) {
    const inset = roofH - j - 1
    for (let i = -3 + inset; i < w + 3 - inset; i++)
      set(x + i, top - roofH + j, (i + (j >> 1)) % 3 ? 'roofL' : 'roof')
  }
  rect(x - 3, top, w + 6, 1, 'dark')
}
house(cx + 34, 66, 26, 7)
house(cx - 72, 40, 22, 6)
house(cx - 34, 70, 40, 9)
const lamp = (x, y, w, h) => {
  rect(x - 1, y - 1, w + 2, h + 2, 'dark')
  rect(x, y, w, h, 'light')
  rect(x + (w >> 1), y, 1, h, 'lightD')
}
lamp(cx - 22, cy - 31, 7, 9)
lamp(cx + 16, cy - 31, 7, 9)
lamp(cx + 54, cy - 19, 6, 7)
lamp(cx + 78, cy - 19, 6, 7)
rect(cx - 58, cy - 17, 6, 7, 'dark')
// The "portón" — ajar, light spilling out
rect(cx - 8, cy - 22, 18, 22, 'dark')
rect(cx - 6, cy - 20, 14, 20, 'trunk')
rect(cx + 1, cy - 20, 3, 20, 'light')
for (let j = 0; j < 14; j++)
  for (let i = -j * 0.35; i < 4 + j * 0.9; i++)
    if (dither(cx + i, j) > j / 15) set(cx + 1 + i, cy + j, 'lightD')
// Chair out in the cool, waiting
rect(cx + 22, cy - 8, 1, 9, 'dark')
rect(cx + 22, cy - 4, 5, 1, 'dark')
rect(cx + 26, cy - 4, 1, 5, 'dark')
// Aerials: it is the year 4095, after all
const mast = (x, y, h) => {
  rect(x, y - h, 1, h, 'wallD')
  for (let k = 0; k < 3; k++)
    rect(x - 4 + k, y - h + 2 + k * 4, 9 - k * 2, 1, 'wallD')
  set(x, y - h - 1, 'roofL')
}
mast(cx + 26, cy - 46, 26)
mast(cx + 88, cy - 31, 18)
for (let a = -7; a <= 7; a++) {
  const b = (a * a) / 9
  rect(cx - 56 + b * 0.7, cy - 38 + a, 2, 1, a < -2 ? 'wall' : 'wallS')
}
rect(cx - 55, cy - 38, 8, 1, 'wallD')
rect(cx - 55, cy - 32, 2, 5, 'wallD')
olive(136, floor(136) + 12, 11)
olive(330, floor(330) + 14, 13)
olive(40, floor(40) + 22, 15)

// PNG (indexed colour)
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data])
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE(crc32(body) >>> 0, body.length + 4)
  return out
}
const head = Buffer.alloc(13)
head.writeUInt32BE(W, 0)
head.writeUInt32BE(H, 4)
head.set([8, 3, 0, 0, 0], 8)
const raw = Buffer.alloc((W + 1) * H)
for (let y = 0; y < H; y++)
  raw.set(px.subarray(y * W, (y + 1) * W), y * (W + 1) + 1)
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', head),
  chunk('PLTE', Buffer.from(keys.flatMap((k) => hex(NAMES[k])))),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
])
writeFileSync(new URL('../src/portones/wallpaper.png', import.meta.url), png)
console.log(`wallpaper.png ${W}x${H}, ${(png.length / 1024).toFixed(1)} KB`)
