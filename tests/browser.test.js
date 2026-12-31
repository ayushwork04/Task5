// Runs the production build (npm run build first) in Chrome or Edge.
import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const SIZES = { mobile: [390, 844], tablet: [768, 1024], desktop: [1280, 756] }
const ROUTES = ['/', '/stockists', '/contact', '/missing-page']
let server
let browser
let origin

before(async () => {
  server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' })
  origin = `http://127.0.0.1:${server.httpServer.address().port}`
  const args = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']
  // Headless Chrome on Windows draws WebGL on the processor unless told to use the graphics card.
  if (process.platform === 'win32') args.push('--use-angle=d3d11')
  browser = await chromium.launch({ channel: 'chrome', args }).catch(() => chromium.launch({ channel: 'msedge', args }))
})
after(async () => {
  await browser?.close()
  await server?.close()
})

async function open(path, size = 'desktop', options = {}, prepare) {
  const [width, height] = SIZES[size]
  const page = await browser.newPage({ viewport: { width, height }, ...options })
  const problems = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()))
  page.on('requestfailed', (request) => problems.push(`failed ${request.url()}`))
  page.on('response', (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`))
  await prepare?.(page)
  await page.goto(origin + path)
  await page.waitForSelector('main [data-editable]')
  return { page, problems }
}
const scrollTo = async (page, selector, fraction, wait = 1600) => {
  await page.evaluate(([s, f]) => {
    const box = document.querySelector(s).getBoundingClientRect()
    window.scrollTo(0, box.top + scrollY + f * (box.height - innerHeight))
  }, [selector, fraction])
  await page.waitForTimeout(wait)
}
// Pinned sections: position 2 is scene 2 at rest, 2.6 is on the way to scene 3.
const SCENES = { '#forecasts': 6.12, '#churnhouse': 9.35 }
const toScene = (page, section, position, wait) => scrollTo(page, section, position / SCENES[section], wait)
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)

/** Text without a marker, unmarked images and repeated identities in the live document. */
const audit = (page) => page.evaluate(() => {
  const unmarked = []
  const walker = document.createTreeWalker(document.querySelector('#root'), NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const text = walker.currentNode.data.trim()
    const parent = walker.currentNode.parentElement
    // The badge ring and ticker loops mirror a marked source; their syncing is tested below.
    const mirror = parent.closest('.badge-letters, .ticker-group[aria-hidden="true"]')
    if (/[a-z]/i.test(text) && !mirror && !parent.closest('[data-editable], textarea, script, style')) unmarked.push(text)
  }
  document.querySelectorAll('img:not([data-editable])').forEach((img) => unmarked.push(img.src))
  const twice = (name) => {
    const list = [...document.querySelectorAll(`[${name}]`)].map((node) => node.getAttribute(name))
    return list.filter((value, i) => list.indexOf(value) !== i)
  }
  const orphans = [...document.querySelectorAll('[data-editable]')].filter((node) => !node.closest('[data-section-id]')).map((node) => node.dataset.editable)
  return { unmarked, repeated: [...twice('data-editable'), ...twice('data-section-id')], orphans }
})

describe('every route', { concurrency: 4 }, () => {
  for (const size of Object.keys(SIZES)) {
    for (const route of ROUTES) {
      test(`${route} at ${size} size`, async () => {
        const { page, problems } = await open(route, size)
        const height = await page.evaluate(() => document.documentElement.scrollHeight)
        for (let y = 0; y < height; y += SIZES[size][1] * 1.7) {
          await page.evaluate((top) => window.scrollTo(0, top), y)
          await page.waitForTimeout(110)
        }
        await page.waitForTimeout(500)
        assert.ok((await overflow(page)) <= 0, 'page scrolls sideways')
        assert.deepEqual(await audit(page), { unmarked: [], repeated: [], orphans: [] })
        const broken = await page.evaluate(() => [...document.images].filter((img) => img.complete && !img.naturalWidth).map((img) => img.src))
        assert.deepEqual(broken, [])
        assert.deepEqual(problems, [])
        await page.close()
      })
    }
  }
})

describe('behaviour', { concurrency: 4 }, () => {
  test('content replaced while mounted survives scrolling, re-rendering and animation', async () => {
    const { page, problems } = await open('/')
    await page.waitForTimeout(1800)
    const fields = { 'home-hero-golden-hour-title-1': 'A replacement heading', 'home-churnhouse-cream-title-1': 'Swapped', 'home-mix-title-1': 'New words' }
    await page.evaluate((map) => {
      for (const [key, text] of Object.entries(map)) document.querySelector(`[data-editable="${key}"]`).textContent = text
      document.querySelector('[data-editable="home-hero-golden-hour-cone"]').src = '/images/bottle-monsoon.webp'
      document.querySelector('[data-editable="home-churnhouse-labels-sheet"]').src = '/images/cap-monsoon.webp'
    }, fields)
    await toScene(page, '#forecasts', 1.15, 2000)
    const state = await page.evaluate(() => {
      const line = document.querySelector('[data-editable="home-hero-golden-hour-title-1"]').parentElement
      const cone = document.querySelector('[data-editable="home-hero-golden-hour-cone"]')
      const ribbon = cone.parentElement.querySelector('.ribbon-front')
      const pixels = ribbon.width ? ribbon.getContext('2d').getImageData(0, 0, ribbon.width, ribbon.height).data.some((v) => v) : false
      return { shift: new DOMMatrix(getComputedStyle(line).transform).f, cone: cone.getBoundingClientRect().height, pixels }
    })
    assert.ok(Math.abs(state.shift) < 1, 'heading reveal finished in place')
    assert.ok(state.cone > 300)
    assert.ok(state.pixels, 'ribbon is drawn around the new image')
    for (const [section, at] of [['#churnhouse', 3.1], ['#churnhouse', 8.1], ['#forecasts', 2.1], ['#forecasts', 1.1]]) await toScene(page, section, at, 1100)
    await scrollTo(page, '#build', 0.3, 900)
    for (const [key, text] of Object.entries(fields)) assert.equal(await page.textContent(`[data-editable="${key}"]`), text)
    assert.match(await page.getAttribute('[data-editable="home-hero-golden-hour-cone"]', 'src'), /monsoon/)
    assert.deepEqual(problems, [])
    await page.close()
  })

  test('content replaced in the source survives a fresh load, navigation and return', async () => {
    const swap = (page) => page.route('**/assets/HomePage-*.js', async (route) => {
      const response = await route.fetch()
      const body = (await response.text()).replace(/(["'`])Melt on\1/, '$1A noticeably longer opening$1').replaceAll('/images/bottle-heatwave.webp', '/images/label-sheet.webp')
      await route.fulfill({ response, body })
    })
    const { page, problems } = await open('/', 'desktop', {}, swap)
    const check = async () => {
      await page.waitForTimeout(2300)
      const first = page.locator('[data-editable="home-hero-heatwave-title-1"]')
      assert.equal(await first.textContent(), 'A noticeably longer opening')
      assert.ok(await first.evaluate((node) => { const box = node.getBoundingClientRect(); return box.width > 50 && box.left >= 0 && getComputedStyle(node).visibility === 'visible' }))
      const image = await page.locator('[data-editable="home-hero-heatwave-cone"]').evaluate((img) => [img.src, img.naturalWidth, getComputedStyle(img).objectFit])
      assert.match(image[0], /label-sheet/)
      assert.ok(image[1] > 0)
      assert.equal(image[2], 'contain')
    }
    await check()
    await page.evaluate(() => document.querySelector('a[href="/contact"]').click())
    await page.waitForSelector('#contact-name')
    await page.goBack()
    await page.waitForSelector('#forecasts')
    await page.evaluate(() => window.scrollTo(0, 0))
    await check()
    assert.ok((await overflow(page)) <= 0)
    assert.deepEqual(problems, [])
    await page.close()
  })

  test('the header colour follows the visible section after fast jumps', async () => {
    const { page } = await open('/')
    await page.waitForTimeout(1200)
    // Waits for the colour to settle, because a busy machine can take longer than a fixed pause.
    const settled = (name) => page.waitForFunction((value) => document.documentElement.style.getPropertyValue('--header-ink') === value, `var(--ink-${name})`, { timeout: 10000 })
    const ink = () => page.evaluate(() => document.documentElement.style.getPropertyValue('--header-ink'))
    await toScene(page, '#forecasts', 2.1, 200)
    await toScene(page, '#churnhouse', 4.15, 1600)
    await settled('caramel')
    const jumped = await ink()
    await scrollTo(page, '#build', 0.2, 900)
    await toScene(page, '#forecasts', 2.1, 200)
    await scrollTo(page, '#build', 0.2, 2000)
    await settled('default')
    assert.deepEqual([jumped, await ink()], ['var(--ink-caramel)', 'var(--ink-default)'])
    await page.close()
  })

  test('home animations move only with the scroll position, and reverse with it', async () => {
    const { page, problems } = await open('/')
    // Position, opacity and clipping of everything the scroll timelines move.
    const pose = () => page.evaluate(() => [...document.querySelectorAll('.slide-word, .slide-cone, .slide .floater, .hero .mask-line, .hero .slide-scene, .churn .mask-line, .churn .floater, .churn .step-scene, .drop img, .label-sheet, .label-bottle, .encore-cone, .lineup-cone, .lineup-label, .gallery-track, .mix-group')].map((node) => {
      if (!node.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return 'hidden'
      const style = getComputedStyle(node)
      const [a, b, c, d, e, f] = Object.values(new DOMMatrix(style.transform).toJSON())
      return `${node.className} ${[a, b, c, d, e, f, style.opacity].join(' ')} ${node.style.clipPath}`
    }))
    // Rounding inside the browser may differ by a hair; anything visible may not.
    const changed = (before, after) => before.filter((text, i) => {
      const [x, y] = [text, after[i]].map((value) => value.split(/[^-\w.]+/))
      return x.length !== y.length || x.some((part, k) => part !== y[k] && !(Math.abs(part - y[k]) <= Math.max(0.02, Math.abs(part) * 0.002)))
    })
    const opening = await pose()
    await page.waitForTimeout(1500)
    assert.deepEqual(changed(opening, await pose()), [], 'nothing plays before the visitor scrolls')
    const visit = async (section, position) => {
      if (SCENES[section]) await toScene(page, section, position, 1100)
      else await scrollTo(page, section, position, 1100)
    }
    const stops = [['#forecasts', 0.6], ['#churnhouse', 3.7], ['#churnhouse', 7.7], ['#collection', 0.15]]
    const seen = [opening]
    for (const [section, position] of stops) {
      await visit(section, position)
      const there = await pose()
      assert.notDeepEqual(changed(seen.at(-1), there), [])
      await page.waitForTimeout(700)
      assert.deepEqual(changed(there, await pose()), [], `${section} ${position} keeps moving without scrolling`)
      seen.push(there)
    }
    for (const [section, position] of [['#forecasts', 0], ...stops.slice(0, -1)].reverse()) {
      seen.pop()
      await visit(section, position)
      assert.deepEqual(changed(seen.at(-1), await pose()), [], `${section} ${position} looks different on the way back`)
    }
    assert.deepEqual(problems, [])
    await page.close()
  })

  test('decorative copies follow the text they mirror', async () => {
    const { page } = await open('/')
    const copies = await page.evaluate(async () => {
      const badge = document.querySelector('.badge-source [data-editable]')
      const tick = document.querySelector('.ticker-group [data-editable]')
      badge.textContent = 'Fresh badge'
      tick.textContent = 'Fresh ticker'
      await new Promise((done) => setTimeout(done, 50))
      return [badge.closest('.badge-ring').querySelector('.badge-letters').textContent.trim(), [...tick.closest('.ticker').querySelectorAll('.ticker-group')].map((group) => group.textContent.includes('Fresh ticker'))]
    })
    assert.deepEqual(copies, ['Fresh badge', [true, true, true, true]])
    await page.close()
  })

  test('keyboard focus reaches every control in the mixer and footer', async () => {
    const { page } = await open('/')
    const skipped = await page.evaluate(() => [...document.querySelectorAll('#build :is(a, button):not([hidden]), .site-footer :is(a, button, input)')].filter((node) => {
      node.focus({ preventScroll: true })
      return document.activeElement !== node
    }).map((node) => node.outerHTML.slice(0, 90)))
    assert.deepEqual(skipped, [])
    await page.close()
  })

  test('long copy never causes sideways scrolling', async () => {
    for (const size of ['mobile', 'desktop']) {
      for (const route of ['/', '/stockists', '/contact']) {
        const { page } = await open(route, size, { reducedMotion: 'reduce' })
        await page.evaluate(() => document.querySelectorAll('main [data-editable]:not(img), footer [data-editable]:not(img)').forEach((node) => {
          if (!node.closest('.slide-words, .panel-words, .footer-word')) node.textContent += ` ${node.textContent}`
        }))
        await page.waitForTimeout(300)
        assert.ok((await overflow(page)) <= 0, `${route} ${size}`)
        await page.close()
      }
    }
  })

  test('the palette drives every colour without moving the layout', async () => {
    const { page } = await open('/contact', 'desktop', { reducedMotion: 'reduce' })
    const read = () => page.evaluate(() => {
      const of = (selector, property) => getComputedStyle(document.querySelector(selector))[property]
      const box = document.querySelector('.contact-form').getBoundingClientRect()
      return { colours: [of('body', 'backgroundColor'), of('h1', 'color'), of('.contact-form button', 'backgroundColor'), of('.site-footer', 'backgroundColor'), of('.drip-body', 'fill')], box: [box.x, box.y, box.width, box.height] }
    })
    const old = await read()
    await page.evaluate(() => {
      const names = [...document.styleSheets].flatMap((sheet) => [...sheet.cssRules]).filter((rule) => rule.selectorText === ':root').flatMap((rule) => [...rule.style])
      const probe = document.createElement('i')
      document.body.append(probe)
      for (const name of names.filter((n) => n.startsWith('--'))) {
        const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
        if (CSS.supports('color', value) && !value.startsWith('var')) document.documentElement.style.setProperty(name, 'rgb(10, 120, 90)')
      }
      probe.remove()
    })
    await page.waitForTimeout(500)
    const now = await read()
    assert.deepEqual(now.box, old.box)
    assert.deepEqual([...new Set(now.colours)], ['rgb(10, 120, 90)'])
    await page.close()
  })

  test('reduced motion shows finished content without wipes or loops', async () => {
    const { page, problems } = await open('/', 'desktop', { reducedMotion: 'reduce' })
    await toScene(page, '#forecasts', 2.1, 300)
    const slide = await page.evaluate(() => {
      const visible = [...document.querySelectorAll('.slide.is-visible')]
      return { count: visible.length, id: visible[0].dataset.sectionId, title: visible[0].querySelector('.mask-line').getBoundingClientRect().height, bob: getComputedStyle(document.querySelector('.floater-bob')).animationName }
    })
    assert.deepEqual([slide.count, slide.id, slide.bob], [1, 'home-hero-monsoon', 'none'])
    assert.ok(slide.title > 10)
    assert.deepEqual(problems, [])
    await page.close()
  })

  test('the mobile menu works from the keyboard and returns focus', async () => {
    const { page } = await open('/', 'mobile')
    const toggle = page.locator('.site-header .menu-toggle')
    await toggle.focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.locator('dialog.mobile-menu').evaluate((node) => node.open), true)
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('dialog.mobile-menu').evaluate((node) => node.open), false)
    assert.ok(await toggle.evaluate((node) => node === document.activeElement))
    await toggle.click()
    await page.click('dialog.mobile-menu a[href="/stockists"]')
    await page.waitForSelector('[data-section-id="stockists-intro"]')
    assert.equal(await page.locator('dialog.mobile-menu').evaluate((node) => node.open), false)
    await page.close()
  })

  test('forms validate and never claim a delivery', async () => {
    const { page } = await open('/contact')
    const sent = []
    page.on('request', (request) => request.method() !== 'GET' && sent.push(request.url()))
    await page.click('.contact-form button')
    assert.ok(await page.isVisible('#contact-name-error'))
    assert.ok(await page.isVisible('#contact-email-error'))
    assert.equal(await page.evaluate(() => document.activeElement.id), 'contact-name')
    await page.fill('#contact-name', 'Test Visitor')
    await page.fill('#contact-email', 'visitor@example.com')
    await page.fill('#contact-requirement', 'Two cones')
    await page.click('.contact-form button')
    assert.ok(await page.isHidden('#contact-name-error'))
    assert.match(await page.locator('.contact-form [role="status"]').innerText(), /nothing was sent/)
    await page.fill('#newsletter-email', 'visitor')
    await page.click('.newsletter button')
    assert.ok(await page.isVisible('.newsletter .form-note-error'))
    assert.deepEqual(sent, [])
    await page.close()
  })

  test('the mixer changes the cone and hands the mix to the contact form', async () => {
    const { page, problems } = await open('/')
    await scrollTo(page, '#build', 0.6, 900)
    const scoops = () => page.locator('#build [aria-pressed="true"]').count()
    const count = await scoops()
    await page.locator('#build [aria-pressed="false"]').first().click()
    assert.notEqual(await scoops(), count)
    await page.locator('#build a[href="/contact"], #build .liquid-button').last().click()
    await page.waitForSelector('#contact-requirement')
    assert.ok((await page.inputValue('#contact-requirement')).length > 5)
    assert.deepEqual(problems, [])
    await page.close()
  })

  test('images can be selected and header anchors land on their section', async () => {
    const { page } = await open('/')
    await page.waitForTimeout(2300)
    const hit = await page.evaluate(() => {
      const box = document.querySelector('[data-editable="home-hero-heatwave-cone"]').getBoundingClientRect()
      return document.elementFromPoint(box.left + box.width / 2, box.top + box.height * 0.3).dataset.editable
    })
    assert.equal(hit, 'home-hero-heatwave-cone')
    for (const id of ['churnhouse', 'build', 'collection']) {
      await page.click(`.site-nav a[href="/#${id}"]`)
      await page.waitForTimeout(1500)
      assert.ok(Math.abs(await page.evaluate((s) => document.getElementById(s).getBoundingClientRect().top, id)) < 120, id)
    }
    await page.close()
  })
})
