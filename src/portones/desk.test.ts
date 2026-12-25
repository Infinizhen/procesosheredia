import { describe, it, expect } from 'vitest'
import {
  type Action,
  type Desk,
  activeWindow,
  armsExcuse,
  createDesk,
  deskReducer,
  diaryAnswer,
} from './desk'

const run = (desk: Desk, ...actions: Action[]) =>
  actions.reduce(deskReducer, desk)
const empty = (adapter = false) =>
  run(createDesk({ adapter }), { type: 'close', id: 1 })
const alerts = (d: Desk) =>
  d.windows.flatMap((w) => (w.content.app === 'alert' ? w.content.alert : []))

describe('windows', () => {
  it('greets on boot', () => {
    expect(alerts(createDesk())).toEqual(['welcome'])
  })

  it('opens each thing once and brings it to the front the second time', () => {
    const d = run(
      empty(),
      { type: 'open', content: { app: 'bin' } },
      { type: 'open', content: { app: 'upgrades' } },
      { type: 'open', content: { app: 'bin' } },
    )
    expect(d.windows).toHaveLength(2)
    expect(activeWindow(d)?.content.app).toBe('bin')
  })

  it('hands focus to the next window when the top one is minimized', () => {
    let d = run(
      empty(),
      { type: 'open', content: { app: 'bin' } },
      { type: 'open', content: { app: 'upgrades' } },
    )
    const top = activeWindow(d)!
    d = run(d, { type: 'minimize', id: top.id })
    expect(activeWindow(d)?.content.app).toBe('bin')
    d = run(d, { type: 'focus', id: top.id })
    expect(activeWindow(d)?.content.app).toBe('upgrades')
  })

  it('navigates folders inside the same window', () => {
    let d = run(empty(), {
      type: 'open',
      content: { app: 'folder', folder: 'proyectos' },
    })
    d = run(d, { type: 'navigate', id: d.windows[0].id, folder: 'disco' })
    expect(d.windows).toHaveLength(1)
    expect(d.windows[0].content).toEqual({ app: 'folder', folder: 'disco' })
  })

  it('closing the memories pop-up opens another one, but only once', () => {
    const popup: Action = {
      type: 'open',
      content: { app: 'popup', again: false },
    }
    let d = run(empty(), popup)
    d = run(d, { type: 'close', id: d.windows[0].id })
    expect(d.windows.map((w) => w.content)).toEqual([
      { app: 'popup', again: true },
    ])
    d = run(d, { type: 'close', id: d.windows[0].id })
    expect(d.windows).toHaveLength(0)
    d = run(d, popup)
    d = run(d, { type: 'close', id: d.windows[0].id })
    expect(d.windows).toHaveLength(0)
  })

  it('switching user takes a moment and leaves a clean desktop', () => {
    let d = run(
      empty(),
      { type: 'open', content: { app: 'bin' } },
      { type: 'switchUser', user: 'manu' },
    )
    expect(d).toMatchObject({ user: 'antonio', arriving: 'manu' })
    d = run(d, { type: 'arrive' })
    expect(d).toMatchObject({ user: 'manu', arriving: null, windows: [] })
    expect(run(d, { type: 'arrive' })).toBe(d)
  })
})

describe('the plot', () => {
  it('without the adapter there is no death and no off switch', () => {
    expect(alerts(run(empty(), { type: 'askShutDown' }))).toEqual(['noDeath'])
    expect(alerts(run(empty(), { type: 'restoreDeath' }))).toEqual([
      'deathNeedsAdapter',
    ])
    expect(run(empty(), { type: 'die' }).ending).toBe(false)
  })

  it('winning the game closes it and hands over the adapter', () => {
    const d = run(
      empty(),
      { type: 'open', content: { app: 'game' } },
      { type: 'findAdapter' },
    )
    expect(d.adapter).toBe(true)
    expect(d.windows.map((w) => w.content)).toEqual([
      { app: 'alert', alert: 'adapterFound' },
    ])
  })

  it('with the adapter everything points to the upgrade manager, and you can die', () => {
    const d = empty(true)
    expect(alerts(run(d, { type: 'askShutDown' }))).toEqual(['deathReady'])
    expect(alerts(run(d, { type: 'restoreDeath' }))).toEqual(['deathReady'])
    expect(run(d, { type: 'die' }).ending).toBe(true)
  })
})

describe('the diary', () => {
  it('gives a hint on the second try and never lets anyone in', () => {
    expect([1, 2, 3, 4, 5, 6, 7].map(diaryAnswer)).toEqual([
      'diary1',
      'diary2',
      'diary3',
      'diary4',
      'diary6',
      'diary4',
      'diary6',
    ])
  })
})

describe('the guitar arms', () => {
  it('always find another excuse', () => {
    const excuses = [1, 2, 3, 4, 5].map(armsExcuse)
    expect(new Set(excuses.slice(0, 4)).size).toBe(4)
    expect(excuses[4]).toBe(excuses[0])
  })
})
