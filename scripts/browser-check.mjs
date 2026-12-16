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
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'compact-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 640 },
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

async function main() {
  const browser = await chromium.launch()
  const context = await browser.newContext()
  const page = await context.newPage()

  let failures = 0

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
