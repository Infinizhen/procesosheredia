import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { CASTING_FILES, COPY } from '../src/portones/copy'
import { LOCALE_CODES } from '../src/i18n/locales'
import { SKY } from '../src/portones/stars'

const button = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true })

async function boot(page: Page) {
  await page.goto('/es/portones')
  await button(page, 'Aceptar').click() // the welcome tip
}

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(violations).toEqual([])
}

for (const lang of LOCALE_CODES) {
  test(`Portones: the coupon prints on exactly one page, and nothing else does (${lang})`, async ({
    page,
  }) => {
    const { memories, ok, popup, titles } = COPY[lang]
    await page.goto(`/${lang}/portones`)
    await button(page, ok).click()
    await button(page, titles.memories).dblclick()
    await button(page, memories.jilguero).dblclick()
    await expect(button(page, popup.print)).toBeVisible()
    await expectAccessible(page)

    const pdf = (await page.pdf({ preferCSSPageSize: true })).toString('latin1')
    expect(pdf.match(/\/Type\s*\/Page[^s]/g)).toHaveLength(1)

    await page.emulateMedia({ media: 'print' })
    await expect(page.locator('.p-paper')).toBeVisible()
    await expect(page.locator('.portones')).toBeHidden()
  })
}

test('Portones: what twinkles is what the wallpaper has there, on any screen', async ({
  page,
}) => {
  await page.goto('/es/portones')
  await expect(page.locator('.p-sky i')).toHaveCount(SKY.length)

  const colours = await page.evaluate(async (sky) => {
    const { backgroundImage } = getComputedStyle(
      document.querySelector('.portones')!,
    )
    const img = new Image()
    img.src = backgroundImage.slice(5, -2) // url("…")
    await img.decode()
    const canvas = new OffscreenCanvas(img.width, img.height)
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(img, 0, 0)
    return sky.map(({ x, y }) =>
      [...ctx.getImageData(x, y, 1, 1).data.slice(0, 3)].join(),
    )
  }, SKY)
  expect(colours).toEqual(
    SKY.map(({ kind }) => (kind === 'aerial' ? '207,59,40' : '246,241,228')),
  )

  // Same place as in the wallpaper: cover, at 55% 100%.
  for (const [width, height] of [
    [1536, 864],
    [1920, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    const px = Math.max(width / 384, height / 216)
    const boxes = await page.locator('.p-sky i').evaluateAll((stars) =>
      stars.map((star) => {
        const { left, top, width, height } = star.getBoundingClientRect()
        return [left + width / 2, top + height / 2]
      }),
    )
    SKY.forEach(({ x, y }, i) => {
      const left = (width - 384 * px) * 0.55 + (x + 0.5) * px
      const top = height - (216 - y - 0.5) * px
      expect(Math.abs(boxes[i][0] - left)).toBeLessThan(0.5)
      expect(Math.abs(boxes[i][1] - top)).toBeLessThan(0.5)
    })
  }
})

test('Portones: the sky keeps still with reduced motion', async ({ page }) => {
  const moving = () =>
    page
      .locator('.p-sky')
      .evaluate(
        (sky) =>
          sky
            .getAnimations({ subtree: true })
            .filter((a) => a.playState === 'running').length,
      )
  await page.goto('/es/portones')
  expect(await moving()).toBe(SKY.length)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(moving).toBe(0)
  await expect(page.locator('.p-sky i').first()).toHaveCSS('opacity', '0')
})

test('Portones: windows drag and never scroll the desktop', async ({
  page,
}) => {
  await boot(page)
  await button(page, 'Papelera').dblclick()
  const bin = page.getByRole('dialog', { name: 'Papelera' })
  const before = (await bin.boundingBox())!
  await page.mouse.move(before.x + 80, before.y + 18)
  await page.mouse.down()
  await page.mouse.move(before.x + 280, before.y + 98, { steps: 5 })
  await page.mouse.up()
  const after = (await bin.boundingBox())!
  expect(Math.round(after.x - before.x)).toBe(200)
  expect(Math.round(after.y - before.y)).toBe(80)

  await button(page, 'Recuerdos').dblclick()
  await button(page, 'los olivos.jpg').dblclick()
  expect(
    await page.evaluate(() => document.querySelector('.p-desk')!.scrollTop),
  ).toBe(0)
})

test('Portones: no a11y violations in the start menu, the upgrades, the diary and Manu', async ({
  page,
}) => {
  await boot(page)
  await button(page, 'Gestor de mejoras').dblclick()
  await expectAccessible(page)
  await button(page, 'Cerrar Gestor de mejoras').click()
  await button(page, 'Backup Paquita').dblclick()
  await button(page, 'Diario').dblclick()
  await expectAccessible(page)
  await button(page, 'Inicio').click()
  await expectAccessible(page)
  await button(page, 'Cambiar usuario').click()
  await page.getByRole('button', { name: /^Manu/ }).click()
  await button(page, 'Administrador de tareas').dblclick()
  await expectAccessible(page)
})

/** Opens each photo of the folder on screen: whole, and pixel for pixel. */
async function expectRealSize(
  page: Page,
  photos: Record<string, { name: string; alt: string }>,
) {
  const desk = (await page.locator('.p-desk').boundingBox())!
  for (const { name, alt } of Object.values(photos)) {
    const file = button(page, name)
    await file.scrollIntoViewIfNeeded()
    await file.dblclick()
    const photo = page.getByRole('img', { name: alt })
    await expect(photo).toHaveJSProperty('complete', true)
    const size = await photo.evaluate((img: HTMLImageElement) => ({
      shown: [img.clientWidth, img.clientHeight],
      real: [img.naturalWidth, img.naturalHeight],
    }))
    expect(size.shown, name).toEqual(size.real)
    const box = (await page.getByRole('dialog', { name }).boundingBox())!
    expect(box.x + box.width, name).toBeLessThanOrEqual(desk.width)
    expect(box.y + box.height, name).toBeLessThanOrEqual(desk.height)
    await button(page, `Cerrar ${name}`).click()
  }
}

test("Portones: Manu's photos show whole and at their real size", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await boot(page)
  await button(page, 'Inicio').click()
  await button(page, 'Cambiar usuario').click()
  await page.getByRole('button', { name: /^Manu/ }).click()
  await button(page, 'Fotos').dblclick()
  await expectAccessible(page)
  await expectRealSize(page, COPY.es.photos)
})

test("Portones: so do Antonio's, with Paquita's audition inside", async ({
  page,
}) => {
  // The one of her in the queue is 800 px tall.
  await page.setViewportSize({ width: 1280, height: 960 })
  await boot(page)
  await button(page, 'Fotos').dblclick()
  await expectAccessible(page)
  await expectRealSize(page, COPY.es.antonio)
  await button(page, COPY.es.folders.casting).dblclick()
  await expectAccessible(page)
  const ids = Object.keys(CASTING_FILES) as (keyof typeof CASTING_FILES)[]
  await expectRealSize(
    page,
    Object.fromEntries(
      ids.map((id) => [
        id,
        { name: CASTING_FILES[id], alt: COPY.es.casting[id] },
      ]),
    ),
  )
})

test("Portones: so do the creature's, next to the diary", async ({ page }) => {
  // The wanted poster is 800 px tall.
  await page.setViewportSize({ width: 1280, height: 960 })
  await boot(page)
  await button(page, 'Proyectos').dblclick()
  await button(page, COPY.es.folders.criatura).dblclick()
  await expectAccessible(page)
  await expectRealSize(page, COPY.es.creature)
  await button(page, COPY.es.titles.notes).dblclick()
  await expect(page.getByText(/Hay foto\.$/)).toBeVisible()
  await expectAccessible(page)
})

test('Portones: the wanted poster prints whole, on one page', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.print = () => document.body.setAttribute('data-printed', '')
  })
  const printable: string[] = []
  page.on('request', (request) => {
    if (request.url().includes('imprimir')) printable.push(request.url())
  })
  await boot(page)
  await button(page, 'Proyectos').dblclick()
  await button(page, COPY.es.folders.criatura).dblclick()
  await button(page, COPY.es.creature.bando.name).dblclick()
  await expectAccessible(page)
  expect(printable).toEqual([])
  await button(page, COPY.es.ui.printNotice).click()
  await expect(page.locator('body[data-printed]')).toBeAttached()
  expect(printable).toHaveLength(1)

  const pdf = (await page.pdf({ preferCSSPageSize: true })).toString('latin1')
  expect(pdf.match(/\/Type\s*\/Page[^s]/g)).toHaveLength(1)

  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.portones')).toBeHidden()
  const paper = page.locator('.p-paper img')
  await expect(paper).toBeVisible()
  const { width, height } = (await paper.boundingBox())!
  expect(width / height).toBeCloseTo(2144 / 3509, 2)
})

