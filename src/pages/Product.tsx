import { useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { Check, ChevronRight, Download, Infinity as InfinityIcon, ShieldCheck } from "lucide-react"
import {
  findProduct,
  relatedProducts,
  categoryName,
  formatPrice,
} from "../lib/catalog"
import { useCart } from "../lib/cart"
import { useGo, useScrollReveal, useSeo } from "../lib/hooks"
import { Eyebrow, GhostButton, PrimaryButton } from "../components/ui"
import {
  AddToCartButton,
  Badge,
  Price,
  ProductGrid,
  QuantityStepper,
  SectionHeading,
  StarRating,
} from "../components/shop"

type TabKey = "overview" | "specs" | "included"

const TABS: { key: TabKey; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "specs", label: "Specs" },
  { key: "included", label: "What's included" },
]

export default function Product() {
  const { slug } = useParams()
  const go = useGo()
  const { openCart } = useCart()
  const product = findProduct(slug ?? "")

  useSeo({
    title: product ? `${product.name} — Alternae` : "Product not found — Alternae",
    description: product ? product.summary : "This product could not be found.",
    path: product ? `/product/${product.slug}` : "/product",
  })
  useScrollReveal(slug)

  const [mainImage, setMainImage] = useState(product?.images[0] ?? "")
  const [variantId, setVariantId] = useState(product?.variants[0]?.id ?? "")
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState<TabKey>("overview")

  const related = useMemo(() => (product ? relatedProducts(product) : []), [product])

  if (!product) {
    return (
      <div className="overflow-x-clip">
        <section className="border-b-2 border-ink">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>404 — not found</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-ink leading-[0.95] sm:text-6xl">
              We couldn&apos;t find that product.
            </h1>
            <p className="max-w-xl font-sans text-lg text-muted">
              The link may be broken or the product may have moved. Browse the full catalog instead.
            </p>
            <PrimaryButton to="/shop" tone="signal">
              Browse all products
            </PrimaryButton>
          </div>
        </section>
      </div>
    )
  }

  const saving = product.compareAt && product.compareAt > product.price ? product.compareAt - product.price : 0
  const scrollToReviews = () => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })

  return (
    <div className="overflow-x-clip pb-20 lg:pb-0">
      {/* Breadcrumb */}
      <div className="border-b-2 border-ink">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-5 py-4 font-mono text-xs uppercase tracking-wider text-faint sm:px-8"
        >
          <button type="button" onClick={() => go("/")} className="transition-colors hover:text-signal-deep">
            Home
          </button>
          <ChevronRight size={12} className="text-line-strong" />
          <button type="button" onClick={() => go("/shop")} className="transition-colors hover:text-signal-deep">
            Shop
          </button>
          <ChevronRight size={12} className="text-line-strong" />
          <button
            type="button"
            onClick={() => go(`/shop/${product.category}`)}
            className="transition-colors hover:text-signal-deep"
          >
            {categoryName(product.category)}
          </button>
          <ChevronRight size={12} className="text-line-strong" />
          <span className="truncate text-ink">{product.name}</span>
        </nav>
      </div>

      {/* Top: gallery + buy box */}
      <section className="border-b-2 border-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square overflow-hidden border-2 border-ink bg-surface-2">
              <img
                src={mainImage}
                alt={product.name}
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {product.badges && product.badges.length > 0 ? (
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                  {product.badges.map((b) => (
                    <Badge key={b} tone={b === "New" ? "ink" : "signal"}>
                      {b}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-3">
              {product.images.map((img, i) => {
                const active = img === mainImage
                return (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setMainImage(img)}
                    aria-label={`View image ${i + 1} of ${product.name}`}
                    aria-pressed={active}
                    className={`relative h-20 w-20 shrink-0 overflow-hidden border-2 bg-surface-2 transition-colors ${
                      active ? "border-signal" : "border-ink hover:border-signal-deep"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Buy box */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            <span className="font-mono text-xs uppercase tracking-wider text-faint">{product.line}</span>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-ink leading-[0.95] sm:text-5xl">
              {product.name}
            </h1>
            <p className="font-sans text-lg text-muted">{product.tagline}</p>

            <button
              type="button"
              onClick={scrollToReviews}
              className="flex w-fit items-center gap-2 transition-opacity hover:opacity-70"
            >
              <StarRating rating={product.rating} size={18} />
              <span className="font-mono text-xs uppercase tracking-wider text-signal-deep underline-offset-2 hover:underline">
                {product.rating.toFixed(1)} · {product.reviewCount.toLocaleString()} reviews
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <Price price={product.price} compareAt={product.compareAt} className="text-2xl" />
              {saving > 0 ? <Badge tone="signal">Save {formatPrice(saving)}</Badge> : null}
            </div>

            {/* License / edition selector */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-faint">License</span>
              {product.variants.length > 1 ? (
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const active = v.id === variantId
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVariantId(v.id)}
                        aria-pressed={active}
                        className={`rounded-none border-2 border-ink px-4 py-2 font-display text-sm font-bold uppercase tracking-wide transition-colors ${
                          active ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-ink hover:text-paper"
                        }`}
                      >
                        {v.name}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <span className="inline-flex w-fit items-center gap-2 rounded-none border-2 border-ink bg-surface-2 px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-ink">
                  {product.variants[0]?.name}
                </span>
              )}
            </div>

            {/* Quantity + actions */}
            <div className="flex flex-wrap items-center gap-3">
              <QuantityStepper qty={qty} onChange={setQty} />
              <AddToCartButton product={product} variantId={variantId} qty={qty} className="flex-1" />
            </div>
            <GhostButton onClick={openCart} className="w-full">
              View bag
            </GhostButton>

            {/* Reassurance row */}
            <div className="grid grid-cols-3 gap-3 border-t-2 border-ink pt-4">
              {[
                { icon: Download, label: "Instant download" },
                { icon: InfinityIcon, label: "Yours forever" },
                { icon: ShieldCheck, label: "Secure checkout" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                  <Icon size={20} className="text-signal" />
                  <span className="font-mono text-[0.62rem] uppercase tracking-wider text-faint">{label}</span>
                </div>
              ))}
            </div>

            {/* Summary + highlights */}
            <p className="font-sans text-base text-ink-soft">{product.summary}</p>
            <ul className="flex flex-col gap-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 font-sans text-sm text-ink-soft">
                  <Check size={18} className="mt-0.5 shrink-0 text-signal" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Details tabs */}
      <section className="border-b-2 border-ink">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap gap-2 border-b-2 border-ink">
            {TABS.map((t) => {
              const active = t.key === tab
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  aria-pressed={active}
                  className={`-mb-0.5 rounded-none border-2 border-b-0 px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wide transition-colors ${
                    active ? "border-ink bg-ink text-paper" : "border-transparent bg-transparent text-faint hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>

          <div className="pt-8">
            {tab === "overview" ? (
              <div className="flex max-w-3xl flex-col gap-4">
                {product.description.map((p, i) => (
                  <p key={i} className="font-sans text-base leading-relaxed text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            ) : null}

            {tab === "specs" ? (
              <div className="grid grid-cols-1 gap-px border-2 border-ink bg-ink sm:grid-cols-2">
                {product.specs.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1 bg-surface p-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-faint">{s.label}</span>
                    <span className="font-display font-bold tracking-tight text-ink">{s.value}</span>
                  </div>
                ))}
              </div>
            ) : null}

            {tab === "included" ? (
              <ol className="flex max-w-2xl flex-col gap-3">
                {product.inTheBox.map((item, i) => (
                  <li key={item} className="flex items-center gap-4 border-2 border-ink bg-surface p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink bg-signal font-display font-bold text-on-signal">
                      {i + 1}
                    </span>
                    <span className="font-display font-bold tracking-tight text-ink">{item}</span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:flex-row lg:gap-12">
          {/* Aggregate */}
          <div className="flex shrink-0 flex-col items-start gap-3 lg:w-72">
            <Eyebrow>Reviews</Eyebrow>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-6xl font-extrabold tracking-tight text-ink tnum">
                {product.rating.toFixed(1)}
              </span>
              <span className="font-mono text-sm uppercase tracking-wider text-faint">/ 5</span>
            </div>
            <StarRating rating={product.rating} size={20} />
            <span className="font-mono text-xs uppercase tracking-wider text-faint">
              Based on {product.reviewCount.toLocaleString()} reviews
            </span>
          </div>

          {/* Review cards */}
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            {product.reviews.map((r, i) => (
              <div key={`${r.author}-${i}`} className="flex flex-col gap-3 border-2 border-ink bg-surface p-6">
                <StarRating rating={r.rating} size={16} />
                <h3 className="font-display font-bold tracking-tight text-ink">{r.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-ink-soft">{r.body}</p>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
                  <span className="font-display font-bold tracking-tight text-ink">{r.author}</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">
                    {r.location} · {r.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 ? (
        <section className="border-b-2 border-ink">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
            <SectionHeading title="You might also like" />
            <ProductGrid products={related} columns={3} />
          </div>
        </section>
      ) : null}

      {/* Sticky mobile add-to-cart bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-paper/95 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3 px-5 py-3">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-display font-bold tracking-tight text-ink">{product.name}</span>
            <Price price={product.price} compareAt={product.compareAt} />
          </div>
          <AddToCartButton product={product} variantId={variantId} qty={qty} className="shrink-0" />
        </div>
      </div>
    </div>
  )
}
