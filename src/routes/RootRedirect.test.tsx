import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, waitFor } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '../router'

/** Opens an address with the browser set to those languages; says where it ends. */
async function land(path: string, languages: string[]) {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  // Where it's heading, without waiting for that page's code to load.
  const heading = await waitFor(() => {
    const { navigation, location } = router.state
    const target = navigation.location ?? location
    expect(target.pathname).not.toBe(path)
    return target
  })
  return heading.pathname
}

afterEach(() => vi.restoreAllMocks())

describe('addresses without a language', () => {
  it.each([
    ['/', ['ja-JP'], '/ja'],
    ['/', ['ca-ES', 'es-ES'], '/ca'],
    ['/', ['gl-ES', 'es-ES'], '/gl'],
    ['/', ['eu-ES', 'es-ES'], '/eu'],
    ['/', ['fr-FR'], '/en'],
    ['/portones', ['es-MX', 'en'], '/es/portones'],
    ['/portones', ['ja-JP'], '/ja/portones'],
    ['/portones', ['ca-ES-valencia', 'es'], '/ca/portones'],
    ['/portones', ['gl', 'es'], '/gl/portones'],
    ['/portones', ['eu', 'es'], '/eu/portones'],
    ['/portones', ['fr-FR', 'es'], '/es/portones'],
    ['/portones', ['fr-FR'], '/en/portones'],
  ])('%s with %j goes to %s', async (path, languages, target) => {
    expect(await land(path, languages)).toBe(target)
  })
})
