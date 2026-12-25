import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'
import {
  type Game as Sim,
  type Input,
  STEP,
  bonesCount,
  createGame,
  step,
} from './cortijo'
import { VIEW, createScene } from './scene'
import { createSounds } from './sounds'

const KEYS: Record<string, keyof Input> = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowUp: 'jump',
  KeyW: 'jump',
  Space: 'jump',
}

const released = (): Input => ({ left: false, right: false, jump: false })

interface Hud {
  verse: number
  left: number
  bones: number
  mode: Sim['mode']
  onTop: boolean
}
const readHud = (g: Sim): Hud => ({
  verse: g.verse,
  left: Math.ceil(g.left),
  bones: bonesCount(g),
  mode: g.mode,
  onTop: g.onTop,
})

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** A touch button that counts for as long as the finger stays on it. */
function PadButton({
  onHold,
  children,
  ...rest
}: {
  onHold: (down: boolean) => void
  children: ReactNode
  className?: string
  'aria-label'?: string
}) {
  return (
    <button
      type="button"
      {...rest}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        onHold(true)
      }}
      onPointerUp={() => onHold(false)}
      onPointerCancel={() => onHold(false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </button>
  )
}

/** The window of cortijo.exe: canvas, score line, keys and touch buttons. */
export default function Game({
  active,
  onWin,
}: {
  /** The window is in front; otherwise the game waits. */
  active: boolean
  onWin: () => void
}) {
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [hud, setHud] = useState<Hud>(() => readHud(createGame()))
  const [result, setResult] = useState<string | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const game = useRef<Sim | null>(null)
  const input = useRef<Input>(released())
  /** A jump pressed since the last step, even if it's already been let go. */
  const tapped = useRef(false)
  const sounds = useRef<ReturnType<typeof createSounds> | null>(null)

  useEffect(() => () => sounds.current?.stop(), [])
  useEffect(() => sounds.current?.mute(muted), [muted])

  useEffect(() => {
    if (!playing || !active) return
    const ctx = canvas.current?.getContext('2d')
    const g = (game.current ??= createGame())
    const scene = createScene()
    const keys = input.current
    let frame = 0
    let last = performance.now()
    let debt = 0
    let wonFor = 0
    let shown = ''

    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      // Fixed steps, whatever the screen's refresh rate; never catch up on more
      // than a blink (a hidden tab, a slow phone).
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      debt += dt
      while (debt >= STEP) {
        debt -= STEP
        step(g, tapped.current ? { ...keys, jump: true } : keys)
        tapped.current = false
        for (const event of g.events) sounds.current?.play(event)
        if (g.events.includes('won')) {
          setResult(`Versos: ${g.verse}. Tiempo: ${clock(g.total)}.`)
        }
      }
      if (g.mode === 'won') {
        wonFor += dt
        // Only now does the song get out of the verse.
        if (wonFor > 0.9) sounds.current?.follow('chorus', wonFor - 0.9)
      } else if (g.mode === 'play') {
        sounds.current?.follow('verse', g.t, g.onTop)
      }
      if (ctx) scene.draw(ctx, g, wonFor)
      const next = readHud(g)
      const key = JSON.stringify(next)
      if (key !== shown) {
        shown = key
        setHud(next)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      Object.assign(keys, released())
    }
  }, [playing, active])

  function start() {
    sounds.current ??= createSounds()
    sounds.current.start()
    sounds.current.mute(muted)
    setPlaying(true)
    stage.current?.focus({ preventScroll: true })
  }

  function press(key: keyof Input, down: boolean) {
    // Phones suspend audio when you leave the page; any press brings it back.
    if (down) sounds.current?.start()
    if (down && key === 'jump' && !input.current.jump) tapped.current = true
    input.current[key] = down
  }

  function onKey(e: KeyboardEvent, down: boolean) {
    const key = KEYS[e.code]
    if (!key || !playing || e.ctrlKey || e.metaKey || e.altKey) return
    e.preventDefault()
    press(key, down)
  }

  const action = hud.onTop ? 'Cagar' : 'Saltar'
  return (
    <div className="p-game">
      <div className="p-game__hud">
        <span>Verso {hud.verse}</span>
        <span className={hud.left <= 5 && !hud.onTop ? 'is-short' : ''}>
          Tiempo {hud.left}
        </span>
        <span>Huesos {hud.bones}</span>
        <button
          type="button"
          aria-pressed={!muted}
          onClick={() => setMuted(!muted)}
        >
          Sonido
        </button>
      </div>
      <div
        ref={stage}
        className="p-game__stage"
        role="application"
        aria-label="Juego: flechas para moverse, espacio para saltar"
        tabIndex={0}
        onKeyDown={(e) => onKey(e, true)}
        onKeyUp={(e) => onKey(e, false)}
        onBlur={() => Object.assign(input.current, released())}
      >
        <canvas ref={canvas} width={VIEW.w} height={VIEW.h} />
        {playing && hud.mode === 'rewind' && (
          <p className="p-game__shout">Otro verso en bucle</p>
        )}
        {playing && hud.onTop && hud.mode === 'play' && (
          <p className="p-game__shout p-mouse-only">Espacio: cagar</p>
        )}
        {!playing && (
          <div className="p-game__card">
            <h3>Compases y contratiempos</h3>
            <p>
              El dios del tiempo te tiene metido en un verso que no se acaba.
              Sube al cortijo antes de que lo rebobine.
            </p>
            <p>
              Los relojes son sus muertos. Písalos: alargan el verso y dejan los
              huesos para hacerte una escalera. Si los pisas a contratiempo,
              cuando se encienden, valen el doble.
            </p>
            <p className="p-mouse-only">
              Flechas para moverte, espacio para saltar.
            </p>
            <button type="button" className="p-btn p-btn--main" onClick={start}>
              Subir al cortijo
            </button>
          </div>
        )}
        {result && (
          <div className="p-game__card p-game__card--won">
            <h3>El tiempo se ha parado</h3>
            <p>{result}</p>
            <p>
              Detrás de la madre de todos los relojes hay un cable. Va a un
              adaptador de cargado ortopédico-universal.
            </p>
            <button type="button" className="p-btn p-btn--main" onClick={onWin}>
              Desenchufarlo
            </button>
          </div>
        )}
      </div>
      {playing && !result && (
        <div className="p-game__pad">
          <PadButton aria-label="Izquierda" onHold={(d) => press('left', d)}>
            <span aria-hidden="true">◀</span>
          </PadButton>
          <PadButton aria-label="Derecha" onHold={(d) => press('right', d)}>
            <span aria-hidden="true">▶</span>
          </PadButton>
          <PadButton className="p-game__jump" onHold={(d) => press('jump', d)}>
            {action}
          </PadButton>
        </div>
      )}
    </div>
  )
}
