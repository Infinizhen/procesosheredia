import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import HomeFeature from './HomeFeature'
import i18n from '../../i18n/config'
import type { Release } from '../../lib/releases'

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

describe('HomeFeature', () => {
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
