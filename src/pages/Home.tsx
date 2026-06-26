import { Award, Infinity as InfinityIcon, RefreshCw, Zap } from "lucide-react"
import {
  bestSellers,
  categories,
  featured,
  products,
  type Review,
} from "../lib/catalog"
import { useCountUp, useGo, useScrollReveal, useSeo } from "../lib/hooks"
import { Eyebrow, GhostButton, Marquee, PrimaryButton, CTABand } from "../components/ui"
import {
  ProductGrid,
  SectionHeading,
  StarRating,
  TrustRow,
} from "../components/shop"

const HERO = featured(1)[0]

const MARQUEE_ITEMS = [
  "INSTANT DOWNLOAD",
  "NOTION TEMPLATES",
  "AI PROMPT PACKS",
  "DESIGN ASSETS",
  "LIFETIME UPDATES",
  "14-DAY GUARANTEE",
  "SECURE CHECKOUT",
  "YOURS FOREVER",
]

const WHY_POINTS = [
  { icon: Zap, title: "Instant access", text: "Your download link lands the moment you check out — no waiting." },
  { icon: InfinityIcon, title: "Lifetime ownership", text: "Buy once and keep it forever. No subscriptions, no expiry." },
  { icon: Award, title: "Made by pros", text: "Crafted and tested by working designers, builders, and makers." },
  { icon: RefreshCw, title: "Free updates", text: "Every improvement we ship lands in your library at no extra cost." },
]

function Stat({
  target,
  decimals = 0,
  suffix = "",
  label,
}: {
  target: number
  decimals?: number
  suffix?: string
  label: string
}) {
  const [ref, value] = useCountUp(target)
  const display = decimals ? value.toFixed(decimals) : Math.round(value).toString()
  return (
    <div ref={ref} className="border-2 border-ink bg-surface p-4">
      <div className="font-display text-3xl font-extrabold tracking-tight text-ink tnum sm:text-4xl">
        {display}
        <span className="text-signal">{suffix}</span>
      </div>
      <div className="mt-1 font-mono text-[0.68rem] uppercase tracking-wider text-faint">{label}</div>
    </div>
  )
}

function CategoryTile({ id, large }: { id: string; large?: boolean }) {
  const go = useGo()
  const category = categories.find((c) => c.id === id)!
  return (
    <button
      type="button"
      onClick={() => go(`/shop/${category.id}`)}
      className={`group relative overflow-hidden rounded-none border-2 border-ink bg-surface text-left transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard ${
        large ? "sm:col-span-2 sm:row-span-2" : ""
      }`}
    >
      <div className={`relative w-full overflow-hidden bg-surface-2 ${large ? "aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[20rem]" : "aspect-[4/3]"}`}>
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5">
          <span className="font-display text-xl font-extrabold uppercase tracking-tight text-paper sm:text-2xl">
            {category.name}
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-paper/80">{category.tagline}</span>
        </div>
      </div>
    </button>
  )
}

const HOME_REVIEWS: (Review & { product: string })[] = products
  .flatMap((p) => p.reviews.map((r) => ({ ...r, product: p.name })))
  .filter((r) => r.rating === 5)
  .slice(0, 4)

export default function Home() {
  useSeo({
    title: "Alternae — Premium digital products, ready to download",
    description:
      "Shop premium digital products — Notion templates, design assets, AI prompt packs, and courses. Instant download, yours forever.",
    path: "/",
  })
  useScrollReveal()

  const sellers = bestSellers()
  const sellersFilled = sellers.length >= 4 ? sellers : [...sellers, ...featured(4)].slice(0, 4)

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO — industrial poster */}
      <section className="reveal relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <Eyebrow>Digital products · instant download</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
              Premium digital products, ready to <span className="text-signal">download.</span>
            </h1>
            <p className="max-w-xl font-sans text-lg text-muted">
              Notion templates, design assets, AI prompt packs, and courses — built by pros, delivered the second you check out, and yours to keep forever.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryButton to="/shop" tone="signal">
                Browse the shop
              </PrimaryButton>
              <GhostButton to="/about">Our story</GhostButton>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-faint">
              <span>Instant download</span>
              <span className="text-signal">◆</span>
              <span>Yours forever</span>
              <span className="text-signal">◆</span>
              <span>14-day guarantee</span>
            </div>
          </div>

          {/* Right column — bordered product panel */}
          <div className="lg:col-span-5">
            <div className="relative bg-surface border-2 border-ink shadow-hard">
              <div className="flex items-center justify-between border-b-2 border-ink px-4 py-2">
                <span className="font-mono text-xs uppercase tracking-wider text-faint">Featured</span>
                <span className="inline-block bg-signal text-on-signal font-mono text-[0.62rem] font-medium uppercase tracking-wider px-2 py-0.5 border border-ink">
                  Best seller
                </span>
              </div>
              <div className="relative aspect-square overflow-hidden bg-surface-2">
                <img
                  src={HERO.images[0]}
                  alt={HERO.name}
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t-2 border-ink px-4 py-3">
                <div className="flex flex-col">
                  <span className="font-display font-bold tracking-tight text-ink">{HERO.name}</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">{HERO.line}</span>
                </div>
                <StarRating rating={HERO.rating} size={14} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Marquee */}
      <div className="reveal">
        <Marquee items={MARQUEE_ITEMS} />
      </div>

      {/* 3. Best sellers */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading eyebrow="Best sellers" title="Most popular right now" action={{ label: "Shop all", to: "/shop" }} />
          <ProductGrid products={sellersFilled} eagerFirst={2} columns={4} />
        </div>
      </section>

      {/* 4. Category tiles */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading eyebrow="Browse by type" title="Find your category" action={{ label: "Shop all", to: "/shop" }} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:grid-rows-2 lg:grid-cols-3">
            <CategoryTile id={categories[0].id} large />
            <CategoryTile id={categories[1].id} />
            <CategoryTile id={categories[2].id} />
            <CategoryTile id={categories[3].id} />
          </div>
        </div>
      </section>

      {/* 5. Why Alternae / How it works */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-14">
          <div className="bg-surface border-2 border-ink shadow-hard">
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
              <img
                src="/images/brand/about-hero.png"
                alt="The Alternae studio"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <Eyebrow>Why Alternae</Eyebrow>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                Built to use, not just to buy.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_POINTS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex flex-col gap-2 border-l-2 border-ink pl-4">
                  <Icon size={22} className="text-signal" />
                  <h3 className="font-display font-bold tracking-tight text-ink">{title}</h3>
                  <p className="font-sans text-sm text-muted">{text}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat target={12} suffix="k+" label="Happy customers" />
              <Stat target={30} suffix="+" label="Digital products" />
              <Stat target={4.9} decimals={1} label="Average rating" />
              <Stat target={50} suffix="+" label="Countries served" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Reviews */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading eyebrow="Reviews" title="What customers say" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_REVIEWS.map((review, i) => (
              <div
                key={`${review.author}-${i}`}
                className={`flex flex-col gap-4 bg-surface border-2 border-ink rounded-none p-6 ${
                  i === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <StarRating rating={review.rating} size={16} />
                <p className="font-sans text-base text-ink-soft">
                  <span className="font-display font-bold text-ink">“{review.title}.” </span>
                  {review.body}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
                  <span className="font-display font-bold tracking-tight text-ink">{review.author}</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">{review.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Trust row */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <TrustRow />
        </div>
      </section>

      {/* 8. CTA band */}
      <div className="reveal">
        <CTABand />
      </div>
    </div>
  )
}
