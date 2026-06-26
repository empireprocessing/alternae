import { Download, ShoppingBag, Trash2 } from "lucide-react"
import { bestSellers, featured, formatPrice } from "../lib/catalog"
import { useCart } from "../lib/cart"
import { useGo, useScrollReveal, useSeo } from "../lib/hooks"
import { Eyebrow, PrimaryButton } from "../components/ui"
import { ProductGrid, QuantityStepper, SectionHeading } from "../components/shop"

export default function Cart() {
  const go = useGo()
  const { lines, subtotal, total, setQty, remove } = useCart()

  useSeo({
    title: "Your bag — Alternae",
    description: "Review the digital products in your bag and check out. Instant download after checkout.",
    path: "/cart",
  })
  useScrollReveal(lines.length)

  const isEmpty = lines.length === 0

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-12">
          <Eyebrow>Your bag</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-ink leading-[0.95] sm:text-6xl">
            Your bag
          </h1>
        </div>
      </section>

      {isEmpty ? (
        /* Empty state */
        <section className="border-b-2 border-ink">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-col items-start gap-5 border-2 border-ink bg-surface p-8 shadow-hard sm:p-12">
              <span className="flex h-14 w-14 items-center justify-center border-2 border-ink bg-surface-2 text-signal">
                <ShoppingBag size={26} />
              </span>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                Your bag is empty.
              </h2>
              <p className="max-w-xl font-sans text-base text-muted">
                Nothing here yet. Browse the shop and find something worth downloading — every
                product is yours forever.
              </p>
              <PrimaryButton to="/shop" tone="signal">
                Browse the shop
              </PrimaryButton>
            </div>

            <div className="flex flex-col gap-6">
              <SectionHeading eyebrow="Best sellers" title="Most popular right now" />
              <ProductGrid products={bestSellers().slice(0, 4)} columns={4} />
            </div>
          </div>
        </section>
      ) : (
        /* Lines + summary */
        <section className="border-b-2 border-ink">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
            {/* Lines */}
            <div className="flex flex-col gap-4">
              {lines.map((l) => (
                <div key={l.key} className="flex gap-4 border-2 border-ink bg-surface p-4">
                  <button
                    type="button"
                    onClick={() => go(`/product/${l.product.slug}`)}
                    aria-label={`View ${l.product.name}`}
                    className="relative h-24 w-24 shrink-0 overflow-hidden border-2 border-ink bg-surface-2"
                  >
                    <img
                      src={l.product.images[0]}
                      alt={l.product.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-col">
                        <button
                          type="button"
                          onClick={() => go(`/product/${l.product.slug}`)}
                          className="truncate text-left font-display font-bold tracking-tight text-ink transition-colors hover:text-signal-deep"
                        >
                          {l.product.name}
                        </button>
                        <span className="font-mono text-xs uppercase tracking-wider text-faint">
                          {l.variant.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(l.key)}
                        aria-label={`Remove ${l.product.name}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                      <QuantityStepper qty={l.qty} onChange={(q) => setQty(l.key, q)} />
                      <span className="font-display font-bold tnum text-ink">{formatPrice(l.lineTotal)}</span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => go("/shop")}
                className="w-fit font-mono text-xs uppercase tracking-wider text-signal-deep underline-offset-4 transition-colors hover:underline"
              >
                ← Continue shopping
              </button>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="flex flex-col gap-5 border-2 border-ink bg-surface p-6 shadow-hard">
                <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink">
                  Order summary
                </h2>

                <div className="flex items-center justify-between font-sans text-sm text-ink-soft">
                  <span>Subtotal</span>
                  <span className="font-display font-bold tnum text-ink">{formatPrice(subtotal)}</span>
                </div>

                <div className="flex items-start gap-2 border-y-2 border-line py-3">
                  <Download size={18} className="mt-0.5 shrink-0 text-signal" />
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">
                    Instant download after checkout
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-display font-bold uppercase tracking-tight text-ink">Total</span>
                  <span className="font-display text-2xl font-extrabold tnum text-ink">{formatPrice(total)}</span>
                </div>

                <PrimaryButton to="/checkout" tone="signal" className="w-full">
                  Checkout
                </PrimaryButton>

                <span className="text-center font-mono text-[0.62rem] uppercase tracking-wider text-faint">
                  Secure checkout · encrypted payment
                </span>
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* You may also like */}
      {!isEmpty ? (
        <section className="border-b-2 border-ink">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
            <SectionHeading eyebrow="More to explore" title="You may also like" />
            <ProductGrid products={featured(4)} columns={4} />
          </div>
        </section>
      ) : null}
    </div>
  )
}
