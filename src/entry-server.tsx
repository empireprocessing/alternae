import { createElement } from "react"
import { renderToPipeableStream } from "react-dom/server"
import { StaticRouter } from "react-router-dom/server"
import App from "./App"
import { CartProvider } from "./lib/cart"
export function renderApp(url: string, opts: Parameters<typeof renderToPipeableStream>[1]) {
  return renderToPipeableStream(
    createElement(StaticRouter, { location: url, future: { v7_relativeSplatPath: true } },
      createElement(CartProvider, null, createElement(App))),
    opts,
  )
}
