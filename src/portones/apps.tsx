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
  ALERTS,
  type Copy,
  FOLDER_PARENT,
  MEMORY_ORDER,
  PHOTO_FOLDERS,
  TASKS,
  type TaskId,
  UPGRADES,
  USERS,
  type UpgradeId,
  photoText,
  useCopy,
} from './copy'
import { ICONS, type IconName, MEMORIES } from './pixels'
import {
  ANTONIO,
  CASTING,
  CREATURE,
  PHOTOS,
  type PhotoId,
  photoById,
} from './photos'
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
  /** Pictures show themselves instead of the icon. */
  src?: string
  onOpen: () => void
}

function Icons({ items }: { items: Item[] }) {
  const photos = items.some((item) => item.src)
  return (
    <ul className={`p-files ${photos ? 'p-files--photos' : ''}`}>
      {items.map((item) => (
        <li key={item.label}>
          <DeskIcon label={item.label} onOpen={item.onOpen}>
            {item.src ? (
              <img src={item.src} alt="" width={112} height={84} />
            ) : (
              <PixelArt rows={ICONS[item.icon]} width={32} />
            )}
          </DeskIcon>
        </li>
      ))}
    </ul>
  )
}

const photoItems = (
  list: readonly { id: PhotoId; src: string }[],
  copy: Copy,
  dispatch: Send,
): Item[] =>
  list.map(({ id, src }) => ({
    label: photoText(copy, id).name,
    icon: 'photos',
    src,
    onOpen: openIt(dispatch, { app: 'photo', photo: id }),
  }))

