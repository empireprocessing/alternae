import puppeteer from "puppeteer-core"
const BASE = "http://localhost:4199"
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const routes = [
  "/", "/shop", "/shop/templates", "/product/notion-life-os", "/product/creators-toolkit-bundle",
  "/cart", "/checkout", "/order-confirmed", "/about", "/contact", "/support",
  "/legal/terms", "/legal/privacy", "/legal/cookies", "/legal/refund", "/legal/delivery",
  "/this-route-does-not-exist",
]
const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu"] })
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844, isMobile: true, deviceScaleFactor: 2, hasTouch: true },
]
let problems = 0
for (const route of routes) for (const vp of viewports) {
  const page = await browser.newPage(); await page.setViewport(vp)
  const consoleErrors = [], pageErrors = []
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text().slice(0, 140)) })
  page.on("pageerror", (e) => pageErrors.push(String(e).slice(0, 140)))
  await page.goto(BASE + route, { waitUntil: "networkidle0", timeout: 25000 })
  await page.evaluate(async () => { for (let y = 0; y <= document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 160)) } window.scrollTo(0, 0) })
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), { timeout: 10000 }).catch(() => {})
  const data = await page.evaluate(() => {
    const de = document.documentElement; const imgs = [...document.images]
    return { h1: document.querySelectorAll("h1").length, overflow: de.scrollWidth - de.clientWidth, broken: imgs.filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc.split("/").pop()), bodyLen: document.body.innerText.length }
  })
  const issues = []
  if (vp.name === "mobile" && data.overflow > 2) issues.push(`H-OVERFLOW +${data.overflow}`)
  if (data.broken.length) issues.push(`BROKEN-IMG ${data.broken.join(",")}`)
  if (data.h1 !== 1) issues.push(`H1=${data.h1}`)
  if (data.bodyLen < 200) issues.push(`THIN ${data.bodyLen}`)
  if (consoleErrors.length) issues.push(`CONSOLE:${consoleErrors[0]}`)
  if (pageErrors.length) issues.push(`PAGEERR:${pageErrors[0]}`)
  if (issues.length) problems += issues.length
  console.log(`${route.padEnd(34)} ${vp.name.padEnd(8)} | ${issues.length ? "⚠ " + issues.join(" | ") : "ok"}`)
  await page.close()
}
await browser.close()
console.log(`\n=== ${problems === 0 ? "ALL CLEAN ✓" : problems + " ISSUE(S)"} ===`)
process.exit(0)
