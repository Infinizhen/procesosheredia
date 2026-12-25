import { describe, it, expect, beforeAll, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import ReleaseDetail from './ReleaseDetail'
import { getReleaseBySlug } from '../lib/releases'
import i18n from '../i18n/config'
import { renderAppAt } from '../test/renderApp'

// Rendered in isolation (no LangLayout to switch language), so pin i18next to
// the Spanish copy the assertions expect.
beforeAll(async () => {
  await i18n.changeLanguage('es')
})

function renderDetail(slug: string) {
  return render(
    <MemoryRouter initialEntries={[`/es/releases/${slug}`]}>
      <Routes>
        <Route path="/:lang/releases/:slug" element={<ReleaseDetail />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('ReleaseDetail', () => {
  it('shows the title, cover and a Spotify player for a release with an album id', () => {
    renderDetail('lirios-del-apocalipsis')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Lirios del Apocalipsis' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /Lirios del Apocalipsis/ }),
    ).toBeInTheDocument()
    // Has an album id → the Spotify opt-in facade button is present.
    expect(screen.getByRole('button', { name: /spotify/i })).toBeInTheDocument()
  })

  it('links out to every platform', () => {
    renderDetail('lirios-del-apocalipsis')
    const link = screen.getByRole('link', {
      name: /Escuchar en todas las plataformas/i,
    })
    expect(link).toHaveAttribute(
      'href',
      'https://ditto.fm/lirios-del-apocalipsis',
    )
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('shows lyrics up-front (not hidden behind a disclosure)', () => {
    const { container } = renderDetail('lirios-del-apocalipsis')
    expect(
      screen.getByRole('heading', { name: /Lirios del apocalipsis/i }),
    ).toBeInTheDocument()
    // Lyrics text is rendered directly, under a "Letra" section heading…
    expect(screen.getByText(/Cae la ciudad pero el aire/)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /letra/i, level: 2 }),
    ).toBeInTheDocument()
    // …and NOT tucked inside a <details>/<summary> disclosure.
    expect(container.querySelector('details')).toBeNull()
  })

  it('shows a video facade in the hero for a release that has a track video', () => {
    renderDetail('el-increible-viaje-de-paquita')
    expect(screen.getByRole('button', { name: /YouTube/i })).toBeInTheDocument()
  })

  describe('an upcoming release (no Spotify id yet)', () => {
    const album = getReleaseBySlug('glutamato-el-mono-sodico')!
    const original = { ...album }
    afterEach(() => {
      Object.assign(album, original)
      if (!original.smartLink) delete album.smartLink
    })

    it('reads "coming soon", with no player, link or invented date', () => {
      Object.assign(album, { date: null, spotifyAlbumId: null })
      delete album.smartLink
      renderDetail(album.slug)
      expect(
        screen.getByRole('heading', { level: 1, name: album.title }),
      ).toBeInTheDocument()
      expect(screen.getByText('Próximamente')).toBeInTheDocument()
      expect(screen.queryByText(/Ya disponible/)).toBeNull()
      expect(screen.queryByText(/Disponible el/)).toBeNull()
      expect(screen.queryByRole('button', { name: /spotify/i })).toBeNull()
      expect(
        screen.queryByRole('link', { name: /todas las plataformas/i }),
      ).toBeNull()
      expect(screen.getAllByRole('tab')).toHaveLength(11)
    })

    it('announces the date and offers a pre-save once they are known', () => {
      Object.assign(album, {
        date: '2030-01-15',
        spotifyAlbumId: null,
        smartLink: 'https://ditto.fm/x',
      })
      renderDetail(album.slug)
      expect(screen.getByText('Próximamente')).toBeInTheDocument()
      expect(screen.getByText(/Disponible el .*2030/)).toBeInTheDocument()
      expect(
        screen.getByRole('link', { name: /Pre-guárdalo/i }),
      ).toHaveAttribute('href', 'https://ditto.fm/x')
    })
  })

  it('renders a 404 heading for an unknown slug', () => {
    renderDetail('no-existe')
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
  })

  it("links to the album's own toy, and only there", async () => {
    const { unmount } = renderAppAt('/en/releases/glutamato-el-mono-sodico')
    expect(
      await screen.findByRole('link', { name: /cortijo’s computer/ }),
    ).toHaveAttribute('href', '/en/portones')
    unmount()
    renderAppAt('/en/releases/lirios-del-apocalipsis')
    await screen.findByRole('heading', { level: 1 })
    expect(
      screen.queryByRole('link', { name: /cortijo’s computer/ }),
    ).not.toBeInTheDocument()
  })
})
