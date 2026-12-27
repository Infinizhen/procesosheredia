import {
  type CSSProperties,
  type Dispatch,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from 'react'
import { useCopy } from './copy'
import type { Action, Win } from './desk'
import { ICONS, type IconName } from './pixels'
import PixelArt from './PixelArt'

interface WindowProps {
  win: Win
  title: string
  icon: IconName
  width: number
  /** Of the picture inside: the window wraps it and tries to fit it whole. */
  height?: number
  active: boolean
  /** Alerts and pop-ups: centred, and just a close button on the bar. */
  small?: boolean
  dispatch: Dispatch<Action>
  children: ReactNode
}

/** A draggable, non-modal window. On phones CSS makes it fill the screen. */
export default function Window({
  win,
  title,
  icon,
  width,
  height,
  active,
  small = false,
  dispatch,
  children,
}: WindowProps) {
  const { ui } = useCopy()
  const ref = useRef<HTMLElement>(null)
  const grab = useRef<{ dx: number; dy: number } | null>(null)
  const titleId = `portones-win-${win.id}`

  // Whichever window comes to the front takes the focus, unless it's already in.
  useEffect(() => {
    const el = ref.current
    if (active && el && !el.contains(document.activeElement)) {
      el.focus({ preventScroll: true })
    }
  }, [active])

  function startDrag(e: PointerEvent<HTMLElement>) {
    const el = ref.current
    if (!el || win.maximized || e.button !== 0) return
    if ((e.target as Element).closest('button')) return
    grab.current = {
      dx: e.clientX - el.offsetLeft,
      dy: e.clientY - el.offsetTop,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function drag(e: PointerEvent<HTMLElement>) {
    const el = ref.current
    const desk = el?.offsetParent
    if (!grab.current || !el || !desk) return
    // Always leave a piece of the title bar within reach.
    const x = Math.min(
      Math.max(e.clientX - grab.current.dx, 96 - el.offsetWidth),
      desk.clientWidth - 96,
    )
    const y = Math.min(
      Math.max(e.clientY - grab.current.dy, 0),
      desk.clientHeight - 32,
    )
    dispatch({ type: 'move', id: win.id, x, y })
  }

  function endDrag() {
    grab.current = null
  }

  const classes = ['p-win']
  if (active) classes.push('is-active')
  if (small) classes.push('p-win--small')
  if (win.maximized) classes.push('is-maximized')
  if (small && !win.moved) classes.push('is-centred')
  if (height) classes.push('p-win--photo')
  if (height && !win.moved) classes.push('is-fitted')

  return (
    <section
      ref={ref}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      hidden={win.minimized}
      className={classes.join(' ')}
      style={
        {
          '--x': `${win.x}px`,
          '--y': `${win.y}px`,
          '--w': `${width}px`,
          '--h': height && `${height}px`,
          zIndex: win.z,
        } as CSSProperties
      }
      onPointerDown={() => dispatch({ type: 'focus', id: win.id })}
      onFocus={() => dispatch({ type: 'focus', id: win.id })}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && small) {
          e.stopPropagation()
          dispatch({ type: 'close', id: win.id })
        }
      }}
    >
      <header
        className="p-win__bar"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          if (small || (e.target as Element).closest('button')) return
          dispatch({ type: 'toggleMaximize', id: win.id })
        }}
      >
        <PixelArt rows={ICONS[icon]} width={16} />
        <h2 id={titleId}>{title}</h2>
        {!small && (
          <>
            <button
              type="button"
              className="p-win__btn"
              aria-label={ui.minimize(title)}
              onClick={() => dispatch({ type: 'minimize', id: win.id })}
            >
              <span aria-hidden="true" className="p-glyph p-glyph--min" />
            </button>
            <button
              type="button"
              className="p-win__btn p-win__btn--max"
              aria-label={
                win.maximized ? ui.restoreSize(title) : ui.maximize(title)
              }
              onClick={() => dispatch({ type: 'toggleMaximize', id: win.id })}
            >
              <span aria-hidden="true" className="p-glyph p-glyph--max" />
            </button>
          </>
        )}
        <button
          type="button"
          className="p-win__btn"
          aria-label={ui.close(title)}
          onClick={() => dispatch({ type: 'close', id: win.id })}
        >
          <span aria-hidden="true" className="p-glyph p-glyph--close" />
        </button>
      </header>
      <div className="p-win__body">{children}</div>
    </section>
  )
}
