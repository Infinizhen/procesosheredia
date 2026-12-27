import { afterEach, describe, it, expect, vi } from 'vitest'
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderAppAt } from '../test/renderApp'
import { findA11yViolations } from '../test/axe'
import { COPY } from './copy'
import { LOCALES, LOCALE_CODES, type LocaleCode } from '../i18n/locales'

const icon = (name: string | RegExp) => screen.getByRole('button', { name })

/**
 * Room for the lazy route to load on a busy machine, and for switching users,
 * which takes a couple of seconds, like in the old days.
 */
const SLOW = { timeout: 8000 }
vi.setConfig({ testTimeout: 20_000 })

const win = (name: string | RegExp) =>
  screen.findByRole('dialog', { name }, SLOW)

/** Boot the desktop and dismiss the welcome tip. */
async function boot(lang: LocaleCode = 'es') {
  const user = userEvent.setup()
  const view = renderAppAt(`/${lang}/portones`)
  const { alerts, ok } = COPY[lang]
  const tip = await win(alerts.welcome.title)
  await user.click(within(tip).getByRole('button', { name: ok }))
  return { user, ...view }
}

async function startMenu(
  user: ReturnType<typeof userEvent.setup>,
  item: string,
) {
  await user.click(screen.getByRole('button', { name: 'Inicio' }))
  await user.click(screen.getByRole('button', { name: item }))
}

afterEach(() => {
  vi.useRealTimers()
  window.history.replaceState(null, '', '/')
  vi.restoreAllMocks()
})

