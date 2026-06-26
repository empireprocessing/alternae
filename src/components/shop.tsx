import { useState, type ReactNode } from "react"
import { Download, Infinity as InfinityIcon, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Star } from "lucide-react"
import { type Product, formatPrice } from "../lib/catalog"
import { useGo } from "../lib/hooks"
import { useCart } from "../lib/cart"
import { Eyebrow, GhostButton } from "./ui"

export function Price({
  price,
  compareAt,
  className = "",
}: {
  price: number
  compareAt?: number
  className?: string
}) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-display font-bold tnum text-ink">{formatPrice(price)}</span>
      {compareAt && compareAt > price ? (
        <span className="font-mono text-xs tnum text-faint line-through">{formatPrice(compareAt)}</span>
      ) : null}
    </span>
  )
}

export function StarRating({
  rating,
  count,
  size = 16,
  className = "",
}: {
  rating: number
  count?: number
  size?: number
  className?: string
}) {
  const filled = Math.round(rating)
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="inline-flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < filled ? "fill-signal text-signal" : "text-line-strong"}
          />
        ))}
      </span>
      {count != null ? <span className="font-mono text-xs text-faint">({count})</span> : null}
    </span>
  )
}

export function Badge({ children, tone = "signal" }: { children: ReactNode; tone?: "signal" | "ink" }) {
  const palette = tone === "ink" ? "bg-ink text-paper" : "bg-signal text-on-signal"
  return (
    <span className={`inline-block ${palette} font-mono text-[0.62rem] font-medium uppercase tracking-wider px-2 py-0.5 border border-ink`}>
      {children}
    </span>
  )
}

export function QuantityStepper({ qty, onChange }: { qty: number; onChange: (qty: number) => void }) {
  const clamp = (n: number) => Math.max(1, Math.min(99, n))
  return (
    <div className="inline-flex items-center border-2 border-ink rounded-none">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(clamp(qty - 1))}
        className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        <Minus size={16} />
      </button>
      <span className="flex h-10 w-12 items-center justify-center font-display font-bold tnum text-ink border-x-2 border-ink">
        {qty}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(clamp(qty + 1))}
        className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        <Plus size={16} />
      </button>
    </div>
  )
}

export function ProductCard({ product, eager }: { product: Product; eager?: boolean }) {
  const go = useGo()
  const second = product.images[1]
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => go(`/product/${product.slug}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          go(`/product/${product.slug}`)
        }
      }}
      className="group cursor-pointer bg-surface border-2 border-ink rounded-none overflow-hidden transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard"
    >
      <div className="relative aspect-square bg-surface-2 border-b-2 border-ink overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading={eager ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${second ? "group-hover:opacity-0" : ""}`}
        />
        {second ? (
          <img
            src={second}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        ) : null}
        {product.badges && product.badges.length > 0 ? (
          <div className="absolute left-2 top-2 flex flex-wrap gap-1">
            {product.badges.map((b) => (
              <Badge key={b} tone={b === "New" ? "ink" : "signal"}>
                {b}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <span className="font-mono text-xs uppercase tracking-wider text-faint truncate">{product.line}</span>
        <h3 className="font-display font-bold text-lg tracking-tight text-ink line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between gap-2">
          <Price price={product.price} compareAt={product.compareAt} />
          <StarRating rating={product.rating} count={product.reviewCount} size={14} />
        </div>
      </div>
    </div>
  )
}

export function ProductGrid({
  products,
  eagerFirst = 0,
  columns = 3,
}: {
  products: Product[]
  eagerFirst?: number
  columns?: 2 | 3 | 4
}) {
  const colClass = columns === 2 ? "lg:grid-cols-2" : columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
  return (
    <div className={`grid grid-cols-2 ${colClass} gap-4 sm:gap-6`}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} eager={i < eagerFirst} />
      ))}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string
  title: string
  action?: { label: string; to: string }
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-ink">{title}</h2>
      </div>
      {action ? (
        <GhostButton to={action.to} className="px-4 py-2 text-xs">
          {action.label}
        </GhostButton>
      ) : null}
    </div>
  )
}

export function AddToCartButton({
  product,
  variantId,
  qty = 1,
  className = "",
}: {
  product: Product
  variantId: string
  qty?: number
  className?: string
}) {
  const { add } = useCart()
  return (
    <button
      type="button"
      onClick={() => add(product.slug, variantId, qty)}
      className={`inline-flex items-center justify-center gap-2 bg-signal text-on-signal font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 ${className}`}
    >
      <ShoppingBag size={18} />
      Add to cart
    </button>
  )
}

export function NewsletterForm() {
  const [done, setDone] = useState(false)
  const [email, setEmail] = useState("")
  if (done) {
    return (
      <p className="font-mono text-sm uppercase tracking-wider text-signal-deep">
        You&apos;re in — check your inbox.
      </p>
    )
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        aria-label="Email address"
        className="w-full bg-surface border-2 border-ink rounded-none px-4 py-3 text-ink placeholder:text-faint focus:outline-none focus:border-signal"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center justify-center gap-2 bg-signal text-on-signal font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        Subscribe
      </button>
    </form>
  )
}

export function TrustRow() {
  const items = [
    { icon: Download, title: "Instant download", sub: "Delivered after checkout" },
    { icon: InfinityIcon, title: "Yours forever", sub: "With free updates" },
    { icon: ShieldCheck, title: "Secure checkout", sub: "Encrypted payment" },
    { icon: RotateCcw, title: "14-day guarantee", sub: "Money-back promise" },
  ]
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, sub }) => (
        <div key={title} className="flex items-start gap-3 bg-surface border-2 border-ink rounded-none p-4">
          <Icon size={22} className="mt-0.5 shrink-0 text-signal" />
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-ink">{title}</span>
            <span className="font-mono text-xs uppercase tracking-wider text-faint">{sub}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