export function Folder({
  id,
  folder,
  dispatch,
}: {
  id: number
  folder: FolderId
  dispatch: Send
}) {
  const copy = useCopy()
  const { folders, titles, ui } = copy
  const go = (to: FolderId) => () =>
    dispatch({ type: 'navigate', id, folder: to })
  const items: Record<FolderId, () => Item[]> = {
    proyectos: () => [
      { label: folders.disco, icon: 'folder', onOpen: go('disco') },
      { label: folders.criatura, icon: 'folder', onOpen: go('criatura') },
    ],
    disco: () => [
      { label: folders.letras, icon: 'folder', onOpen: go('letras') },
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
    criatura: () => [
      {
        label: titles.notes,
        icon: 'note',
        onOpen: openIt(dispatch, { app: 'notes' }),
      },
      ...photoItems(CREATURE, copy, dispatch),
    ],
    paquita: () => [
      {
        label: titles.diary,
        icon: 'diary',
        onOpen: openIt(dispatch, { app: 'diary' }),
      },
    ],
    fotos: () => [
      { label: folders.casting, icon: 'folder', onOpen: go('casting') },
      ...photoItems(ANTONIO, copy, dispatch),
    ],
    casting: () => photoItems(CASTING, copy, dispatch),
  }
  const list = items[folder]()
  const parent = FOLDER_PARENT[folder]
  return (
    <>
      {parent && (
        <div className="p-tools">
          <button type="button" className="p-btn" onClick={go(parent)}>
            {ui.upTo(folders[parent])}
          </button>
        </div>
      )}
      <Icons items={list} />
      <p className="p-status">
        {ui.count(list.length)}
        {PHOTO_FOLDERS.includes(folder) && ui.madeWithAi}
      </p>
    </>
  )
}

/* ----- Text files -------------------------------------------------------- */

function Note({
  label,
  lang,
  children,
}: {
  label: string
  /** When the text isn't in the language of the page. */
  lang?: string
  children: string
}) {
  // Focusable so the keyboard can scroll it.
  return (
    <pre className="p-note" tabIndex={0} aria-label={label} lang={lang}>
      {children}
    </pre>
  )
}

export function Prompt() {
  return <Note label="prompt.txt">{useCopy().prompt}</Note>
}

export function CreatureNotes() {
  const { creatureNotes, titles } = useCopy()
  return <Note label={titles.notes}>{creatureNotes}</Note>
}

export function Lyrics({ track }: { track: number }) {
  const { instrumental } = useCopy()
  const lyrics = albumTracks()[track]?.lyrics
  return (
    <Note label={trackFile(track)} lang={lyrics && 'es'}>
      {lyrics ?? instrumental}
    </Note>
  )
}

/* ----- Fotos ------------------------------------------------------------- */

export function Photos({ dispatch }: { dispatch: Send }) {
  const copy = useCopy()
  const { ui } = copy
  return (
    <>
      <Icons items={photoItems(PHOTOS, copy, dispatch)} />
      <p className="p-status">
        {ui.count(PHOTOS.length)}
        {ui.madeWithAi}
      </p>
    </>
  )
}

export function PhotoView({
  photo,
  active,
}: {
  photo: PhotoId
  active: boolean
}) {
  const file = photoById(photo)
  return (
    <>
      {'print' in file && <PrintNotice src={file.print} active={active} />}
      <img
        className="p-photo"
        src={file.src}
        alt={photoText(useCopy(), photo).alt}
        width={file.width}
        height={file.height}
      />
    </>
  )
}

/** Fetches the printable copy the first time it's asked for, then prints it. */
function PrintNotice({ src, active }: { src: string; active: boolean }) {
  const { ui } = useCopy()
  const [copy, setCopy] = useState<'none' | 'loading' | 'ready'>('none')
  return (
    <div className="p-tools">
      <button
        type="button"
        className="p-btn"
        onClick={() => {
          if (copy === 'ready') window.print()
          else setCopy('loading')
        }}
      >
        {ui.printNotice}
      </button>
      {active && copy !== 'none' && (
        <Paper>
          <img
            src={src}
            alt=""
            onLoad={() => {
              // Coming back to this window loads it again: don't print then.
              if (copy !== 'loading') return
              setCopy('ready')
              window.print()
            }}
            onError={() => setCopy('none')}
          />
        </Paper>
      )}
    </div>
  )
}

/**
 * What goes to paper lives outside every window, so nothing clips it. One at a
 * time: only the window in front prints.
 */
function Paper({ children }: { children: ReactNode }) {
  return createPortal(
    <div className="p-paper" aria-hidden="true">
      {children}
    </div>,
    document.body,
  )
}

/* ----- Recuerdos --------------------------------------------------------- */

export function Memories({ dispatch }: { dispatch: Send }) {
  const { memories, ui } = useCopy()
  return (
    <>
      <ul className="p-files p-files--memories">
        {MEMORY_ORDER.map((memory) => (
          <li key={memory}>
            <DeskIcon
              label={memories[memory]}
              onOpen={openIt(dispatch, { app: 'popup', again: false })}
            >
              <PixelArt rows={MEMORIES[memory]} width={96} />
            </DeskIcon>
          </li>
        ))}
      </ul>
      <p className="p-status">
        {ui.count(MEMORY_ORDER.length)}
        {ui.plan}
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
  const { popup: text } = useCopy()
  const [digits] = useState(() =>
    String(Math.floor(Math.random() * 1e6)).padStart(6, '0'),
  )
  return (
    <div className={`p-popup ${again ? 'p-popup--again' : ''}`}>
      <div className="p-popup__pitch">
        <p className="p-popup__shout">{again ? text.shoutAgain : text.shout}</p>
        <p>{again ? text.textAgain : text.text}</p>
        <div className="p-buttons">
          <button
            type="button"
            className="p-btn p-btn--main"
            onClick={() => window.print()}
          >
            {text.print}
          </button>
          <button type="button" className="p-btn" onClick={onClose}>
            {again ? text.noAgain : text.no}
          </button>
        </div>
      </div>
      <Coupon digits={digits} />
      {active && (
        <Paper>
          <Coupon digits={digits} />
        </Paper>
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
  const { adapter: adapterName, death, ui, upgrades } = useCopy()
  const [on, setOn] = useState<UpgradeId[]>([])
  const [excuses, setExcuses] = useState(0)
  const showAlert = (alert: AlertId) =>
    dispatch({ type: 'open', content: { app: 'alert', alert } })

  return (
    <>
      <div className={`p-adapter ${adapter ? 'is-ok' : ''}`}>
        <PixelArt rows={ICONS[adapter ? 'upgrades' : 'warning']} width={32} />
        <p>
          <strong>{adapterName}</strong>
          <br />
          {adapter ? ui.adapterOk : ui.adapterMissing}
        </p>
      </div>
      <ul className="p-upgrades">
        {UPGRADES.map(({ id, kind }) => {
          const { name, note } = upgrades[id]
          const active = on.includes(id)
          const toggle = active ? ui.deactivate : ui.activate
          return (
            <li key={id}>
              <div>
                <strong>{name}</strong>
                <span>{note}</span>
              </div>
              {kind === 'adapter' && (
                <button
                  type="button"
                  className="p-btn"
                  aria-label={ui.on(toggle, name)}
                  onClick={() => {
                    if (!adapter) return showAlert('noAdapter')
                    setOn(
                      active ? on.filter((other) => other !== id) : [...on, id],
                    )
                  }}
                >
                  {toggle}
                </button>
              )}
              {kind === 'stubborn' && (
                <button
                  type="button"
                  className="p-btn"
                  aria-label={ui.on(ui.deactivate, name)}
                  onClick={() => {
                    showAlert(armsExcuse(excuses + 1))
                    setExcuses(excuses + 1)
                  }}
                >
                  {ui.deactivate}
                </button>
              )}
              {kind === 'expired' && (
                <button
                  type="button"
                  className="p-btn"
                  aria-label={ui.on(ui.renew, name)}
                  onClick={() => showAlert('duende')}
                >
                  {ui.renew}
                </button>
              )}
            </li>
          )
        })}
        {adapter && (
          <li className="p-upgrades__death">
            <PixelArt rows={ICONS.death} width={32} />
            <div>
              <strong>{death.name}</strong>
              <span>{death.note}</span>
            </div>
            <button
              type="button"
              className="p-btn"
              aria-label={ui.on(ui.apply, death.name)}
              onClick={() => showAlert('death1')}
            >
              {ui.apply}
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
  const { dying, dyingDone, titles, ui } = useCopy()
  const [step, setStep] = useState(0)
  const done = step >= dying.length

  useEffect(() => {
    if (done) return
    const timer = setTimeout(() => setStep(step + 1), STEP_MS)
    return () => clearTimeout(timer)
  }, [step, done])

  return (
    <div className="p-dying">
      <PixelArt rows={ICONS.death} width={48} />
      <p role="status">{done ? dyingDone : dying[step]}</p>
      <div
        className="p-progress"
        role="progressbar"
        aria-label={titles.dying}
        aria-valuemin={0}
        aria-valuemax={dying.length}
        aria-valuenow={step}
      >
        {dying.map((line, i) => (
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
          {ui.next}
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
  const { ui } = useCopy()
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
        <p>{ui.diaryOwner}</p>
        <label>
          {ui.username}
          <input {...quiet} />
        </label>
        <label>
          {ui.password}
          <input {...quiet} className="p-masked" />
        </label>
        <div className="p-buttons">
          <button type="submit" className="p-btn p-btn--main">
            {ui.logIn}
          </button>
        </div>
        <p className="p-fine">{ui.notStored}</p>
      </div>
    </form>
  )
}

/* ----- Papelera ---------------------------------------------------------- */

export function Bin({ dispatch }: { dispatch: Send }) {
  const { death, ui } = useCopy()
  const restore = () => dispatch({ type: 'restoreDeath' })
  return (
    <>
      <div className="p-tools">
        <button type="button" className="p-btn" onClick={restore}>
          {ui.restore}
        </button>
        <button
          type="button"
          className="p-btn"
          onClick={openIt(dispatch, { app: 'alert', alert: 'binUndeletable' })}
        >
          {ui.emptyBin}
        </button>
      </div>
      <Icons items={[{ label: death.name, icon: 'death', onOpen: restore }]} />
      <p className="p-status">{ui.count(1)}</p>
    </>
  )
}

/* ----- Administrador de tareas (Manu) ------------------------------------ */

const FULL = 99

export function Tasks({ dispatch }: { dispatch: Send }) {
  const { tasks, ui } = useCopy()
  const [tab, setTab] = useState<'procesos' | 'rendimiento'>('procesos')
  const [selected, setSelected] = useState(TASKS[0])
  const [ended, setEnded] = useState<TaskId[]>([])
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
    if (selected === 'sadness') {
      setSadness(4)
      dispatch({ type: 'open', content: { app: 'alert', alert: 'sadness' } })
    } else if (selected === 'dontSweatIt') {
      dispatch({
        type: 'open',
        content: { app: 'alert', alert: 'notResponding' },
      })
    } else {
      setEnded([...ended, selected])
      setSelected(TASKS[0])
    }
  }

  return (
    <>
      <div className="p-tools" role="group" aria-label={ui.view}>
        <button
          type="button"
          className="p-btn"
          aria-pressed={tab === 'procesos'}
          onClick={() => setTab('procesos')}
        >
          {ui.processes}
        </button>
        <button
          type="button"
          className="p-btn"
          aria-pressed={tab === 'rendimiento'}
          onClick={() => setTab('rendimiento')}
        >
          {ui.performance}
        </button>
      </div>
      {tab === 'procesos' ? (
        <>
          <fieldset className="p-tasks">
            <legend className="visually-hidden">
              {ui.processesOf(USERS.manu.name)}
            </legend>
            {TASKS.filter((t) => !ended.includes(t)).map((t) => (
              <label key={t}>
                <input
                  type="radio"
                  name="portones-task"
                  checked={selected === t}
                  onChange={() => setSelected(t)}
                />
                <span>{tasks[t].name}</span>
                <span>{tasks[t].cpu || ui.percent(sadness)}</span>
                <span>{tasks[t].time}</span>
              </label>
            ))}
          </fieldset>
          <div className="p-buttons p-buttons--end">
            <button type="button" className="p-btn" onClick={endTask}>
              {ui.endTask}
            </button>
          </div>
        </>
      ) : (
        <div className="p-perf">
          <svg viewBox="0 0 200 60" aria-hidden="true" focusable="false">
            <path d="M0 20H200M0 40H200M40 0V60M80 0V60M120 0V60M160 0V60" />
            <path className="p-perf__line" d="M0 57H200" />
          </svg>
          <p>{ui.performanceNow}</p>
          <p>{ui.notPerformative}</p>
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
  const { ui } = useCopy()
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
            <small>{user === current ? ui.loggedIn : ui.noPassword}</small>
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
  const { icon, actions } = ALERTS[alert]
  const { text, buttons } = useCopy().alerts[alert]
  const lines: ReactNode[] = text.map((line) => <p key={line}>{line}</p>)
  return (
    <div className="p-alert">
      <PixelArt rows={ICONS[icon]} width={48} />
      <div role="alert">{lines}</div>
      <div className="p-buttons">
        {buttons.map((label, i) => (
          <button
            key={i}
            type="button"
            className={`p-btn ${i === 0 ? 'p-btn--main' : ''}`}
            onClick={() => {
              dispatch({ type: 'close', id })
              const action = actions?.[i]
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
