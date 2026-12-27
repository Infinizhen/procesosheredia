/**
 * Portones 4095 — the fake operating system behind "Glutamato, el mono sódico".
 * Pure state: open windows, who is logged in and the one plot thread. Nobody can
 * die here, so nothing can be shut down. The god of time has the adapter plugged
 * into his clock; win it in the game and the upgrade manager offers one more
 * option: death. Applying it is finishing the game. No DOM, no storage: a reload
 * is a reboot.
 */

import type { PhotoId } from './photos'

export type UserId = 'antonio' | 'manu'
export type FolderId =
  | 'proyectos'
  | 'disco'
  | 'letras'
  | 'criatura'
  | 'paquita'
  | 'fotos'
  | 'casting'

export type AlertId =
  | 'welcome'
  | 'noAdapter'
  | 'shop'
  | 'duende'
  | 'deathNeedsAdapter'
  | 'deathReady'
  | 'adapterFound'
  | 'death1'
  | 'death2'
  | 'death3'
  | 'binUndeletable'
  | 'noDeath'
  | 'claim'
  | 'sadness'
  | 'notResponding'
  | 'diary1'
  | 'diary2'
  | 'diary3'
  | 'diary4'
  | 'diary5'
  | 'diary6'
  | 'arms1'
  | 'arms2'
  | 'arms3'
  | 'arms4'

/** What a window shows. Two windows never share the same content. */
export type Content =
  | { app: 'folder'; folder: FolderId }
  | { app: 'prompt' }
  | { app: 'notes' }
  | { app: 'lyrics'; track: number }
  | { app: 'photos' }
  | { app: 'photo'; photo: PhotoId }
  | { app: 'memories' }
  | { app: 'popup'; again: boolean }
  | { app: 'upgrades' }
  | { app: 'diary' }
  | { app: 'bin' }
  | { app: 'tasks' }
  | { app: 'users' }
  | { app: 'game' }
  | { app: 'dying' }
  | { app: 'alert'; alert: AlertId }

export interface Win {
  id: number
  content: Content
  /** Position in px from the desktop's top-left corner. */
  x: number
  y: number
  /** Stacking order; the highest visible one is the active window. */
  z: number
  minimized: boolean
  maximized: boolean
  /** Dragged by hand; until then alerts and pop-ups stay centred. */
  moved: boolean
}

export interface Desk {
  user: UserId
  /** Who is logging in while the "switching user" screen is up. */
  arriving: UserId | null
  /** How many times the user has been switched. */
  switches: number
  /** Death has been applied: roll the ending. */
  ending: boolean
  /** Found the "adaptador de cargado ortopédico-universal"? */
  adapter: boolean
  /** The second memories pop-up has already nagged. */
  nagged: boolean
  windows: Win[]
  nextId: number
}

export type Action =
  | { type: 'open'; content: Content }
  | { type: 'close'; id: number }
  | { type: 'focus'; id: number }
  | { type: 'move'; id: number; x: number; y: number }
  | { type: 'minimize'; id: number }
  | { type: 'toggleMaximize'; id: number }
  | { type: 'navigate'; id: number; folder: FolderId }
  | { type: 'switchUser'; user: UserId }
  | { type: 'arrive' }
  | { type: 'findAdapter' }
  | { type: 'restoreDeath' }
  | { type: 'askShutDown' }
  | { type: 'die' }

export function createDesk({ adapter = false } = {}): Desk {
  const desk: Desk = {
    user: 'antonio',
    arriving: null,
    switches: 0,
    ending: false,
    adapter,
    nagged: false,
    windows: [],
    nextId: 1,
  }
  return open(desk, { app: 'alert', alert: 'welcome' })
}

const topZ = (d: Desk) => d.windows.reduce((z, w) => Math.max(z, w.z), 0)

