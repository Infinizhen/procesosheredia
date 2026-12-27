import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import HomeFeature from './HomeFeature'
import i18n from '../../i18n/config'
import { getReleaseBySlug, type Release } from '../../lib/releases'

beforeAll(async () => {
  await i18n.changeLanguage('es')
})

const release: Release = {
  slug: 'x',
  title: 'Una Canción',
  date: '2026-01-01',
  spotifyAlbumId: null,
  cover: '/covers/x.jpg',
  kind: 'single',
  featured: true,
}

const renderHome = (r: Release) =>
  render(
    <MemoryRouter>
      <HomeFeature release={r} locale="es" />
    </MemoryRouter>,
  )

describe('HomeFeature', () => {
  describe('Glutamato, el mono sódico', () => {
    const album = getReleaseBySlug('glutamato-el-mono-sodico')!

    it('announces the date and leads to the songs and to the cortijo', () => {
      renderHome({ ...album, spotifyAlbumId: null, smartLink: undefined })
      expect(
        screen.getByRole('heading', { level: 1, name: album.title }),
      ).toBeInTheDocument()
      expect(screen.getByText('Nuevo álbum')).toBeInTheDocument()
      expect(screen.getByText('15 de enero de 2027')).toBeInTheDocument()
      expect(
        screen.getByRole('link', { name: 'Ver las canciones y las letras' }),
      ).toHaveAttribute('href', '/es/releases/glutamato-el-mono-sodico')
      expect(
        screen.getByRole('link', { name: 'Enciende el ordenador del cortijo' }),
      ).toHaveAttribute('href', '/es/portones')
      expect(screen.queryByRole('button', { name: /Spotify/ })).toBeNull()
    })

    it('lights up the player and the smart link once it is out', () => {
      renderHome({
        ...album,
        spotifyAlbumId: 'abc',
        smartLink: 'https://ditto.fm/x',
      })
      expect(screen.getByText('Ya disponible')).toBeInTheDocument()
      expect(screen.queryByText('15 de enero de 2027')).toBeNull()
      expect(
        screen.getByRole('button', { name: 'Escuchar en Spotify' }),
      ).toBeInTheDocument()
      expect(
        screen.getByRole('link', {
          name: /Escuchar en todas las plataformas/,
        }),
      ).toHaveAttribute('href', 'https://ditto.fm/x')
    })
  })

  it('renders the default presentation (the title heading) for a release with no bespoke home', () => {
    render(
      <MemoryRouter>
        <HomeFeature release={release} locale="es" />
      </MemoryRouter>,
    )
    expect(
      screen.getByRole('heading', { level: 1, name: 'Una Canción' }),
    ).toBeInTheDocument()
  })

  it('names the kind of release, without another release’s tagline', () => {
    const { container } = render(
      <MemoryRouter>
        <HomeFeature release={{ ...release, kind: 'album' }} locale="es" />
      </MemoryRouter>,
    )
    expect(screen.getByText('Nuevo álbum')).toBeInTheDocument()
    expect(container.querySelector('.feature__tagline')).toBeNull()
  })

  it('keeps the tagline of a release that has one', () => {
    const { container } = render(
      <MemoryRouter>
        <HomeFeature
          release={{ ...release, slug: 'lirios-del-apocalipsis' }}
          locale="es"
        />
      </MemoryRouter>,
    )
    expect(screen.getByText('Nuevo single')).toBeInTheDocument()
    expect(container.querySelector('.feature__tagline')).not.toBeNull()
  })
})
