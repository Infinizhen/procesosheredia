import { BEAT, type GameEvent, VERSE } from './cortijo'
import { CHORUS_NOTES, type Excerpt, VERSE_NOTES } from './song'

/**
 * Four chip voices, like the consoles of old: two pulses for the guitar, a
 * triangle for the bass and noise for the drums. All synthesized on the spot
 * with Web Audio; there are no audio files.
 */

interface Hit {
  /** Seconds from the start of the excerpt. */
  at: number
  play: (ctx: BaseAudioContext, out: AudioNode, when: number) => void
  bass: boolean
}

/** One step of the excerpts' grid: eight per beat. */
const UNIT = BEAT / 8

const hertz = (pitch: number) => 440 * 2 ** ((pitch - 69) / 12)

const waves = new WeakMap<BaseAudioContext, PeriodicWave>()
/** A 25% pulse, the thin nasal one. */
function pulse(ctx: BaseAudioContext): PeriodicWave {
  let wave = waves.get(ctx)
  if (!wave) {
    const real = new Float32Array(32)
    for (let n = 1; n < 32; n++) {
      real[n] = (2 / (n * Math.PI)) * Math.sin(n * Math.PI * 0.25)
    }
    wave = ctx.createPeriodicWave(real, new Float32Array(32))
    waves.set(ctx, wave)
  }
  return wave
}

const noises = new WeakMap<BaseAudioContext, AudioBuffer>()
function noise(ctx: BaseAudioContext): AudioBuffer {
  let buffer = noises.get(ctx)
  if (!buffer) {
    buffer = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    // The shift register the old chips used, held for a couple of samples.
    let register = 1
    for (let i = 0; i < data.length; i++) {
      if (i % 2 === 0) {
        const bit = (register ^ (register >> 1)) & 1
        register = (register >> 1) | (bit << 14)
      }
      data[i] = register & 1 ? 1 : -1
    }
    noises.set(ctx, buffer)
  }
  return buffer
}

function envelope(
  ctx: BaseAudioContext,
  out: AudioNode,
  when: number,
  length: number,
  level: number,
) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(level, when)
  gain.gain.setValueAtTime(level * 0.7, when + length * 0.5)
  gain.gain.linearRampToValueAtTime(0, when + length)
  gain.connect(out)
  return gain
}

function tone(
  ctx: BaseAudioContext,
  out: AudioNode,
  when: number,
  length: number,
  frequency: number,
  level: number,
  type: 'triangle' | 'pulse' | 'square',
) {
  const osc = ctx.createOscillator()
  if (type === 'pulse') osc.setPeriodicWave(pulse(ctx))
  else osc.type = type
  osc.frequency.value = frequency
  osc.connect(envelope(ctx, out, when, length, level))
  osc.start(when)
  osc.stop(when + length)
}

function drum(
  ctx: BaseAudioContext,
  out: AudioNode,
  when: number,
  kind: string,
) {
  if (kind === 'k') {
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(170, when)
    osc.frequency.exponentialRampToValueAtTime(42, when + 0.11)
    osc.connect(envelope(ctx, out, when, 0.13, 0.5))
    osc.start(when)
    osc.stop(when + 0.13)
    return
  }
  const [length, level, cut] = {
    s: [0.13, 0.17, 900],
    h: [0.03, 0.05, 7000],
    o: [0.11, 0.05, 6000],
    c: [0.42, 0.07, 4000],
  }[kind] ?? [0.03, 0.04, 7000]
  const source = ctx.createBufferSource()
  source.buffer = noise(ctx)
  const filter = ctx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = cut
  source.connect(filter).connect(envelope(ctx, out, when, length, level))
  source.start(when)
  source.stop(when + length)
}

