import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Game from './Game'

// Start the climb one hop away from the top; cortijo.test.ts covers the climb.
vi.mock('./cortijo', async (original) => {
  const real = await original<typeof import('./cortijo')>()
  return {
    ...real,
    createGame: () =>
      Object.assign(real.createGame(), { x: 96, y: 724, grounded: false }),
  }
})

/** The game runs in real time: leave room for a busy machine. */
const SLOW = { timeout: 8000 }
vi.setConfig({ testTimeout: 20_000 })

describe('the end of cortijo.exe', () => {
  it('up there, the jump key does the other thing, time stops and you unplug the adapter', async () => {
    const onWin = vi.fn()
    const user = userEvent.setup()
    render(<Game active onWin={onWin} />)
    await user.click(screen.getByRole('button', { name: 'Subir al cortijo' }))
    expect(
      await screen.findByText('Espacio: cagar', {}, SLOW),
    ).toBeInTheDocument()

    // A tap shorter than a frame must count too.
    const stage = screen.getByRole('application')
    fireEvent.keyDown(stage, { code: 'Space' })
    fireEvent.keyUp(stage, { code: 'Space' })
    expect(
      await screen.findByText('El tiempo se ha parado', {}, SLOW),
    ).toBeVisible()
    expect(screen.getByText(/^Versos: 1\. Tiempo: 0:\d\d\.$/)).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Desenchufarlo' }))
    expect(onWin).toHaveBeenCalledOnce()
  })
})
