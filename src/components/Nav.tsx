import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { Menu, Search, ShoppingBag, X } from "lucide-react"
import { categories } from "../lib/catalog"
import { useGo } from "../lib/hooks"
import { useCart } from "../lib/cart"
import { Wordmark } from "./Logo"

const ANNOUNCEMENTS = [
  "Instant download",
  "Yours forever + free updates",
  "14-day money-back guarantee",
]

export default function Nav() {
  const go = useGo()
  const location = useLocation()
  const { count, lastAddedAt, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const [announce, setAnnounce] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setAnnounce((i) => (i + 1) % ANNOUNCEMENTS.length), 3200)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!lastAddedAt) return
    setBump(true)
    const id = window.setTimeout(() => setBump(false), 300)
    return () => window.clearTimeout(id)
  }, [lastAddedAt])

  // Close mobile panel on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <nav className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="flex h-9 items-center justify-center overflow-hidden bg-ink px-4 text-paper">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em]">
          {ANNOUNCEMENTS[announce]}
        </span>
      </div>

      {/* Header */}
      <header
        className={`border-b-2 transition-colors duration-300 ${
          scrolled ? "border-ink bg-paper/90 backdrop-blur" : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          {/* Left: wordmark */}
          <button type="button" onClick={() => go("/")} aria-label="Alternae home" className="shrink-0">
            <Wordmark />
          </button>

          {/* Center: category links */}
          <div className="hidden items-center gap-6 md:flex">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => go(`/shop/${c.id}`)}
                className="font-mono text-xs uppercase tracking-wider text-ink-soft transition-colors hover:text-signal-deep"
              >
                {c.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go("/shop")}
              className="font-mono text-xs uppercase tracking-wider text-ink-soft transition-colors hover:text-signal-deep"
            >
              Shop all
            </button>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Search the shop"
              onClick={() => go("/shop")}
              className="flex h-10 w-10 items-center justify-center rounded-none border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-10 items-center gap-2 rounded-none border-2 border-ink px-3 text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <ShoppingBag size={18} />
              <span className="hidden font-display text-sm font-bold uppercase tracking-wide sm:inline">Cart</span>
              {count > 0 ? (
                <span
                  className={`absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-none border border-ink bg-signal px-1 font-mono text-[0.62rem] font-bold tabular-nums text-on-signal transition-transform duration-300 ${
                    bump ? "scale-125" : "scale-100"
                  }`}
                >
                  {count}
                </span>
              ) : null}
            </button>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center rounded-none border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {menuOpen ? (
          <div className="border-t-2 border-ink bg-paper md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col px-5 py-2 sm:px-8">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => go(`/shop/${c.id}`)}
                  className="border-b border-line py-3 text-left font-mono text-sm uppercase tracking-wider text-ink-soft transition-colors hover:text-signal-deep"
                >
                  {c.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => go("/shop")}
                className="border-b border-line py-3 text-left font-mono text-sm uppercase tracking-wider text-ink-soft transition-colors hover:text-signal-deep"
              >
                Shop all
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openCart()
                }}
                className="py-3 text-left font-mono text-sm uppercase tracking-wider text-ink-soft transition-colors hover:text-signal-deep"
              >
                Cart {count > 0 ? `(${count})` : ""}
              </button>
            </div>
          </div>
        ) : null}
      </header>
    </nav>
  )
}