describe('the desktop', () => {
  it('opens things with a double click, not with a single one', async () => {
    const { user } = await boot()
    await user.click(icon('Papelera'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.dblClick(icon('Papelera'))
    expect(await win('Papelera')).toBeInTheDocument()
  })

  it('opens things with the keyboard and moves the focus to the window', async () => {
    const { user } = await boot()
    icon('Recuerdos').focus()
    await user.keyboard('{Enter}')
    expect(await win('Recuerdos')).toHaveFocus()
  })

  it('minimizes to the task bar and comes back', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Papelera'))
    await user.click(icon('Minimizar Papelera'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    const bar = screen.getByRole('list', { name: 'Ventanas abiertas' })
    await user.click(within(bar).getByRole('button', { name: 'Papelera' }))
    expect(await win('Papelera')).toBeInTheDocument()
  })

  it('closes the start menu with Escape and gives the focus back', async () => {
    const { user } = await boot()
    await user.click(icon('Inicio'))
    expect(icon('Inicio')).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(icon('Inicio')).toHaveAttribute('aria-expanded', 'false')
    expect(icon('Inicio')).toHaveFocus()
  })

  it('has a way back to the album page', async () => {
    const { user } = await boot('en')
    await user.click(icon('Start'))
    expect(
      screen.getByRole('link', { name: 'Back to the album' }),
    ).toHaveAttribute('href', '/en/releases/glutamato-el-mono-sodico')
  })

  it('stays out of search engines', async () => {
    await boot()
    expect(
      document.querySelector('meta[name="robots"]')?.getAttribute('content'),
    ).toBe('noindex')
  })
})

describe('the sky', () => {
  const sky = () => document.querySelector('.p-sky')

  it('twinkles, for the eyes only', async () => {
    await boot()
    expect(sky()).toHaveAttribute('aria-hidden', 'true')
    expect(sky()).not.toHaveClass('is-stopped')
  })

  it('stops with the clock, when time does', async () => {
    window.history.replaceState(null, '', '/es/portones?adaptador')
    await boot()
    expect(sky()).toHaveClass('is-stopped')
  })
})

const OTHERS = LOCALE_CODES.filter((code) => code !== 'es')

describe.each(OTHERS)('in another language (%s)', (lang) => {
  const { alerts, coupon, folders, memories, ok, titles, ui } = COPY[lang]

  it('speaks it from the page down to the paper coupon', async () => {
    const { user } = await boot(lang)
    expect(document.documentElement.lang).toBe(LOCALES[lang].htmlLang)
    await user.dblClick(icon(titles.memories))
    await user.dblClick(icon(memories.jilguero))
    await win(titles.popup)
    const paper = document.querySelector('body > .p-paper')
    expect(paper).toHaveTextContent(coupon.smallPrint)
    expect(paper).not.toHaveTextContent('Plazo de entrega')
  })

  it('still has the lyrics in Spanish, and says so', async () => {
    const { user } = await boot(lang)
    await user.dblClick(icon(folders.proyectos))
    await user.dblClick(icon(folders.disco))
    await user.dblClick(icon(folders.letras))
    await user.dblClick(icon(/^03 - Supernovas/))
    expect(screen.getByText(/Supernovas vi al pasar/)).toHaveAttribute(
      'lang',
      'es',
    )
  })

  it('refuses to die there too', async () => {
    const { user, container } = await boot(lang)
    await user.click(icon(ui.start))
    await user.click(icon(ui.shutDown))
    const alert = await win(alerts.noDeath.title)
    expect(within(alert).getByRole('button', { name: ok })).toBeVisible()
    await user.click(
      within(alert).getByRole('button', { name: alerts.noDeath.buttons[1] }),
    )
    expect(await win(alerts.claim.title)).toBeInTheDocument()
    expect(await findA11yViolations(container)).toEqual([])
  })
})

describe('the language, next to the clock', () => {
  const language = (name: string) =>
    screen.getByRole('button', { name: new RegExp(`^${name}: `) })

  it('offers the six, and says which one is on', async () => {
    const { user } = await boot('gl')
    expect(language('Idioma')).toHaveAccessibleName('Idioma: Galego (GL)')
    await user.click(language('Idioma'))
    const list = screen.getByRole('list', { name: 'Idioma' })
    expect(
      within(list)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual(LOCALE_CODES.map((code) => `/${code}/portones`))
    const current = within(list).getByRole('link', { current: true })
    expect(current).toHaveAccessibleName(/Galego/)
    expect(current).toHaveFocus()
  })

  it('changes it on the spot, with everything left as it was', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Papelera'))
    await user.dblClick(icon('Recuerdos'))
    await user.click(language('Idioma'))
    await user.click(screen.getByRole('link', { name: /Euskara/ }))
    const { titles, ui } = COPY.eu
    expect(await win(titles.bin)).toBeInTheDocument()
    expect(await win(titles.memories)).toBeInTheDocument()
    // Not started all over again: no welcome, and the menu is gone.
    expect(screen.getAllByRole('dialog')).toHaveLength(2)
    expect(
      screen.queryByRole('list', { name: ui.language }),
    ).not.toBeInTheDocument()
    expect(language(ui.language)).toHaveFocus()
    expect(document.documentElement.lang).toBe('eu-ES')
  })

  it('closes with Escape or by clicking elsewhere', async () => {
    const { user } = await boot()
    await user.click(language('Idioma'))
    await user.keyboard('{Escape}')
    expect(language('Idioma')).toHaveAttribute('aria-expanded', 'false')
    expect(language('Idioma')).toHaveFocus()
    await user.click(language('Idioma'))
    await user.click(icon('Inicio'))
    expect(language('Idioma')).toHaveAttribute('aria-expanded', 'false')
    expect(icon('Inicio')).toHaveAttribute('aria-expanded', 'true')
  })
})

describe('Proyectos', () => {
  it('keeps the prompt word for word, typos included', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Proyectos'))
    await user.dblClick(icon('disco'))
    await user.dblClick(icon('prompt.txt'))
    const { prompt } = COPY.es
    expect(within(await win('prompt.txt')).getByText(prompt)).toBeVisible()
    expect(prompt).toBe(
      'disco de cortijo-punk oldschool tipo 2026 o asi. simula antiguos modelos generativos de la época. que parezca creíble, no cometas errores porfa',
    )
  })

  it('has the lyrics of the eleven songs next to it', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Proyectos'))
    await user.dblClick(icon('disco'))
    await user.dblClick(icon('letras (a mano)'))
    const folder = await win('letras (a mano)')
    expect(
      within(folder).getAllByRole('button', { name: /^\d\d - .+\.txt$/ }),
    ).toHaveLength(11)
    await user.dblClick(icon(/^03 - Supernovas/))
    expect(
      within(await win(/^03 - Supernovas/)).getByText(/Supernovas vi al pasar/),
    ).toBeVisible()
  })
})

describe('investigación criatura', () => {
  async function openFolder() {
    const view = await boot()
    await view.user.dblClick(icon('Proyectos'))
    await view.user.dblClick(icon('investigación criatura'))
    return { ...view, folder: await win('investigación criatura') }
  }

  it('keeps the diary and then the photos, in the order of the story', async () => {
    const { container, folder } = await openFolder()
    expect(
      within(folder)
        .getAllByRole('button', { name: /\.(txt|jpg)$/ })
        .map((button) => button.textContent),
    ).toEqual([
      'notas.txt',
      ...Object.values(COPY.es.creature).map(({ name }) => name),
    ])
    expect(
      within(folder).getByText('8 objetos. Fotos hechas con IA.'),
    ).toBeVisible()
    expect(await findA11yViolations(container)).toEqual([])
  })

  it('opens the diary, all of it', async () => {
    const { user } = await openFolder()
    await user.dblClick(icon('notas.txt'))
    const notes = within(await win('notas.txt')).getByLabelText('notas.txt')
    expect(notes.textContent).toBe(COPY.es.creatureNotes)
    expect(notes).toHaveTextContent(/^Día 1 .+ Hay foto\.$/)
  })

  it('opens a photo at its size, and goes back up', async () => {
    const { user } = await openFolder()
    await user.dblClick(icon('bando.jpg'))
    const photo = within(await win('bando.jpg')).getByRole('img', {
      name: /SE BUSCA\. GLUTAMATO\./,
    })
    expect(photo).toHaveAttribute('width', '537')
    expect(photo).toHaveAttribute('height', '800')
    await user.click(icon('Subir a Proyectos'))
    expect(await win('Proyectos')).toBeInTheDocument()
  })

  it('prints the notice, and fetches the printable copy only then', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    const { user } = await openFolder()
    await user.dblClick(icon('bando.jpg'))
    const paper = () => document.querySelector('body > .p-paper img')
    expect(paper()).toBeNull()

    await user.click(icon('Imprimir bando'))
    expect(paper()).toHaveAttribute('src', expect.stringContaining('imprimir'))
    expect(print).not.toHaveBeenCalled()
    fireEvent.load(paper()!)
    expect(print).toHaveBeenCalledOnce()
    await user.click(icon('Imprimir bando'))
    expect(print).toHaveBeenCalledTimes(2)

    // Behind another window it's put away, and coming back doesn't print.
    await user.dblClick(icon('doctor 1.jpg'))
    expect(paper()).toBeNull()
    expect(screen.getAllByRole('button', { name: /^Imprimir/ })).toHaveLength(1)
    await user.click(icon('Cerrar doctor 1.jpg'))
    await user.click(await win('bando.jpg'))
    fireEvent.load(paper()!)
    expect(print).toHaveBeenCalledTimes(2)
  })

  it('can be asked again if the printable copy fails to load', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    const { user } = await openFolder()
    await user.dblClick(icon('bando.jpg'))
    await user.click(icon('Imprimir bando'))
    fireEvent.error(document.querySelector('.p-paper img')!)
    expect(document.querySelector('.p-paper')).toBeNull()
    await user.click(icon('Imprimir bando'))
    fireEvent.load(document.querySelector('.p-paper img')!)
    expect(print).toHaveBeenCalledOnce()
  })
})

