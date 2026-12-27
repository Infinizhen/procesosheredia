import { test, expect } from '@playwright/test'
import { LOCALES, LOCALE_CODES } from '../src/i18n/locales'

test('home (/es) loads with no console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push(err.message))

  await page.goto('/es')
  // The home spotlights the featured album: its sack is the visible hero (the
  // title is a visually-hidden h1), with the way into the cortijo below.
  await expect(page.getByRole('img', { name: /Glutamato/i })).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Enciende el ordenador del cortijo' }),
  ).toBeVisible()
  expect(errors).toEqual([])
})

test('the home curtain spans the window without scrolling sideways', async ({
  page,
}) => {
  for (const width of [360, 390, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/es')
    await expect(page.getByRole('img', { name: /Glutamato/i })).toBeVisible()
    await page.evaluate(() => window.scrollTo(500, 0))
    expect(await page.evaluate(() => window.scrollX), `${width}px`).toBe(0)
  }
})

test('nav goes from home to the releases index and into a release', async ({
  page,
}) => {
  await page.goto('/es')
  await page.getByRole('link', { name: 'Lanzamientos' }).first().click()
  await expect(page).toHaveURL(/\/es\/releases$/)
  await expect(
    page.getByRole('heading', { level: 1, name: 'Lanzamientos' }),
  ).toBeVisible()

  await page.getByRole('link', { name: /Lirios del Apocalipsis/ }).click()
  await expect(page).toHaveURL(/\/es\/releases\/lirios-del-apocalipsis$/)
  await expect(
    page.getByRole('heading', { level: 1, name: 'Lirios del Apocalipsis' }),
  ).toBeVisible()
})

test('on a phone, picking a song of the album brings its lyrics into view', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/releases/glutamato-el-mono-sodico')
  await expect(page.getByRole('tab')).toHaveCount(11)

  await page.getByRole('tab', { name: /Supernovas/ }).click()
  await expect(
    page.getByText('Me descubro en un viaje a las estrellas'),
  ).toBeInViewport()

  // Nothing (long title, long shouts in the lyrics) overflows sideways.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
})

test('the bio page shows the artist hero placeholder', async ({ page }) => {
  await page.goto('/es/bio')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Antonio Procesos Heredia' }),
  ).toBeVisible()
})

test('the garden game loads with a canvas and live controls', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(err.message))

  await page.goto('/es')
  await page.getByRole('link', { name: 'Jardín', exact: true }).click()
  await expect(page).toHaveURL(/\/es\/garden$/)
  await expect(
    page.getByRole('heading', { level: 1, name: 'Jardín de Lirios' }),
  ).toBeVisible()
  // The canvas is exposed as an image with an accessible name.
  await expect(page.getByRole('img', { name: /lirios/i })).toBeVisible()
  // Controls work: scatter + clear are present and clickable.
  await expect(page.getByRole('button', { name: 'Limpiar' })).toBeVisible()
  await page.getByRole('button', { name: 'Sembrar al azar' }).click()
  expect(errors).toEqual([])
})

test('flag switcher changes language', async ({ page }) => {
  await page.goto('/es')
  await expect(
    page.getByRole('link', { name: 'Lanzamientos', exact: true }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/en$/)
  await expect(
    page.getByRole('link', { name: 'Releases', exact: true }),
  ).toBeVisible()
})

test('deep-link to /ja works and sets <html lang>', async ({ page }) => {
  await page.goto('/ja')
  await expect(page.getByRole('link', { name: '曲と歌詞を見る' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
})

test('"/" redirects to a localized home', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
  await expect(page.getByRole('img', { name: /Glutamato/i })).toBeVisible()
})

for (const [locale, lang] of [
  ['ca-ES', 'ca'],
  ['gl-ES', 'gl'],
  ['eu-ES', 'eu'],
  ['es-ES', 'es'],
]) {
  test(`a browser in ${locale} gets "/" and "/portones" in its language`, async ({
    browser,
  }) => {
    const page = await browser.newPage({ locale })
    await page.goto('/')
    await expect(page).toHaveURL(new RegExp(`/${lang}$`))
    await page.goto('/portones')
    await expect(page).toHaveURL(new RegExp(`/${lang}/portones$`))
    await page.close()
  })
}

test('the header never takes three rows with six languages, whatever the screen', async ({
  page,
}) => {
  for (const width of [360, 390, 430, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    for (const lang of LOCALE_CODES) {
      await page.goto(`/${lang}/bio`)
      await page.evaluate(() => document.fonts.ready)
      const middles = await page
        .locator('.brand, .lang, .site-nav')
        .evaluateAll((parts) =>
          parts.map((part) => {
            const { top, height } = part.getBoundingClientRect()
            return Math.round((top + height / 2) / 20)
          }),
        )
      // On a desktop it's one row, unless the system font is a very wide one.
      expect(
        new Set(middles).size,
        `${lang} at ${width}px`,
      ).toBeLessThanOrEqual(2)
      const flags = page.locator('.lang__btn')
      await expect(flags).toHaveCount(LOCALE_CODES.length)
      for (const box of await flags.evaluateAll((links) =>
        links.map((link) => link.getBoundingClientRect().toJSON()),
      )) {
        // WCAG 2.2 AA target size, and nothing pushed off the screen.
        expect(box.width).toBeGreaterThanOrEqual(24)
        expect(box.height).toBeGreaterThanOrEqual(24)
        expect(box.right).toBeLessThanOrEqual(width)
      }
    }
  }
})

test('the switcher keeps the page and goes to every language', async ({
  page,
}) => {
  await page.goto('/es/bio')
  for (const code of LOCALE_CODES) {
    await page.getByRole('link', { name: LOCALES[code].label }).click()
    await expect(page).toHaveURL(new RegExp(`/${code}/bio$`))
    await expect(page.locator('html')).toHaveAttribute(
      'lang',
      LOCALES[code].htmlLang,
    )
  }
})
