import fs from "node:fs"
import path from "node:path"
import { Writable } from "node:stream"
import { renderApp } from "./dist-server/entry-server.js"

const productSlugs = [
  "notion-life-os", "digital-planner-2026", "resume-template-kit",
  "minimal-icon-pack", "wallpaper-vault", "ui-kit-pro",
  "prompt-vault", "ai-starter-kit", "chatgpt-productivity-pack",
  "prompt-engineering-masterclass", "notion-mastery-guide", "creators-toolkit-bundle",
]
const categoryIds = ["templates", "design", "ai", "guides"]
const routes = [
  "/", "/shop",
  ...categoryIds.map((c) => `/shop/${c}`),
  ...productSlugs.map((s) => `/product/${s}`),
  "/cart", "/checkout", "/order-confirmed", "/about", "/contact", "/support",
  "/legal/terms", "/legal/privacy", "/legal/cookies", "/legal/refund", "/legal/delivery",
]

const dist = path.resolve("dist")
const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8")
const rootRe = /<div id="root">\s*<\/div>/

function renderRoute(url) {
  return new Promise((resolve, reject) => {
    const chunks = []; let didError = false
    const { pipe } = renderApp(url, {
      onAllReady() {
        const w = new Writable({ write(c, _e, cb) { chunks.push(Buffer.from(c)); cb() } })
        w.on("finish", () => resolve(Buffer.concat(chunks).toString("utf8"))); pipe(w)
      },
      onShellError(err) { didError = true; reject(err) },
      onError(err) { if (!didError) console.error(`  warn ${url}:`, err?.message || err) },
    })
  })
}

let ok = 0
for (const route of routes) {
  try {
    const appHtml = await renderRoute(route)
    if (!rootRe.test(template)) throw new Error('no <div id="root"></div> in dist/index.html')
    const page = template.replace(rootRe, `<div id="root">${appHtml}</div>`)
    const outDir = route === "/" ? dist : path.join(dist, route)
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, "index.html"), page)
    ok++; console.log(`  prerendered ${route}`)
  } catch (err) { console.error(`  FAILED ${route}:`, err?.message || err); process.exitCode = 1 }
}
console.log(`prerender: ${ok}/${routes.length} routes written`)
