import { useEffect } from "react"
import { Download, ShoppingBag, Trash2, X } from "lucide-react"
import { formatPrice } from "../lib/catalog"
import { useCart } from "../lib/cart"
import { useGo } from "../lib/hooks"
import { GhostButton, PrimaryButton } from "./ui"
import { QuantityStepper } from "./shop"

export default function CartDrawer() {
  const go = useGo()
  const { lines, count, subtotal, setQty, remove, isOpen, closeCart } = useCart()

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen, closeCart])

  const browse = () => {
    closeCart()
    go("/shop")
  }

  return (
    <div
      className={`fixed inset-0 z-[60] overflow-hidden ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      {/* Scrim */}
      <button
        type="button"
        aria-label="Close bag"
        tabIndex={isOpen ? 0 : -1}
        onClick={closeCart}
        className={`absolute inset-0 h-full w-full cursor-default bg-ink/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Your bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-surface shadow-hard transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-signal" />
            <span className="font-display font-extrabold uppercase tracking-tight text-ink">Your bag</span>
            <span className="font-mono text-xs uppercase tracking-wider text-faint">({count})</span>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <X size={18} />
          </button>
        </div>

        {/* Lines */}
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center border-2 border-ink bg-surface-2 text-signal">
              <ShoppingBag size={24} />
            </span>
            <p className="font-display font-bold uppercase tracking-tight text-ink">Your bag is empty</p>
            <p className="max-w-xs font-sans text-sm text-muted">
              Find something worth downloading — yours forever, instantly.
            </p>
            <PrimaryButton onClick={browse} tone="signal">
              Browse the shop
            </PrimaryButton>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <div className="flex flex-col gap-4">
              {lines.map((l) => (
                <div key={l.key} className="flex gap-3 border-2 border-ink bg-paper p-3">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden border-2 border-ink bg-surface-2">
                    <img
                      src={l.product.images[0]}
                      alt={l.product.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate font-display font-bold tracking-tight text-ink">
                          {l.product.name}
                        </span>
                        <span className="font-mono text-[0.62rem] uppercase tracking-wider text-faint">
                          {l.variant.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(l.key)}
                        aria-label={`Remove ${l.product.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <QuantityStepper qty={l.qty} onChange={(q) => setQty(l.key, q)} />
                      <span className="font-display font-bold tnum text-ink">{formatPrice(l.lineTotal)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        {lines.length > 0 ? (
          <div className="flex flex-col gap-4 border-t-2 border-ink px-5 py-4">
            <div className="flex items-start gap-2">
              <Download size={18} className="mt-0.5 shrink-0 text-signal" />
              <span className="font-mono text-xs uppercase tracking-wider text-faint">
                Instant download after checkout
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-faint">Subtotal</span>
              <span className="font-display text-xl font-extrabold tnum text-ink">{formatPrice(subtotal)}</span>
            </div>
            <PrimaryButton to="/checkout" onClick={closeCart} tone="signal" className="w-full">
              Checkout
            </PrimaryButton>
            <GhostButton to="/cart" onClick={closeCart} className="w-full">
              View bag
            </GhostButton>
          </div>
        ) : null}
      </aside>
    </div>
  )
}