describe('Recuerdos', () => {
  async function openPopup() {
    const { user } = await boot()
    await user.dblClick(icon('Recuerdos'))
    await user.dblClick(icon('el jilguero.avi'))
    return { user, popup: await win('Recuerdos Premium') }
  }

  it('really prints the coupon', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    const { user, popup } = await openPopup()
    await user.click(
      within(popup).getByRole('button', { name: 'Imprimir cupón' }),
    )
    expect(print).toHaveBeenCalledOnce()

    // What goes to paper hangs from <body>, outside every window, and carries
    // the same number as the one on screen.
    const paper = document.querySelector('body > .p-paper')
    const number = (el?: Element | null) =>
      el?.textContent?.match(/4095-\d{6}/)?.[0]
    expect(number(paper)).toBeDefined()
    expect(number(paper)).toBe(number(popup))
  })

  it('has nothing to fill in on screen', async () => {
    const { popup } = await openPopup()
    expect(popup.querySelector('input, textarea, form')).toBeNull()
  })

  it('takes the paper copy away when the pop-ups are gone', async () => {
    const { user, popup } = await openPopup()
    await user.click(within(popup).getByRole('button', { name: 'No, gracias' }))
    const again = await win('¡¡¡ENHORABUENA!!!')
    await user.click(
      within(again).getByRole('button', { name: 'Ya no quiero recordar' }),
    )
    expect(document.querySelector('.p-paper')).toBeNull()
  })
})

