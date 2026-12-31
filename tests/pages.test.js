import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

let server
let browser
let origin

before(async () => {
  server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' })
  origin = `http://127.0.0.1:${server.httpServer.address().port}`
  const args = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']
  if (process.platform === 'win32') args.push('--use-angle=d3d11')
  browser = await chromium.launch({ channel: 'chrome', args }).catch(() => chromium.launch({ channel: 'msedge', args }))
})

after(async () => {
  await browser?.close()
  await server?.close()
})

async function openPage(path) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
  await page.goto(origin + path)
  await page.waitForSelector('main [data-editable]')
  return { page, errors }
}

describe('entire application pages', () => {
  test('HomePage renders all sections, smooth wheel scroll, soda builder, and footer', async () => {
    const { page, errors } = await openPage('/')

    // Header
    assert.equal(await page.textContent('[data-editable="shared-header-name"]'), 'Softspin')
    assert.equal(await page.textContent('[data-editable="shared-header-name"]'), 'Sparkcraft')
    assert.equal(await page.locator('.site-nav a').count(), 4)

    // Hero & smooth wheel scroll
    assert.ok(await page.locator('#forecasts').isVisible())
    const beforeY = await page.evaluate(() => window.scrollY)
    await page.mouse.wheel(0, 400)
    await page.waitForTimeout(300)
    const afterY = await page.evaluate(() => window.scrollY)
    assert.ok(afterY > beforeY, 'wheel scroll should advance scrollY smoothly')

    // Churnhouse, Gallery, Mix, Lineup sections present
    assert.ok(await page.locator('#churnhouse').count() === 1)
    assert.ok(await page.locator('.gallery').count() === 1)
    assert.ok(await page.locator('#build').count() === 1)
    assert.ok(await page.locator('#collection').count() === 1)

    // Soda builder interaction
    await page.locator('#build').scrollIntoViewIfNeeded()
    await page.locator('#build .mix-card').first().click()
    const scoopCountText = await page.textContent('#build .mix-group-head p span:first-child')
    assert.match(scoopCountText, /\/ 3/)

    // Footer text & links match video
    await page.locator('footer.site-footer').scrollIntoViewIfNeeded()
    assert.equal(await page.textContent('[data-editable="shared-footer-word-start"]'), 'Cold')
    assert.equal(await page.textContent('[data-editable="shared-footer-word-end"]'), 'Front')
    assert.equal(
      await page.textContent('[data-editable="shared-footer-legal"]'),
      '© 2026 Coldfront Soda. A concept site; brand and products are fictional.',
    )

    const footerLinks = await page.locator('footer.site-footer ul a').allTextContents()
    assert.deepEqual(footerLinks, [
      'Forecasts',
      'Build a soda',
      'Stockists',
      'Taproom',
      'Collection',
      'Contact',
      'IG',
      'TT',
      'YT',
      'PN',
    ])

    assert.deepEqual(errors, [])
    await page.close()
  })

  test('StockistsPage renders counters and CTA link', async () => {
    const { page, errors } = await openPage('/stockists')

    assert.equal(await page.textContent('[data-editable="stockists-kicker"]'), 'Stockists')
    assert.equal(await page.locator('.stockist').count(), 3)
    assert.equal(await page.textContent('[data-editable="stockists-1-name"]'), 'The Taproom')
    assert.equal(await page.textContent('[data-editable="stockists-2-name"]'), 'Harbour Kiosk')
    assert.equal(await page.textContent('[data-editable="stockists-3-name"]'), 'Market Hall')
    const contactLink = page.locator('main a[href="/contact"]')
    await contactLink.scrollIntoViewIfNeeded()
    assert.ok(await contactLink.isVisible())

    assert.deepEqual(errors, [])
    await page.close()
  })

  test('ContactPage renders unstyled form and validates inputs', async () => {
    const { page, errors } = await openPage('/contact')

    assert.equal(await page.textContent('[data-editable="contact-kicker"]'), 'Contact')
    assert.ok(await page.locator('a[href="mailto:hello@softspin.example"]').isVisible())

    const submitBtn = page.locator('form[data-section-id="contact-form"] button[type="submit"]')

    // Invalid submit marks required fields
    await submitBtn.click()
    assert.equal(await page.getAttribute('#contact-name', 'aria-invalid'), 'true')
    assert.equal(await page.getAttribute('#contact-email', 'aria-invalid'), 'true')
    assert.equal(await page.getAttribute('#contact-requirement', 'aria-invalid'), 'true')

    // Valid submit shows confirmation message
    await page.fill('#contact-name', 'Alex')
    await page.fill('#contact-email', 'alex@example.com')
    await page.fill('#contact-requirement', 'Two scoops of Heatwave')
    await submitBtn.click()
    assert.ok(await page.locator('[data-editable="contact-form-offline"]').isVisible())

    assert.deepEqual(errors, [])
    await page.close()
  })

  test('NotFoundPage renders 404 message and home link', async () => {
    const { page, errors } = await openPage('/non-existent-route')

    assert.equal(await page.textContent('[data-editable="not-found-title"]'), 'Lost in fog.')
    await page.locator('[data-editable="not-found-link"]').click()
    await page.waitForSelector('#forecasts')
    assert.equal(new URL(page.url()).pathname, '/')

    assert.deepEqual(errors, [])
    await page.close()
  })
})
