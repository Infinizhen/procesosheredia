import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import Releases from './Releases'
import { RELEASES, isUpcoming } from '../lib/releases'
import i18n from '../i18n/config'

// These tests render the component in isolation (no LangLayout to switch
// language), so pin i18next to the Spanish copy the assertions expect.
beforeAll(async () => {
  await i18n.changeLanguage('es')
})

// A data router (createMemoryRouter + RouterProvider), not <MemoryRouter>:
// Releases calls `useViewTransitionState`, which requires a data router.
function renderReleases() {
  const router = createMemoryRouter(
    [{ path: '/:lang/releases', element: <Releases /> }],
    { initialEntries: ['/es/releases'] },
  )
  return render(<RouterProvider router={router} />)
}

describe('Releases index', () => {
  it('lists one card per release, each linking to its detail page', () => {
    renderReleases()
    const links = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href')?.includes('/releases/'))
    expect(links.length).toBe(RELEASES.length)
    expect(
      screen.getByRole('link', { name: /Lirios del Apocalipsis/ }),
    ).toHaveAttribute('href', '/es/releases/lirios-del-apocalipsis')
  })

  it('shows the release date of an item that is out', () => {
    renderReleases()
    const card = screen
      .getByRole('link', { name: /Lirios del Apocalipsis/ })
      .closest('li')!
    expect(within(card).getByText(/2026/)).toBeInTheDocument()
  })

  it('shows "coming soon" only for the upcoming releases', () => {
    renderReleases()
    for (const r of RELEASES) {
      const link = screen
        .getAllByRole('link')
        .find((a) => a.getAttribute('href')?.endsWith(`/releases/${r.slug}`))!
      const badge = within(link).queryByText('Próximamente')
      expect(badge !== null, r.slug).toBe(isUpcoming(r))
    }
  })

  it('tells when an upcoming release with a date is out', () => {
    renderReleases()
    const card = screen.getByText('Glutamato, el mono sódico').closest('li')!
    expect(within(card).getByText('Próximamente')).toBeInTheDocument()
    expect(within(card).getByText('15 de enero de 2027')).toBeInTheDocument()
  })

  it('orders releases newest-first, upcoming ones leading', () => {
    renderReleases()
    const titles = screen
      .getAllByRole('link')
      .map((a) => a.textContent ?? '')
      .filter((t) => /Glutamato|Lirios|Paquita|Permíteme/.test(t))
    expect(titles[0]).toMatch(/Glutamato/)
    expect(titles[1]).toMatch(/Paquita/) // 2026-06-05
  })
})