describe('Backup Paquita', () => {
  it('never opens the diary and does not keep what you type', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Backup Paquita'))
    await user.dblClick(icon('Diario'))
    const answers = [
      'Usuario o contraseña incorrectos.',
      'Pista: lo que me prometiste.',
      'Eso no es lo que me prometiste.',
      'Déjame en paz.',
    ]
    for (const answer of answers) {
      await user.type(screen.getByLabelText('Usuario'), 'paquita')
      await user.type(screen.getByLabelText('Contraseña'), 'supernova')
      await user.click(icon('Entrar'))
      expect(screen.getByText(answer)).toBeVisible()
      expect(screen.getByLabelText('Usuario')).toHaveValue('')
      expect(screen.getByLabelText('Contraseña')).toHaveValue('')
      await user.click(screen.getAllByRole('button', { name: 'Aceptar' })[0])
    }
    // She says it twice before letting go, and then turns on herself.
    expect(screen.getByText('Te digo, déjame en paz.')).toBeVisible()
    await user.click(screen.getAllByRole('button', { name: 'Aceptar' })[1])
    expect(
      screen.queryByRole('dialog', { name: 'Entrevista con mi diálogo' }),
    ).not.toBeInTheDocument()
    await user.click(icon('Entrar'))
    expect(screen.getByText('Dígome a mí misma: déjame en paz.')).toBeVisible()
  })

  it('does not look like a real login to password managers', async () => {
    const { user, container } = await boot()
    await user.dblClick(icon('Backup Paquita'))
    await user.dblClick(icon('Diario'))
    expect(container.querySelector('input[type="password"]')).toBeNull()
  })
})

describe('Gestor de mejoras', () => {
  it('the guitar arms are on and never switch off, each time for a reason', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Gestor de mejoras'))
    const reasons = new Set<string | null>()
    for (let i = 0; i < 4; i++) {
      await user.click(icon('Desactivar Brazos tensores para guitarra'))
      const alert = await win('Brazos tensores')
      reasons.add(within(alert).getByRole('alert').textContent)
      await user.click(within(alert).getByRole('button', { name: 'Aceptar' }))
    }
    expect(reasons.size).toBe(4)
    expect(icon('Desactivar Brazos tensores para guitarra')).toBeInTheDocument()
  })
})