test('Portones: on a phone, one tap opens a full-screen window', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
  })
  const page = await context.newPage()
  await page.goto('/es/portones')
  await button(page, 'Aceptar').tap()
  await button(page, 'Gestor de mejoras').tap()
  const box = await page
    .getByRole('dialog', { name: 'Gestor de mejoras' })
    .boundingBox()
  expect(box).toMatchObject({ x: 0, y: 0, width: 390 })
  await expectAccessible(page)
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390)
  await context.close()
})

test('Portones: the language menu fits by the clock, over the windows', async ({
  page,
}) => {
  for (const [width, height] of [
    [1280, 800],
    [360, 660],
    [740, 360],
  ]) {
    await page.setViewportSize({ width, height })
    await boot(page)
    // Several windows deep, so that they'd cover it if they could.
    for (const name of ['Fotos', 'Recuerdos', 'Gestor de mejoras']) {
      await button(page, name).first().dblclick()
      if (width < 800) await button(page, `Minimizar ${name}`).click()
    }
    await page.getByRole('button', { name: /^Idioma: / }).click()
    const menu = page.locator('.p-menu--lang')
    const box = (await menu.boundingBox())!
    expect(box.x, `${width}px`).toBeGreaterThanOrEqual(0)
    expect(box.y, `${width}px`).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width, `${width}px`).toBeLessThanOrEqual(width)
    await expectAccessible(page)
    // A real click: it fails if anything is on top.
    await page.getByRole('link', { name: /Català/ }).click()
    await expect(page).toHaveURL(/\/ca\/portones$/)
    const bar = (await page.locator('.p-bar').boundingBox())!
    const clock = (await page.locator('.p-clock').boundingBox())!
    expect(bar.width, `${width}px`).toBe(width)
    expect(clock.x + clock.width, `${width}px`).toBeLessThanOrEqual(width)
  }
})

