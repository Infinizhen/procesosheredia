import {
  type Dispatch,
  type FormEvent,
  type ReactNode,
  useEffect,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { albumTracks, trackFile } from './album'
import {
  type Action,
  type AlertId,
  type Content,
  type FolderId,
  type UserId,
  armsExcuse,
  diaryAnswer,
} from './desk'
import {
  ADAPTER,
  ALERTS,
  DEATH,
  DYING,
  DYING_DONE,
  FOLDERS,
  INSTRUMENTAL,
  MEMORY_FILES,
  PROMPT,
  TASKS,
  UPGRADES,
  USERS,
} from './copy'
import { ICONS, type IconName, MEMORIES } from './pixels'
import { PHOTOS } from './photos'
import Coupon from './Coupon'
import DeskIcon from './DeskIcon'
import PixelArt from './PixelArt'

type Send = Dispatch<Action>

const openIt = (dispatch: Send, content: Content) => () =>
  dispatch({ type: 'open', content })

/* ----- Folders ----------------------------------------------------------- */

interface Item {
  label: string
  icon: IconName
  onOpen: () => void
}

function Icons({ items }: { items: Item[] }) {
  return (
    <ul className="p-files">
      {items.map((item) => (
        <li key={item.label}>
          <DeskIcon label={item.label} onOpen={item.onOpen}>
            <PixelArt rows={ICONS[item.icon]} width={32} />
          </DeskIcon>
        </li>
      ))}
    </ul>
  )
}

const count = (n: number) => `${n} ${n === 1 ? 'objeto' : 'objetos'}`

export function Folder({
  id,
  folder,
  dispatch,
}: {
  id: number
  folder: FolderId
  dispatch: Send
}) {
  const go = (to: FolderId) => () =>
    dispatch({ type: 'navigate', id, folder: to })
  const items: Record<FolderId, () => Item[]> = {
    proyectos: () => [
      { label: FOLDERS.disco.name, icon: 'folder', onOpen: go('disco') },
    ],
    disco: () => [
      { label: FOLDERS.letras.name, icon: 'folder', onOpen: go('letras') },
      {
        label: 'prompt.txt',
        icon: 'note',
        onOpen: openIt(dispatch, { app: 'prompt' }),
      },
    ],
    letras: () =>
      albumTracks().map((_, i) => ({
        label: trackFile(i),
        icon: 'note',
        onOpen: openIt(dispatch, { app: 'lyrics', track: i }),
      })),
    paquita: () => [
      {
        label: 'Diario',
        icon: 'diary',
        onOpen: openIt(dispatch, { app: 'diary' }),
      },
    ],
  }
  const list = items[folder]()
  const { parent } = FOLDERS[folder]
  return (
    <>
      {parent && (
        <div className="p-tools">
          <button type="button" className="p-btn" onClick={go(parent)}>
            Subir a {FOLDERS[parent].name}
          </button>
        </div>
      )}
      <Icons items={list} />
      <p className="p-status">{count(list.length)}</p>
    </>
  )
}

/* ----- Text files -------------------------------------------------------- */

function Note({ label, children }: { label: string; children: string }) {
  // Focusable so the keyboard can scroll it.
  return (
    <pre className="p-note" tabIndex={0} aria-label={label}>
      {children}
    </pre>
  )
}

export function Prompt() {
  return <Note label="prompt.txt">{PROMPT}</Note>
}

export function Lyrics({ track }: { track: number }) {
  return (
    <Note label={trackFile(track)}>
      {albumTracks()[track]?.lyrics ?? INSTRUMENTAL}
    </Note>
  )
}

/* ----- Fotos ------------------------------------------------------------- */

export function Photos({ dispatch }: { dispatch: Send }) {
  return (
    <>
      <ul className="p-files p-files--photos">
        {PHOTOS.map((photo, i) => (
          <li key={photo.src}>
            <DeskIcon
              label={photo.name}
              onOpen={openIt(dispatch, { app: 'photo', photo: i })}
            >
              <img src={photo.src} alt="" loading="lazy" />
            </DeskIcon>
          </li>
        ))}
      </ul>
      <p className="p-status">{count(PHOTOS.length)}</p>
    </>
  )
}

export function PhotoView({ photo }: { photo: number }) {
  const { src, alt } = PHOTOS[photo]
  return <img className="p-photo" src={src} alt={alt} />
}

/* ----- Recuerdos --------------------------------------------------------- */

export function Memories({ dispatch }: { dispatch: Send }) {
  return (
    <>
      <ul className="p-files p-files--memories">
        {MEMORY_FILES.map((file) => (
          <li key={file.name}>
            <DeskIcon
              label={file.name}
              onOpen={openIt(dispatch, { app: 'popup', again: false })}
            >
              <PixelArt rows={MEMORIES[file.art]} width={96} />
            </DeskIcon>
          </li>
        ))}
      </ul>
      <p className="p-status">
        {count(MEMORY_FILES.length)}. Su plan incluye 12 × 8 píxeles por
        recuerdo.
      </p>
    </>
  )
}

export function Popup({
  again,
  active,
  onClose,
}: {
  again: boolean
  active: boolean
  onClose: () => void
}) {
  const [digits] = useState(() =>
    String(Math.floor(Math.random() * 1e6)).padStart(6, '0'),
  )
  return (
    <div className={`p-popup ${again ? 'p-popup--again' : ''}`}>
      <div className="p-popup__pitch">
        {again ? (
          <>
            <p className="p-popup__shout">¡¡¡ENHORABUENA!!!</p>
            <p>
              Es usted el visitante número 1.000.000 de sus propios recuerdos.
              Ha ganado este cupón, que es el mismo de antes.
            </p>
          </>
        ) : (
          <>
            <p className="p-popup__shout">
              Este recuerdo no está incluido en su plan
            </p>
            <p>
              Para verlo en resolución completa, imprima el cupón y envíelo por
              correo postal con un cheque.
            </p>
          </>
        )}
        <div className="p-buttons">
          <button
            type="button"
            className="p-btn p-btn--main"
            onClick={() => window.print()}
          >
            Imprimir cupón
          </button>
          <button type="button" className="p-btn" onClick={onClose}>
            {again ? 'Ya no quiero recordar' : 'No, gracias'}
          </button>
        </div>
      </div>
      <Coupon digits={digits} />
      {/* The copy that goes to paper lives outside every window, so nothing
          clips it. Only the front pop-up prints. */}
      {active &&
        createPortal(
          <div className="coupon-paper" lang="es" aria-hidden="true">
            <Coupon digits={digits} />
          </div>,
          document.body,
        )}
    </div>
  )
}

/* ----- Gestor de mejoras ------------------------------------------------- */

export function Upgrades({
  adapter,
  dispatch,
}: {
  adapter: boolean
  dispatch: Send
}) {
  const [on, setOn] = useState<string[]>([])
  const [excuses, setExcuses] = useState(0)
  const showAlert = (alert: AlertId) =>
    dispatch({ type: 'open', content: { app: 'alert', alert } })

  return (
    <>
      <div className={`p-adapter ${adapter ? 'is-ok' : ''}`}>
        <PixelArt rows={ICONS[adapter ? 'upgrades' : 'warning']} width={32} />
        <p>
          <strong>{ADAPTER}</strong>
          <br />
          {adapter
            ? 'Conectado. Se nota.'
            : 'No encontrado :( Última ubicación conocida: cortijo.exe'}
        </p>
      </div>
      <ul className="p-upgrades">
        {UPGRADES.map((u) => {
          const active = on.includes(u.name)
          return (
            <li key={u.name}>
              <div>
                <strong>{u.name}</strong>
                <span>{u.note}</span>
              </div>
              {u.kind === 'adapter' && (
                <button
                  type="button"
                  className="p-btn"
                  aria-label={`${active ? 'Desactivar' : 'Activar'} ${u.name}`}
                  onClick={() => {
                    if (!adapter) return showAlert('noAdapter')
                    setOn(
                      active
                        ? on.filter((name) => name !== u.name)
                        : [...on, u.name],
                    )
                  }}
                >
                  {active ? 'Desactivar' : 'Activar'}
                </button>
              )}
              {u.kind === 'stubborn' && (
                <button
                  type="button"
                  className="p-btn"
                  aria-label={`Desactivar ${u.name}`}
                  onClick={() => {
                    showAlert(armsExcuse(excuses + 1))
                    setExcuses(excuses + 1)
                  }}
                >
                  Desactivar
                </button>
              )}
              {u.kind === 'expired' && (
                <button
                  type="button"
                  className="p-btn"
                  aria-label={`Renovar ${u.name}`}
                  onClick={() => showAlert('duende')}
                >
                  Renovar
                </button>
              )}
            </li>
          )
        })}
        {adapter && (
          <li className="p-upgrades__death">
            <PixelArt rows={ICONS.death} width={32} />
            <div>
              <strong>{DEATH.name}</strong>
              <span>{DEATH.note}</span>
            </div>
            <button
              type="button"
              className="p-btn"
              aria-label={`Aplicar ${DEATH.name}`}
              onClick={() => showAlert('death1')}
            >
              Aplicar
            </button>
          </li>
        )}
      </ul>
    </>
  )
}

const STEP_MS = 1300

/** Applying death takes a while: there is a lot to unplug first. */
export function Dying({ dispatch }: { dispatch: Send }) {
  const [step, setStep] = useState(0)
  const done = step >= DYING.length

  useEffect(() => {
    if (done) return
    const timer = setTimeout(() => setStep(step + 1), STEP_MS)
    return () => clearTimeout(timer)
  }, [step, done])

  return (
    <div className="p-dying">
      <PixelArt rows={ICONS.death} width={48} />
      <p role="status">{done ? DYING_DONE : DYING[step]}</p>
      <div
        className="p-progress"
        role="progressbar"
        aria-label="Aplicando la muerte"
        aria-valuemin={0}
        aria-valuemax={DYING.length}
        aria-valuenow={step}
      >
        {DYING.map((line, i) => (
          <span key={line} className={i < step ? 'is-full' : ''} />
        ))}
      </div>
      <div className="p-buttons">
        <button
          type="button"
          className="p-btn p-btn--main"
          disabled={!done}
          onClick={() => dispatch({ type: 'die' })}
        >
          Continuar
        </button>
      </div>
    </div>
  )
}

/* ----- Diario de Paquita ------------------------------------------------- */

/**
 * A login with no right answer. The fields are uncontrolled, never read and
 * wiped on submit; the "password" is a masked text input, so browsers and
 * password managers don't offer to fill or save anything.
 */
export function Diary({ dispatch }: { dispatch: Send }) {
  const [tries, setTries] = useState(0)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    e.currentTarget.reset()
    dispatch({
      type: 'open',
      content: { app: 'alert', alert: diaryAnswer(tries + 1) },
    })
    setTries(tries + 1)
  }

  const quiet = {
    type: 'text',
    autoComplete: 'off',
    autoCapitalize: 'none',
    spellCheck: false,
    'data-1p-ignore': true,
    'data-lpignore': 'true',
    'data-bwignore': true,
  } as const

  return (
    <form className="p-login" autoComplete="off" onSubmit={submit}>
      <PixelArt rows={ICONS.diary} width={48} />
      <div>
        <p>Este diario es de Paquita.</p>
        <label>
          Usuario
          <input {...quiet} />
        </label>
        <label>
          Contraseña
          <input {...quiet} className="p-masked" />
        </label>
        <div className="p-buttons">
          <button type="submit" className="p-btn p-btn--main">
            Entrar
          </button>
        </div>
        <p className="p-fine">Lo que escriba aquí no se guarda ni se envía.</p>
      </div>
    </form>
  )
}

