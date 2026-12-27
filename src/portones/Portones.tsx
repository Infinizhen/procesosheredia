import { type ReactNode, useEffect, useReducer, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import {
  DEFAULT_LOCALE,
  LOCALES,
  type LocaleCode,
  isLocale,
} from '../i18n/locales'
import { ARTIST_NAME } from '../lib/seo'
import {
  type Content,
  type FolderId,
  type Win,
  activeWindow,
  createDesk,
  deskReducer,
} from './desk'
import {
  ALERTS,
  COPY,
  type Copy,
  CopyContext,
  OS_NAME,
  PHOTO_FOLDERS,
  USERS,
  photoText,
  useCopy,
} from './copy'
import { ICONS, type IconName } from './pixels'
import { photoById } from './photos'
import {
  Alert,
  Bin,
  CreatureNotes,
  Diary,
  Dying,
  Folder,
  Lyrics,
  Memories,
  PhotoView,
  Photos,
  Popup,
  Prompt,
  Tasks,
  Upgrades,
  Users,
} from './apps'
import { trackFile } from './album'
import DeskIcon from './DeskIcon'
import End from './End'
import Game from './Game'
import PixelArt from './PixelArt'
import Sky from './Sky'
import Window from './Window'
import './portones.css'

interface Frame {
  title: string
  icon: IconName
  width: number
  /** Pictures only: how tall they are, so the window can make room. */
  height?: number
  small?: boolean
}

const FOLDER_ICONS: Partial<Record<FolderId, IconName>> = {
  paquita: 'paquita',
  fotos: 'photos',
}

/** Title, icon and size of the window each kind of content lives in. */
function frame(content: Content, copy: Copy): Frame {
  const { alerts, folders, titles } = copy
  switch (content.app) {
    case 'folder':
      return {
        title: folders[content.folder],
        icon: FOLDER_ICONS[content.folder] ?? 'folder',
        width: PHOTO_FOLDERS.includes(content.folder) ? 592 : 460,
      }
    case 'prompt':
      return { title: 'prompt.txt', icon: 'note', width: 440 }
    case 'notes':
      return { title: titles.notes, icon: 'note', width: 520 }
    case 'lyrics':
      return { title: trackFile(content.track), icon: 'note', width: 520 }
    case 'photos':
      return { title: titles.photos, icon: 'photos', width: 592 }
    case 'photo': {
      const { width, height } = photoById(content.photo)
      const title = photoText(copy, content.photo).name
      return { title, icon: 'photos', width, height }
    }
    case 'memories':
      return { title: titles.memories, icon: 'memories', width: 480 }
    case 'popup':
      return {
        title: content.again ? titles.popupAgain : titles.popup,
        icon: 'memories',
        width: 640,
        small: true,
      }
    case 'upgrades':
      return { title: titles.upgrades, icon: 'upgrades', width: 500 }
    case 'diary':
      return { title: titles.diary, icon: 'diary', width: 400 }
    case 'bin':
      return { title: titles.bin, icon: 'bin', width: 400 }
    case 'tasks':
      return { title: titles.tasks, icon: 'tasks', width: 460 }
    case 'game':
      return { title: 'cortijo.exe', icon: 'game', width: 592 }
    case 'dying':
      return {
        title: titles.dying,
        icon: 'death',
        width: 400,
        small: true,
      }
    case 'users':
      return { title: titles.users, icon: 'door', width: 360, small: true }
    case 'alert':
      return {
        title: alerts[content.alert].title,
        icon: ALERTS[content.alert].icon,
        width: 400,
        small: true,
      }
  }
}

/**
 * The cortijo's clock: the visitor's time, some two thousand years later. Once
 * the god of time loses his adapter, it stops.
 */
function Clock({ stopped }: { stopped: boolean }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    if (stopped) return
    const timer = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(timer)
  }, [stopped])
  const two = (n: number) => String(n).padStart(2, '0')
  return (
    <p className="p-clock">
      {two(now.getHours())}:{two(now.getMinutes())}
      <span>
        {two(now.getDate())}/{two(now.getMonth() + 1)}/4095
      </span>
    </p>
  )
}

/** How long the "switching user" screen stays, CRT collapse included. */
const SWITCH_MS = 2200

/** `?adaptador` skips the game to try the ending (dev server only). */
const startsWithAdapter = () =>
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).has('adaptador')

