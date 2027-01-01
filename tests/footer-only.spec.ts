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
    const jamesPhoto = leadership.locator('img[alt="Pastor James A. Frazier"]')
    await expect(jamesPhoto).toBeVisible()
    await expect(leadership.locator('img[alt="Co-Pastor Lorraine Frazier"]')).toBeVisible()
    await expect(leadership.locator('img[alt="Justin Frazier"]')).toBeVisible()
    await expect(leadership.locator('img[alt*="Annette"]')).toHaveCount(0)
    await expect(leadership.locator('img[alt*="Kay"]')).toHaveCount(0)
    await expect(leadership.getByRole('heading', { name: /Kay Simpson/i })).toHaveCount(0)
    await expect(leadership.getByText('Kay Simpson', { exact: false })).toHaveCount(0)
    for (const member of roster) {
      await expect(leadership.getByRole('heading', { name: member.name })).toBeVisible()
      await expect(leadership.getByText(member.role, { exact: false }).first()).toBeVisible()
    }

    await jamesPhoto.click()
    const lightbox = page.locator('.anb-lightbox')
    await expect(lightbox).toBeVisible()
    await expect(lightbox.locator('img')).toHaveAttribute(
      'src',
      /james-frazier-team-white\.svg/
    )
    await lightbox.getByRole('button', { name: /Back/ }).click()
    await expect(lightbox).toBeHidden()
  })
})