/* ----- Papelera ---------------------------------------------------------- */

export function Bin({ dispatch }: { dispatch: Send }) {
  const restore = () => dispatch({ type: 'restoreDeath' })
  return (
    <>
      <div className="p-tools">
        <button type="button" className="p-btn" onClick={restore}>
          Restaurar
        </button>
        <button
          type="button"
          className="p-btn"
          onClick={openIt(dispatch, { app: 'alert', alert: 'binUndeletable' })}
        >
          Vaciar papelera
        </button>
      </div>
      <Icons items={[{ label: 'La muerte', icon: 'death', onOpen: restore }]} />
      <p className="p-status">{count(1)}</p>
    </>
  )
}

/* ----- Administrador de tareas (Manu) ------------------------------------ */

const FULL = 99

export function Tasks({ dispatch }: { dispatch: Send }) {
  const [tab, setTab] = useState<'procesos' | 'rendimiento'>('procesos')
  const [selected, setSelected] = useState(TASKS[0].name)
  const [ended, setEnded] = useState<string[]>([])
  const [sadness, setSadness] = useState(FULL)

  // Whatever you do, the sadness climbs back on its own.
  useEffect(() => {
    if (sadness >= FULL) return
    const timer = setTimeout(
      () => setSadness((s) => Math.min(FULL, s + 5)),
      350,
    )
    return () => clearTimeout(timer)
  }, [sadness])

  function endTask() {
    if (selected === 'tristeza.exe') {
      setSadness(4)
      dispatch({ type: 'open', content: { app: 'alert', alert: 'sadness' } })
    } else if (selected === 'no_te_rayes.exe') {
      dispatch({
        type: 'open',
        content: { app: 'alert', alert: 'notResponding' },
      })
    } else {
      setEnded([...ended, selected])
      setSelected(TASKS[0].name)
    }
  }

  return (
    <>
      <div className="p-tools" role="group" aria-label="Vista">
        <button
          type="button"
          className="p-btn"
          aria-pressed={tab === 'procesos'}
          onClick={() => setTab('procesos')}
        >
          Procesos
        </button>
        <button
          type="button"
          className="p-btn"
          aria-pressed={tab === 'rendimiento'}
          onClick={() => setTab('rendimiento')}
        >
          Rendimiento
        </button>
      </div>
      {tab === 'procesos' ? (
        <>
          <fieldset className="p-tasks">
            <legend className="visually-hidden">Procesos de Manu</legend>
            {TASKS.filter((t) => !ended.includes(t.name)).map((t) => (
              <label key={t.name}>
                <input
                  type="radio"
                  name="portones-task"
                  checked={selected === t.name}
                  onChange={() => setSelected(t.name)}
                />
                <span>{t.name}</span>
                <span>{t.cpu || `${sadness} %`}</span>
                <span>{t.time}</span>
              </label>
            ))}
          </fieldset>
          <div className="p-buttons p-buttons--end">
            <button type="button" className="p-btn" onClick={endTask}>
              Finalizar tarea
            </button>
          </div>
        </>
      ) : (
        <div className="p-perf">
          <svg viewBox="0 0 200 60" aria-hidden="true" focusable="false">
            <path d="M0 20H200M0 40H200M40 0V60M80 0V60M120 0V60M160 0V60" />
            <path className="p-perf__line" d="M0 57H200" />
          </svg>
          <p>Rendimiento: 0 %.</p>
          <p>No es performativo.</p>
        </div>
      )}
    </>
  )
}

