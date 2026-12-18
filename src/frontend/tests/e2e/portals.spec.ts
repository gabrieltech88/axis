import { expect, test } from '@playwright/test'

const portals = [
  {
    path: '/admin',
    portal: 'admin',
    navigationLabel: 'Navegação do portal Administração',
    heading: 'Administração',
  },
  {
    path: '/provider',
    portal: 'provider',
    navigationLabel: 'Navegação do portal Portal do Provedor',
    heading: 'Visão geral',
  },
  {
    path: '/partner',
    portal: 'partner',
    navigationLabel: 'Navegação do portal Portal do Parceiro',
    heading: 'Visão geral',
  },
] as const

for (const portal of portals) {
  test(`loads ${portal.portal} directly with its portal context`, async ({ page }) => {
    await page.goto(portal.path)

    await expect(page.locator(`[data-portal="${portal.portal}"]`)).toBeVisible()
    await expect(page.getByRole('navigation', { name: portal.navigationLabel })).toBeVisible()
    await expect(page.getByRole('heading', { name: portal.heading, level: 1 })).toBeVisible()
  })
}

test('portal selector navigates to the partner portal', async ({ page }) => {
  await page.goto('/')
  const partnerCard = page.locator('section[data-portal="partner"]')

  await partnerCard.getByRole('link', { name: 'Acessar portal' }).click()

  await expect(page).toHaveURL(/\/partner$/)
  await expect(page.getByRole('navigation', {
    name: 'Navegação do portal Portal do Parceiro',
  })).toBeVisible()
})