/** The excerpt as a list of hits in time order. */
export function readExcerpt(excerpt: Excerpt): Hit[] {
  const notes = (text: string, type: 'triangle' | 'pulse', level: number) =>
    text.split(' ').map((item): Hit => {
      const [start, length, pitch] = item.split(':').map(Number)
      return {
        at: start * UNIT,
        bass: type === 'triangle',
        play: (ctx, out, when) =>
          tone(ctx, out, when, length * UNIT, hertz(pitch), level, type),
      }
    })
  const drums = excerpt.drums.split(' ').map((item): Hit => {
    const [start, kinds] = item.split(':')
    return {
      at: Number(start) * UNIT,
      bass: false,
      play: (ctx, out, when) => {
        for (const kind of kinds) drum(ctx, out, when, kind)
      },
    }
  })
  return [
    ...notes(excerpt.bass, 'triangle', 0.34),
    ...notes(excerpt.lead, 'pulse', 0.085),
    ...drums,
  ].sort((a, b) => a.at - b.at)
}

/** Everything of `hits`, looped every VERSE seconds, between two instants. */
export function hitsBetween(hits: Hit[], from: number, to: number) {
  const out: { hit: Hit; at: number }[] = []
  for (let lap = Math.floor(from / VERSE); lap * VERSE < to; lap++) {
    for (const hit of hits) {
      const at = lap * VERSE + hit.at
      if (at >= from && at < to) out.push({ hit, at })
    }
  }
  return out
}

/** [frequency, start, length] of each note, in Hz and seconds. */
const EFFECTS: Partial<Record<GameEvent, [number, number, number][]>> = {
  jump: [
    [330, 0, 0.05],
    [440, 0.05, 0.06],
  ],
  stomp: [
    [220, 0, 0.06],
    [523, 0.06, 0.08],
  ],
  offbeat: [
    [392, 0, 0.06],
    [523, 0.06, 0.06],
    [784, 0.12, 0.12],
  ],
  toll: [
    [196, 0, 0.1],
    [147, 0.1, 0.16],
  ],
  rewind: [880, 784, 698, 587, 523, 440, 349, 294].map((f, i) => [
    f,
    i * 0.12,
    0.1,
  ]),
  won: [
    [110, 0, 0.12],
    [87, 0.12, 0.3],
  ],
}

/** How far ahead notes are handed to the audio clock. */
const AHEAD = 0.12

export function createSounds() {
  const songs = {
    verse: readExcerpt(VERSE_NOTES),
    chorus: readExcerpt(CHORUS_NOTES),
  }
  let ctx: AudioContext | null = null
  let master: GainNode | null = null
  /** Dropping this node silences whatever was already scheduled. */
  let tape: GainNode | null = null
  let song: keyof typeof songs = 'verse'
  let upTo = 0

  function cut() {
    tape?.disconnect()
    tape = null
    upTo = 0
  }

  return {
    /** Browsers only allow audio after a click: call this from one. */
    start() {
      if (typeof AudioContext === 'undefined') return
      if (!ctx) {
        ctx = new AudioContext()
        master = ctx.createGain()
        master.gain.value = 0.55
        master.connect(ctx.destination)
      }
      void ctx.resume()
    },
    mute(muted: boolean) {
      if (master) master.gain.value = muted ? 0 : 0.55
    },
    play(event: GameEvent) {
      if (event === 'rewind' || event === 'won') cut()
      if (!ctx || !master) return
      for (const [frequency, at, length] of EFFECTS[event] ?? []) {
        tone(
          ctx,
          master,
          ctx.currentTime + at,
          length,
          frequency,
          0.08,
          'square',
        )
      }
    },
    /**
     * Keep the music glued to the game: `position` is the game's own time, so it
     * pauses, loops and restarts with it. Call once per frame.
     */
    follow(name: keyof typeof songs, position: number, onlyBass = false) {
      if (!ctx || !master) return
      if (name !== song) {
        cut()
        song = name
      }
      if (!tape) {
        tape = ctx.createGain()
        tape.connect(master)
      }
      // After a pause or a rewind, pick it up from here.
      if (Math.abs(position + AHEAD - upTo) > 0.4) upTo = position
      const until = position + AHEAD
      for (const { hit, at } of hitsBetween(songs[name], upTo, until)) {
        if (onlyBass && !hit.bass) continue
        hit.play(ctx, tape, ctx.currentTime + Math.max(0, at - position))
      }
      upTo = Math.max(upTo, until)
    },
    stop() {
      cut()
      void ctx?.close()
      ctx = null
      master = null
    },
  }
}