describe('death', () => {
  it('without the adapter there is no upgrade, no death and no off switch', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Gestor de mejoras'))
    await user.click(icon('Activar Memoria ampliada'))
    expect(screen.getByText('No se puede activar.')).toBeVisible()

    await user.dblClick(icon('Papelera'))
    await user.click(icon('Restaurar'))
    expect(screen.getByText('No se puede restaurar «La muerte».')).toBeVisible()

    await startMenu(user, 'Apagar el cortijo')
    expect(screen.getByText('No se puede apagar el cortijo.')).toBeVisible()
    await user.click(icon('Devuélveme la muerte'))
    expect(await win('Reclamaciones')).toBeInTheDocument()
  })

  it('with the adapter, the upgrade manager offers one more option', async () => {
    const { user } = await boot()
    await user.dblClick(icon('Gestor de mejoras'))
    expect(
      screen.queryByRole('button', { name: 'Aplicar La muerte' }),
    ).not.toBeInTheDocument()
  })

  it('takes three dialogs, a progress bar and a goodbye, and ends at the album page', async () => {
    window.history.replaceState(null, '', '/es/portones?adaptador')
    const { user } = await boot()
    await user.dblClick(icon('Gestor de mejoras'))

    // Backing out at any point is always possible.
    await user.click(icon('Aplicar La muerte'))
    await user.click(icon('Seguir siendo eterno'))
    expect(screen.queryByText(/darse de baja/)).not.toBeInTheDocument()

    await user.click(icon('Aplicar La muerte'))
    await user.click(icon('Continuar con la baja'))
    await user.click(icon('No, gracias'))

    vi.useFakeTimers()
    fireEvent.click(icon('Devuélveme la muerte'))
    expect(icon('Continuar')).toBeDisabled()
    for (let i = 0; i < 6; i++) act(() => vi.advanceTimersByTime(1300))
    expect(screen.getByRole('status')).toHaveTextContent(
      'Todo listo. Ya puede usted apagar el cortijo.',
    )
    fireEvent.click(icon('Continuar'))
    expect(screen.queryByText('Gracias por tu tiempo')).not.toBeInTheDocument()
    act(() => vi.advanceTimersByTime(3000))
    expect(icon('Gracias por tu tiempo')).toHaveFocus()

    fireEvent.click(icon('Gracias por tu tiempo'))
    await act(async () => vi.advanceTimersByTime(700))
    expect(
      screen.getByRole('heading', { level: 1, name: /Glutamato/ }),
    ).toBeInTheDocument()
    // The black screen lingers over the album page and then lifts.
    expect(document.querySelector('.portones-veil')).not.toBeNull()
    act(() => vi.advanceTimersByTime(2500))
    expect(document.querySelector('.portones-veil')).toBeNull()
  })
})

describe('cortijo.exe', () => {
  it('explains itself, starts, and waits while another window is in front', async () => {
    const { user } = await boot()
    await user.dblClick(icon('cortijo.exe'))
    const game = await win('cortijo.exe')
    expect(within(game).getByText(/a contratiempo/)).toBeVisible()
    await user.click(icon('Subir al cortijo'))
    expect(screen.getByRole('application')).toHaveFocus()
    expect(within(game).getByText('Verso 1')).toBeVisible()
    expect(within(game).getByText('Huesos 0')).toBeVisible()
  })
})

describe('Fotos', () => {
  async function openPhotos() {
    const view = await boot()
    await view.user.dblClick(icon('Fotos'))
    return { ...view, folder: await win('Fotos') }
  }

  it("keeps Paquita's audition first and then Antonio's photos", async () => {
    const { container, folder } = await openPhotos()
    expect(
      within(within(folder).getByRole('list'))
        .getAllByRole('button')
        .map((button) => button.textContent),
    ).toEqual([
      'casting superidol paquita jaen',
      ...Object.values(COPY.es.antonio).map(({ name }) => name),
    ])
    expect(
      within(folder).getByText('7 objetos. Fotos hechas con IA.'),
    ).toBeVisible()
    expect(await findA11yViolations(container)).toEqual([])
  })

  it('opens a photo at its size', async () => {
    const { user } = await openPhotos()
    await user.dblClick(icon('el jilguero es el puntito.jpg'))
    const photo = within(await win('el jilguero es el puntito.jpg')).getByRole(
      'img',
      { name: COPY.es.antonio.jilguero.alt },
    )
    expect(photo).toHaveAttribute('width', '640')
    expect(photo).toHaveAttribute('height', '480')
  })

  it('tells the audition in the order the camera took it, and goes back up', async () => {
    const { user, container } = await openPhotos()
    await user.dblClick(icon('casting superidol paquita jaen'))
    const folder = await win('casting superidol paquita jaen')
    const files = within(folder)
      .getAllByRole('button', { name: /^DCIM_\d{8}\.jpg$/ })
      .map((button) => button.textContent)
    expect(files).toHaveLength(7)
    // Month, day, hour and minute: by name is by date.
    expect(files).toEqual([...files].sort())
    expect(
      within(folder).getByText('7 objetos. Fotos hechas con IA.'),
    ).toBeVisible()
    expect(await findA11yViolations(container)).toEqual([])

    await user.dblClick(icon('DCIM_11090854.jpg'))
    const photo = within(await win('DCIM_11090854.jpg')).getByRole('img', {
      name: COPY.es.casting.dorsal,
    })
    expect(photo).toHaveAttribute('width', '600')
    expect(photo).toHaveAttribute('height', '800')
    await user.click(icon('Subir a Fotos'))
    expect(await win('Fotos')).toBeInTheDocument()
  })
})

