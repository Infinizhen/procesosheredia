import { createContext, useContext } from 'react'
import type { LocaleCode } from '../i18n/locales'
import type { Action, AlertId, FolderId, UserId } from './desk'
import type { IconName, MemoryName } from './pixels'
import { en } from './copy.en'
import { es } from './copy.es'
import { ja } from './copy.ja'

/**
 * What Portones 4095 says, whatever the language: this file holds the shape of
 * the text and everything that doesn't change with it (icons, what the buttons
 * do). The words live in copy.es.ts — the original — and in copy.en.ts and
 * copy.ja.ts, where the jokes are rewritten rather than translated.
 */

export const OS_NAME = 'Portones 4095'

export const USERS: Record<UserId, { name: string; icon: IconName }> = {
  antonio: { name: 'Antonio', icon: 'antonio' },
  manu: { name: 'Manu', icon: 'manu' },
}

export const FOLDER_PARENT: Record<FolderId, FolderId | null> = {
  proyectos: null,
  disco: 'proyectos',
  letras: 'disco',
  paquita: null,
}

export const MEMORY_ORDER: MemoryName[] = [
  'olivos',
  'jilguero',
  'venta',
  'abuelo',
  'cara',
  'jazmin',
]

export type UpgradeId = 'sensors' | 'arms' | 'valves' | 'memory' | 'duende'

/** `adapter` needs the adapter; `stubborn` is on and won't switch off. */
export const UPGRADES: {
  id: UpgradeId
  kind: 'adapter' | 'locked' | 'stubborn' | 'expired'
}[] = [
  { id: 'sensors', kind: 'locked' },
  { id: 'arms', kind: 'stubborn' },
  { id: 'valves', kind: 'adapter' },
  { id: 'memory', kind: 'adapter' },
  { id: 'duende', kind: 'expired' },
]

export type TaskId = 'sadness' | 'dontSweatIt' | 'fringe' | 'valves'
export const TASKS: TaskId[] = ['sadness', 'dontSweatIt', 'fringe', 'valves']

export interface AlertText {
  title: string
  text: string[]
  /** One label per button. */
  buttons: string[]
}

export interface Copy {
  /** "Aceptar": also what the tests press the most. */
  ok: string
  adapter: string
  folders: Record<FolderId, string>
  /** The artist's own text, typos included. Do not "fix" it. */
  prompt: string
  instrumental: string
  alerts: Record<AlertId, AlertText>
  /** The screen between one user and the next. */
  switching: Record<UserId, string[]>
  memories: Record<MemoryName, string>
  upgrades: Record<UpgradeId, { name: string; note: string }>
  /** Only offered once the adapter is plugged in. */
  death: { name: string; note: string }
  /** What the progress bar says while death is being applied. */
  dying: string[]
  dyingDone: string
  tasks: Record<TaskId, { name: string; cpu: string; time: string }>
  /** Window titles; icons with the same name use them too. */
  titles: {
    photos: string
    memories: string
    popup: string
    popupAgain: string
    upgrades: string
    diary: string
    bin: string
    tasks: string
    dying: string
    users: string
  }
  ui: {
    heading: (user: string) => string
    start: string
    openWindows: string
    backToAlbum: string
    shutDown: string
    minimize: (title: string) => string
    maximize: (title: string) => string
    restoreSize: (title: string) => string
    close: (title: string) => string
    upTo: (folder: string) => string
    count: (n: number) => string
    percent: (n: number) => string
    plan: string
    activate: string
    deactivate: string
    renew: string
    apply: string
    /** An action on one item, for screen readers. */
    on: (action: string, item: string) => string
    adapterOk: string
    adapterMissing: string
    next: string
    diaryOwner: string
    username: string
    password: string
    logIn: string
    notStored: string
    restore: string
    emptyBin: string
    view: string
    processes: string
    performance: string
    processesOf: (user: string) => string
    endTask: string
    performanceNow: string
    notPerformative: string
    loggedIn: string
    noPassword: string
    thanks: string
  }
  popup: {
    shout: string
    text: string
    shoutAgain: string
    textAgain: string
    print: string
    no: string
    noAgain: string
  }
  coupon: {
    label: string
    cut: string
    title: [string, string]
    subtitle: string
    stamp: string
    stampNote: string
    yes: string
    claims: [what: string, price: string][]
    fields: string[]
    installed: string
    parts: string[]
    sendTo: string
    address: [string, string]
    signature: string
    smallPrint: string
    number: string
    credit: [string, string]
  }
  game: {
    verse: string
    time: string
    bones: string
    sound: string
    jump: string
    /** What the jump key does once you are at the top. */
    other: string
    otherHint: string
    label: string
    loop: string
    intro: string
    clocks: string
    keys: string
    start: string
    wonTitle: string
    result: (verses: number, time: string) => string
    won: string
    unplug: string
    left: string
    right: string
  }
}

const openAlert = (alert: AlertId): Action => ({
  type: 'open',
  content: { app: 'alert', alert },
})
const openUpgrades: Action = { type: 'open', content: { app: 'upgrades' } }

/**
 * The icon of each alert and what its buttons do, in order. Every button closes
 * the alert; some do something else on top.
 */
export const ALERTS: Record<
  AlertId,
  { icon: IconName; actions?: (Action | null)[] }
> = {
  welcome: { icon: 'tip' },
  photosDenied: { icon: 'error' },
  noAdapter: { icon: 'warning', actions: [null, openAlert('shop')] },
  shop: { icon: 'upgrades' },
  duende: { icon: 'warning' },
  deathNeedsAdapter: { icon: 'error' },
  deathReady: { icon: 'death', actions: [openUpgrades, null] },
  adapterFound: { icon: 'upgrades', actions: [openUpgrades, null] },
  // Retention dialogs, as in "are you sure you want to unsubscribe?": the
  // company won't let go of a customer. Keep the joke on the company.
  death1: { icon: 'warning', actions: [null, openAlert('death2')] },
  death2: { icon: 'tip', actions: [null, openAlert('death3')] },
  death3: {
    icon: 'death',
    actions: [null, { type: 'open', content: { app: 'dying' } }],
  },
  binUndeletable: { icon: 'warning' },
  noDeath: { icon: 'error', actions: [null, openAlert('claim')] },
  claim: { icon: 'note' },
  sadness: { icon: 'warning' },
  notResponding: { icon: 'warning' },
  diary1: { icon: 'error' },
  diary2: { icon: 'error' },
  diary3: { icon: 'error' },
  // Whichever "OK" you press, she says it again.
  diary4: {
    icon: 'diary',
    actions: [openAlert('diary5'), openAlert('diary5')],
  },
  diary5: { icon: 'diary' },
  diary6: { icon: 'diary' },
  arms1: { icon: 'warning' },
  arms2: { icon: 'warning' },
  arms3: { icon: 'warning' },
  arms4: { icon: 'error' },
}

export const COPY: Record<LocaleCode, Copy> = { es, en, ja }

export const CopyContext = createContext<Copy>(es)

/** The words of the desktop in the visitor's language. */
export const useCopy = () => useContext(CopyContext)