function Desktop({ lang }: { lang: LocaleCode }) {
  const copy = useCopy()
  const { folders, switching, titles, ui } = copy
  const [desk, dispatch] = useReducer(deskReducer, null, () =>
    createDesk({ adapter: startsWithAdapter() }),
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const startRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const deskRef = useRef<HTMLElement>(null)
  const homeUrl = `/${lang}/releases/glutamato-el-mono-sodico`
  const top = activeWindow(desk)

  useEffect(() => {
    document.documentElement.lang = LOCALES[lang].htmlLang
  }, [lang])

  useEffect(() => {
    if (!desk.arriving) return
    const timer = setTimeout(() => dispatch({ type: 'arrive' }), SWITCH_MS)
    return () => clearTimeout(timer)
  }, [desk.arriving])

  // The new desktop replaces whatever had the focus: start from its top.
  useEffect(() => {
    if (desk.switches) deskRef.current?.focus({ preventScroll: true })
  }, [desk.switches])

  useEffect(() => {
    if (!menuOpen) return
    menuRef.current?.querySelector<HTMLElement>('button, a')?.focus()
    const close = (e: PointerEvent) => {
      const target = e.target as Node
      if (menuRef.current?.contains(target)) return
      if (startRef.current?.contains(target)) return
      setMenuOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [menuOpen])

  const open = (content: Content) => () => dispatch({ type: 'open', content })
  const fromMenu = (run: () => void) => () => {
    setMenuOpen(false)
    run()
  }

  const projects = open({ app: 'folder', folder: 'proyectos' })
  const icons: { label: string; icon: IconName; onOpen: () => void }[] =
    desk.user === 'manu'
      ? [
          {
            label: titles.tasks,
            icon: 'tasks',
            onOpen: open({ app: 'tasks' }),
          },
          {
            label: titles.photos,
            icon: 'photos',
            onOpen: open({ app: 'photos' }),
          },
        ]
      : [
          { label: folders.proyectos, icon: 'folder', onOpen: projects },
          {
            label: titles.photos,
            icon: 'photos',
            onOpen: open({ app: 'folder', folder: 'fotos' }),
          },
          {
            label: titles.memories,
            icon: 'memories',
            onOpen: open({ app: 'memories' }),
          },
          {
            label: titles.upgrades,
            icon: 'upgrades',
            onOpen: open({ app: 'upgrades' }),
          },
          {
            label: folders.paquita,
            icon: 'paquita',
            onOpen: open({ app: 'folder', folder: 'paquita' }),
          },
          {
            label: 'cortijo.exe',
            icon: 'game',
            onOpen: open({ app: 'game' }),
          },
          {
            label: titles.bin,
            icon: 'binFull',
            onOpen: open({ app: 'bin' }),
          },
        ]
  function content(win: Win): ReactNode {
    const c = win.content
    switch (c.app) {
      case 'folder':
        return <Folder id={win.id} folder={c.folder} dispatch={dispatch} />
      case 'prompt':
        return <Prompt />
      case 'notes':
        return <CreatureNotes />
      case 'lyrics':
        return <Lyrics track={c.track} />
      case 'photos':
        return <Photos dispatch={dispatch} />
      case 'photo':
        return <PhotoView photo={c.photo} active={win.id === top?.id} />
      case 'memories':
        return <Memories dispatch={dispatch} />
      case 'popup':
        return (
          <Popup
            again={c.again}
            active={win.id === top?.id}
            onClose={() => dispatch({ type: 'close', id: win.id })}
          />
        )
      case 'upgrades':
        return <Upgrades adapter={desk.adapter} dispatch={dispatch} />
      case 'diary':
        return <Diary dispatch={dispatch} />
      case 'bin':
        return <Bin dispatch={dispatch} />
      case 'dying':
        return <Dying dispatch={dispatch} />
      case 'game':
        return (
          <Game
            active={win.id === top?.id}
            onWin={() => dispatch({ type: 'findAdapter' })}
          />
        )
      case 'tasks':
        return <Tasks dispatch={dispatch} />
      case 'users':
        return (
          <Users
            current={desk.user}
            onPick={(user) =>
              dispatch(
                user === desk.user
                  ? { type: 'close', id: win.id }
                  : { type: 'switchUser', user },
              )
            }
          />
        )
      case 'alert':
        return <Alert id={win.id} alert={c.alert} dispatch={dispatch} />
    }
  }

  return (
    <div className="portones-tube">
      {desk.arriving && (
        <div className="p-switch" role="status">
          {switching[desk.arriving].map((line) => (
            <p key={line}>{line}</p>
          ))}
          <span className="p-switch__bar" aria-hidden="true" />
        </div>
      )}
      {desk.ending && <End to={homeUrl} />}
      <div
        key={desk.switches}
        className={[
          `portones portones--${desk.user}`,
          desk.arriving ? 'is-leaving' : '',
          !desk.arriving && desk.switches ? 'is-arriving' : '',
        ].join(' ')}
        inert={desk.arriving !== null || desk.ending}
      >
        {desk.user === 'antonio' && <Sky stopped={desk.adapter} />}
        <main className="p-desk" ref={deskRef} tabIndex={-1}>
          <h1 className="visually-hidden">
            {OS_NAME}: {ui.heading(USERS[desk.user].name)}
          </h1>
          <ul className="p-icons">
            {icons.map((item) => (
              <li key={item.label}>
                <DeskIcon label={item.label} onOpen={item.onOpen}>
                  <PixelArt rows={ICONS[item.icon]} width={48} />
                </DeskIcon>
              </li>
            ))}
          </ul>
          {desk.windows.map((win) => (
            <Window
              key={win.id}
              win={win}
              active={win.id === top?.id}
              dispatch={dispatch}
              {...frame(win.content, copy)}
            >
              {content(win)}
            </Window>
          ))}
        </main>

        {menuOpen && (
          <div
            className="p-menu"
            id="portones-menu"
            ref={menuRef}
            onKeyDown={(e) => {
              if (e.key !== 'Escape') return
              setMenuOpen(false)
              startRef.current?.focus()
            }}
          >
            <p className="p-menu__brand" aria-hidden="true">
              {OS_NAME}
            </p>
            <ul>
              {desk.user === 'antonio' && (
                <>
                  <li>
                    <button type="button" onClick={fromMenu(projects)}>
                      <PixelArt rows={ICONS.folder} width={24} />
                      {folders.proyectos}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={fromMenu(open({ app: 'upgrades' }))}
                    >
                      <PixelArt rows={ICONS.upgrades} width={24} />
                      {titles.upgrades}
                    </button>
                  </li>
                </>
              )}
              <li className="p-menu__rule">
                <Link to={homeUrl}>
                  <PixelArt rows={ICONS.photos} width={24} />
                  {ui.backToAlbum}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={fromMenu(open({ app: 'users' }))}
                >
                  <PixelArt rows={ICONS[USERS[desk.user].icon]} width={24} />
                  {titles.users}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={fromMenu(() => dispatch({ type: 'askShutDown' }))}
                >
                  <PixelArt rows={ICONS.door} width={24} />
                  {ui.shutDown}
                </button>
              </li>
            </ul>
          </div>
        )}

        <footer className="p-bar">
          <button
            type="button"
            ref={startRef}
            className="p-start"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? 'portones-menu' : undefined}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <PixelArt rows={ICONS.door} width={24} />
            {ui.start}
          </button>
          <ul className="p-bar__wins" aria-label={ui.openWindows}>
            {desk.windows.map((win) => {
              const { title, icon } = frame(win.content, copy)
              const isTop = win.id === top?.id
              return (
                <li key={win.id}>
                  <button
                    type="button"
                    aria-pressed={isTop}
                    onClick={() =>
                      dispatch({
                        type: isTop ? 'minimize' : 'focus',
                        id: win.id,
                      })
                    }
                  >
                    <PixelArt rows={ICONS[icon]} width={16} />
                    <span>{title}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          <Clock stopped={desk.adapter} />
        </footer>
      </div>
    </div>
  )
}

/**
 * "Portones 4095" — the album as a computer: a retro-futurist desktop from a
 * cortijo two thousand years away. Full screen, outside the site's frame, and
 * noindex like the garden. State lives in desk.ts; the words, in copy.*.ts.
 */
export default function Portones() {
  const { lang } = useParams()
  if (!isLocale(lang)) {
    return <Navigate to={`/${DEFAULT_LOCALE}/portones`} replace />
  }
  return (
    <>
      <Seo title={`${OS_NAME} — ${ARTIST_NAME}`} noindex />
      <CopyContext value={COPY[lang]}>
        <Desktop lang={lang} />
      </CopyContext>
    </>
  )
}
