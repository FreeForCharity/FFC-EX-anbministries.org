import { test, expect } from '@playwright/test'

/**
 * Church Leadership Smoke Tests
 *
 * The home page no longer renders the template Team section. It shows a
 * small Meet our pastors link (#team) to Our Story, where the Church
 * Leadership section lists the pastors, officers, and ministry team.
 */
test.describe('Church Leadership', () => {
  test('home links to Church Leadership on Our Story', async ({ page }) => {
    await page.goto('/')

    const pastorsLink = page.locator('#team').getByRole('link', { name: /meet our pastors/i })
    await expect(pastorsLink).toBeVisible()
    await expect(pastorsLink).toHaveAttribute('href', '#/our-story')
    await expect(page.locator('#team img')).toHaveCount(0)

    await pastorsLink.click()

    const leadership = page.locator('#church-leadership')
    await expect(leadership).toBeVisible()
    await expect(leadership.getByRole('heading', { name: 'Serving A New Beginning' })).toBeVisible()

    const roster = [
      { name: 'Pastor James A. Frazier', role: 'President' },
      { name: 'Co-Pastor Lorraine Frazier', role: 'Treasurer' },
      { name: 'Annette Scales', role: 'Secretary' },
      { name: 'Justin Frazier', role: 'Ministry Team' },
    ]
    for (const member of roster) {
      await expect(leadership.getByRole('heading', { name: member.name })).toBeVisible()
      await expect(leadership.getByText(member.role, { exact: false }).first()).toBeVisible()
    }
  })
})
