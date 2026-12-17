import { createRequire } from 'node:module'

import { chromium } from 'playwright'

const require = createRequire(import.meta.url)
const PORT = 4173
const BASE = `http://localhost:${PORT}`

const routes = [
  '/',
  '/team',
  '/team/adam',
  '/projects',
  '/projects/commonground-portal',
  '/contact',
]

const viewports = [
  { name: 'wide-1920', width: 1920, height: 1080 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'compact-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-375', width: 375, height: 667 },
  { name: 'mobile-320', width: 320, height: 640 },
]

async function injectAxe(page) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
}

async function checkRoute(page, route) {
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(200)

  if ((await page.evaluate(() => typeof window.axe)) === 'undefined') {
    await injectAxe(page)
  }

  const overflow = await page.evaluate(() => {
    const doc = document.documentElement
    return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth }
  })
  const hasHorizontalOverflow = overflow.scrollWidth > overflow.clientWidth + 1

  const axeAvailable = await page.evaluate(() => typeof window.axe)
  if (axeAvailable === 'undefined') {
    throw new Error('axe-core tidak termuat; pastikan injectAxe berhasil')
  }
  const results = await page.evaluate(() =>
    window.axe.run(document, { resultTypes: ['violations'] })
  )
  if (!results) {
    throw new Error('axe.run tidak mengembalikan hasil')
  }
  const violations = results.violations || []

  return {
    route,
    title: await page.title(),
    hasHorizontalOverflow,
    violations: violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => node.target.join(' ')),
    })),
  }
}

async function checkKeyboardNavigation(page) {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  const toggle = page.locator('button.cg-nav-toggle')
  await toggle.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(80)
  const expanded = await toggle.getAttribute('aria-expanded')
  await page.keyboard.press('Tab')
  const firstLinkFocused = await page.evaluate(() => {
    const active = document.activeElement
    return {
      isNavLink: Boolean(active?.closest?.('#primary-nav-menu a')),
      label: active?.textContent?.trim() || '',
    }
  })
  const focusStyle = await page.evaluate(() => {
    const style = window.getComputedStyle(document.activeElement)
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      boxShadow: style.boxShadow,
    }
  })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(80)
  const collapsed = await toggle.getAttribute('aria-expanded')
  const focusReturned = await page.evaluate(
    () => document.activeElement === document.querySelector('button.cg-nav-toggle')
  )
  const visibleFocus =
    (focusStyle.outlineStyle !== 'none' && focusStyle.outlineWidth !== '0px') ||
    (focusStyle.boxShadow && focusStyle.boxShadow !== 'none')
  return {
    expanded: expanded === 'true',
    collapsed: collapsed === 'false',
    firstLinkFocused,
    focusReturned,
    visibleFocus,
    focusStyle,
  }
}

async function main() {
  const browser = await chromium.launch()
  const context = await browser.newContext()
  const page = await context.newPage()

  let failures = 0

  const keyboard = await checkKeyboardNavigation(page)
  const keyboardPass = Boolean(
    keyboard.expanded &&
    keyboard.collapsed &&
    keyboard.firstLinkFocused.isNavLink &&
    keyboard.focusReturned &&
    keyboard.visibleFocus
  )
  if (!keyboardPass) failures += 1
  console.log(
    `[keyboard-mobile-390] / | toggle=${keyboard.expanded ? 'open' : 'FAIL'} | escape=${keyboard.collapsed ? 'close' : 'FAIL'} | focus-return=${keyboard.focusReturned ? 'pass' : 'FAIL'} | focus-ring=${keyboard.visibleFocus ? 'pass' : 'FAIL'}`
  )

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })

    for (const route of routes) {
      const result = await checkRoute(page, route)
      const overflowFail = result.hasHorizontalOverflow
      const blocking = result.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      )
      if (overflowFail || blocking.length > 0) {
        failures += 1
      }
      console.log(
        `[${viewport.name}] ${route} | overflow=${overflowFail} | axe=${blocking.length ? 'FAIL' : 'pass'} | violations=${result.violations.length}`
      )
      for (const violation of result.violations) {
        console.log(`   - ${violation.id} (${violation.impact}) ${violation.nodes.join(', ')}`)
      }
    }
  }

  await browser.close()
  process.exitCode = failures > 0 ? 1 : 0
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
