import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { COPY } from '../src/portones/copy'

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

for (const lang of ['es', 'en', 'ja'] as const) {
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
    await expect(page.locator('.coupon-paper')).toBeVisible()
    await expect(page.locator('.portones')).toBeHidden()
  })
}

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
  for (const lang of ['es', 'en', 'ja']) {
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
