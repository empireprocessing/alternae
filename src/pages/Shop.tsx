import { useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import {
  categories,
  products,
  productsByCategory,
  sortProducts,
  type SortKey,
} from "../lib/catalog"
import { useGo, useScrollReveal, useSeo } from "../lib/hooks"
import { Eyebrow, GhostButton, PrimaryButton, TickRule, CTABand } from "../components/ui"
import { ProductGrid, TrustRow } from "../components/shop"

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "newest", label: "Newest" },
]

export default function Shop() {
  const { category: categoryParam } = useParams()
  const go = useGo()
  const category = categoryParam ? categories.find((c) => c.id === categoryParam) : undefined
  const invalid = Boolean(categoryParam) && !category

  const [sort, setSort] = useState<SortKey>("featured")

  useSeo({
    title: category
      ? `${category.name} — Alternae`
      : invalid
        ? "Category not found — Alternae"
        : "Shop all digital products — Alternae",
    description: category
      ? `${category.blurb} Instant download, yours forever.`
      : "Browse every Alternae digital product — Notion templates, design assets, AI prompt packs, and courses. Instant download, yours forever.",
    path: category ? `/shop/${category.id}` : "/shop",
  })
  useScrollReveal(categoryParam)

  const sorted = useMemo(
    () => sortProducts(category ? productsByCategory(category.id) : products, sort),
    [category, sort],
  )

  if (invalid) {
    return (
      <div className="overflow-x-clip">
        <section className="border-b-2 border-ink">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>Category not found</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-ink leading-[0.95] sm:text-6xl">
              We couldn&apos;t find that one.
            </h1>
            <p className="max-w-xl font-sans text-lg text-muted">
              The category you&apos;re looking for doesn&apos;t exist or has moved. Browse the full
              catalog instead — every product downloads instantly.
            </p>
            <PrimaryButton to="/shop" tone="signal">
              Browse all products
            </PrimaryButton>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <TrustRow />
        </div>
        <CTABand />
      </div>
    )
  }

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="reveal relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-faint">
            <button type="button" onClick={() => go("/")} className="transition-colors hover:text-signal-deep">
              Home
            </button>
            <ChevronRight size={12} className="text-line-strong" />
            <button type="button" onClick={() => go("/shop")} className="transition-colors hover:text-signal-deep">
              Shop
            </button>
            {category ? (
              <>
                <ChevronRight size={12} className="text-line-strong" />
                <span className="text-ink">{category.name}</span>
              </>
            ) : null}
          </nav>

          <div className="flex flex-col gap-4">
            <Eyebrow>{category ? category.tagline : "Every digital product"}</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-ink leading-[0.95] sm:text-6xl">
              {category ? category.name : "All products"}
            </h1>
            <p className="max-w-2xl font-sans text-lg text-muted">
              {category ? category.blurb : "Notion templates, design assets, AI prompt packs, and courses — built by pros, delivered the second you check out."}
            </p>
          </div>
        </div>
        <TickRule />
      </section>

      {/* Sticky control bar */}
      <div className="sticky top-16 z-30 border-y-2 border-ink bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Category chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => go("/shop")}
              className={`shrink-0 whitespace-nowrap rounded-none border-2 border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                !category ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-ink hover:text-paper"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => go(`/shop/${c.id}`)}
                className={`shrink-0 whitespace-nowrap rounded-none border-2 border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  category?.id === c.id ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-ink hover:text-paper"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Count + sort */}
          <div className="flex shrink-0 items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-faint">
              {sorted.length} {sorted.length === 1 ? "product" : "products"}
            </span>
            <label className="flex items-center gap-2">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-none border-2 border-ink bg-surface px-3 py-2 font-mono text-xs uppercase tracking-wider text-ink focus:border-signal focus:outline-none"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="border-b-2 border-ink">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          {sorted.length > 0 ? (
            <ProductGrid products={sorted} eagerFirst={4} columns={3} />
          ) : (
            <div className="reveal flex flex-col items-start gap-5 border-2 border-ink bg-surface p-8 sm:p-12">
              <Eyebrow>Nothing here yet</Eyebrow>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                No products in this category.
              </h2>
              <p className="max-w-xl font-sans text-base text-muted">
                We&apos;re still stocking this shelf. Browse the full catalog in the meantime.
              </p>
              <GhostButton to="/shop">Browse all products</GhostButton>
            </div>
          )}
        </div>
      </section>

      {/* Trust */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <TrustRow />
        </div>
      </section>

      {/* CTA */}
      <div className="reveal">
        <CTABand />
      </div>
    </div>
  )
}
