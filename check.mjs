import { chromium } from 'playwright'

const url = process.argv[2] ?? 'http://localhost:3000/en/account'
const browser = await chromium.launch()
const page = await browser.newPage()
let requests = 0
page.on('request', (request) => {
  if (request.headers()['next-router-prefetch'] === '3') requests++
})
await page.goto(url, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: 'Refresh' }).click()
await page.waitForLoadState('networkidle')
await page.getByRole('link', { name: 'Home' }).click()
await page.getByRole('heading', { name: 'Home' }).waitFor()
await page.waitForTimeout(3000)
console.log('runtime shell prefetch requests in 3 seconds:', requests)
await browser.close()