test('Portones: on a phone, no icon breaks a word of its name in two', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 780 })
  for (const lang of ['es', 'ca', 'gl', 'eu'] as const) {
    await page.goto(`/${lang}/portones`)
    await expect(page.locator('.p-icons .p-icon')).toHaveCount(7)
    // The widest font a phone is likely to have.
    if (lang !== 'es') {
      await page.addStyleTag({
        content: '.portones { font-family: Verdana, "DejaVu Sans" }',
      })
    }
    const broken = await page
      .locator('.p-icons .p-icon__label')
      .evaluateAll((labels) =>
        labels.flatMap((label) => {
          const node = label.firstChild!
          const range = document.createRange()
          return [...node.textContent!.matchAll(/[\p{L}\d]+/gu)]
            .filter(({ 0: word, index }) => {
              range.setStart(node, index)
              range.setEnd(node, index + word.length)
              return range.getClientRects().length > 1
            })
            .map(({ 0: word }) => word)
        }),
      )
    expect(broken, lang).toEqual([])
  }
})

test('Portones: the nav and the album page lead there, and the game starts', async ({
  page,
}) => {
  await page.goto('/es/releases/glutamato-el-mono-sodico')
  await expect(page.getByText('Próximamente')).toBeVisible()
  await page
    .getByRole('link', { name: /Enciende el ordenador del cortijo/ })
    .click()
  await expect(page).toHaveURL(/\/es\/portones$/)
  await button(page, 'Aceptar').click()
  await button(page, 'cortijo.exe').dblclick()
  await button(page, 'Subir al cortijo').click()
  await page.keyboard.down('ArrowRight')
  await expect(page.getByText('Verso 1')).toBeVisible()
  await expect(page.getByText(/^Tiempo (1\d|2[0-2])$/)).toBeVisible()
  await page.keyboard.up('ArrowRight')
  await expectAccessible(page)

  await page.goto('/es')
  await page.getByRole('link', { name: 'Cortijo', exact: true }).click()
  await expect(page).toHaveURL(/\/es\/portones$/)
})

test('the header nav fits in one row on a narrow phone, in every language', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 700 })
  for (const lang of LOCALE_CODES) {
    await page.goto(`/${lang}/bio`)
    // The widest system font a phone is likely to have.
    await page.addStyleTag({
      content: ':root { --font-sans: Verdana, "DejaVu Sans", sans-serif }',
    })
    const tops = await page
      .locator('.site-nav__link:visible')
      .evaluateAll((links) => links.map((a) => a.getBoundingClientRect().top))
    expect(tops).toHaveLength(4)
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(4)
  }
})