describe('Manu', () => {
  async function logInAsManu() {
    const view = await boot()
    await startMenu(view.user, 'Cambiar usuario')
    await view.user.click(icon(/^Manu/))
    expect(screen.getByRole('status')).toHaveTextContent(/Despertando a Manu/)
    await screen.findByRole('heading', { name: /escritorio de Manu/ }, SLOW)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    return view
  }

  it('has a desktop with just the task manager and his photos', async () => {
    const { user } = await logInAsManu()
    expect(screen.queryByText('Papelera')).not.toBeInTheDocument()
    expect(
      within(screen.getByRole('main'))
        .getAllByRole('button')
        .map((button) => button.textContent),
    ).toEqual(['Administrador de tareas', 'Fotos'])
    expect(document.querySelector('.p-sky')).toBeNull() // his night is black
    await user.dblClick(icon('Administrador de tareas'))
    expect(await win('Administrador de tareas')).toBeInTheDocument()
  })

  it('keeps his photos in order, says they are AI and opens each at its size', async () => {
    const { user, container } = await logInAsManu()
    await user.dblClick(icon('Fotos'))
    const folder = await win('Fotos')
    expect(
      within(folder)
        .getAllByRole('button', { name: /\.jpg$/ })
        .map((button) => button.textContent),
    ).toEqual(Object.values(COPY.es.photos).map(({ name }) => name))
    expect(
      within(folder).getByText('12 objetos. Fotos hechas con IA.'),
    ).toBeVisible()
    expect(await findA11yViolations(container)).toEqual([])

    // The bad one too: he never got round to deleting it.
    await user.dblClick(icon('fiesta tia tere 2987 - BORRAR.jpg'))
    const photo = within(
      await win('fiesta tia tere 2987 - BORRAR.jpg'),
    ).getByRole('img', { name: COPY.es.photos.borrar.alt })
    expect(photo).toHaveAttribute('width', '429')
    expect(photo).toHaveAttribute('height', '640')
  })

  it('ends the sadness and it climbs back', async () => {
    const { user } = await logInAsManu()
    await user.dblClick(icon('Administrador de tareas'))
    expect(screen.getByText('99 %')).toBeVisible()
    await user.click(icon('Finalizar tarea'))
    await user.click(icon('Es normal'))
    expect(screen.queryByText('99 %')).not.toBeInTheDocument()
    await waitFor(
      () => expect(screen.getByText(/^(9|1\d) %$/)).toBeInTheDocument(),
      SLOW,
    )
  })

  it('is not performative', async () => {
    const { user } = await logInAsManu()
    await user.dblClick(icon('Administrador de tareas'))
    await user.click(icon('Rendimiento'))
    expect(screen.getByText('No es performativo.')).toBeVisible()
  })
})

describe('accessibility (axe, component)', () => {
  it.each([
    ['Gestor de mejoras'],
    ['Recuerdos'],
    ['Papelera'],
    ['cortijo.exe'],
  ])('no violations with %s open', async (name) => {
    const { user, container } = await boot()
    await user.dblClick(icon(name))
    await screen.findByRole('dialog')
    expect(await findA11yViolations(container)).toEqual([])
  })
})