/* ----- Cambiar usuario --------------------------------------------------- */

export function Users({
  current,
  onPick,
}: {
  current: UserId
  onPick: (user: UserId) => void
}) {
  return (
    <ul className="p-users">
      {(Object.keys(USERS) as UserId[]).map((user) => (
        <li key={user}>
          <button
            type="button"
            className="p-user"
            aria-current={user === current ? 'true' : undefined}
            onClick={() => onPick(user)}
          >
            <PixelArt rows={ICONS[USERS[user].icon]} width={48} />
            <span>{USERS[user].name}</span>
            <small>
              {user === current ? 'Sesión iniciada' : 'Sin contraseña'}
            </small>
          </button>
        </li>
      ))}
    </ul>
  )
}

/* ----- Alerts ------------------------------------------------------------ */

export function Alert({
  id,
  alert,
  dispatch,
}: {
  id: number
  alert: AlertId
  dispatch: Send
}) {
  const { icon, text, buttons } = ALERTS[alert]
  const lines: ReactNode[] = text.map((line) => <p key={line}>{line}</p>)
  return (
    <div className="p-alert">
      <PixelArt rows={ICONS[icon]} width={48} />
      <div role="alert">{lines}</div>
      <div className="p-buttons">
        {buttons.map(({ label, action }, i) => (
          <button
            key={i}
            type="button"
            className={`p-btn ${i === 0 ? 'p-btn--main' : ''}`}
            onClick={() => {
              dispatch({ type: 'close', id })
              if (action) dispatch(action)
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