/** The visible window on top, if any. */
export function activeWindow(d: Desk): Win | undefined {
  return d.windows
    .filter((w) => !w.minimized)
    .reduce<Win | undefined>((a, w) => (!a || w.z > a.z ? w : a), undefined)
}

const same = (a: Content, b: Content) => JSON.stringify(a) === JSON.stringify(b)

const patch = (d: Desk, id: number, change: Partial<Win>): Desk => ({
  ...d,
  windows: d.windows.map((w) => (w.id === id ? { ...w, ...change } : w)),
})

function focus(d: Desk, id: number): Desk {
  if (activeWindow(d)?.id === id) return d
  return patch(d, id, { z: topZ(d) + 1, minimized: false })
}

function open(d: Desk, content: Content): Desk {
  const existing = d.windows.find((w) => same(w.content, content))
  if (existing) return focus(d, existing.id)
  // Cascade, so a new window never lands exactly on the previous one.
  const step = (d.nextId - 1) % 6
  const win: Win = {
    id: d.nextId,
    content,
    x: 132 + step * 28,
    y: 24 + step * 28,
    z: topZ(d) + 1,
    minimized: false,
    maximized: false,
    moved: false,
  }
  return { ...d, windows: [...d.windows, win], nextId: d.nextId + 1 }
}

const alert = (d: Desk, id: AlertId) => open(d, { app: 'alert', alert: id })

function close(d: Desk, id: number): Desk {
  const closing = d.windows.find((w) => w.id === id)
  const rest = { ...d, windows: d.windows.filter((w) => w.id !== id) }
  // It's 2002: closing the pop-up opens another one. Once — it's a joke, not a trap.
  if (closing?.content.app === 'popup' && !d.nagged) {
    return open({ ...rest, nagged: true }, { app: 'popup', again: true })
  }
  return rest
}

export function deskReducer(d: Desk, action: Action): Desk {
  switch (action.type) {
    case 'open':
      return open(d, action.content)
    case 'close':
      return close(d, action.id)
    case 'focus':
      return focus(d, action.id)
    case 'move':
      return patch(d, action.id, { x: action.x, y: action.y, moved: true })
    case 'minimize':
      return patch(d, action.id, { minimized: true })
    case 'toggleMaximize': {
      const win = d.windows.find((w) => w.id === action.id)
      return patch(d, action.id, { maximized: !win?.maximized })
    }
    case 'navigate':
      return patch(d, action.id, {
        content: { app: 'folder', folder: action.folder },
      })
    case 'switchUser':
      return { ...d, arriving: action.user }
    case 'arrive':
      if (!d.arriving) return d
      return {
        ...d,
        user: d.arriving,
        arriving: null,
        switches: d.switches + 1,
        windows: [],
      }
    case 'findAdapter':
      return alert(
        {
          ...d,
          adapter: true,
          windows: d.windows.filter((w) => w.content.app !== 'game'),
        },
        'adapterFound',
      )
    case 'restoreDeath':
      return alert(d, d.adapter ? 'deathReady' : 'deathNeedsAdapter')
    case 'askShutDown':
      return alert(d, d.adapter ? 'deathReady' : 'noDeath')
    case 'die':
      return d.adapter ? { ...d, ending: true } : alert(d, 'noDeath')
  }
}

/** Which answer the diary's login gives on the nth failed try (1-based). */
export function diaryAnswer(attempt: number): AlertId {
  if (attempt <= 1) return 'diary1'
  if (attempt === 2) return 'diary2'
  if (attempt === 3) return 'diary3'
  // From here on she argues with herself, forever. (diary5 answers diary4.)
  return attempt % 2 === 0 ? 'diary4' : 'diary6'
}

const ARMS = ['arms1', 'arms2', 'arms3', 'arms4'] as const

/** Why the guitar arms won't switch off this time (1-based). Never the same twice. */
export function armsExcuse(attempt: number): AlertId {
  return ARMS[(attempt - 1) % ARMS.length]
}
