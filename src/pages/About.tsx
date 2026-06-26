import { Compass, Layers, ShieldCheck, Sparkles } from "lucide-react"
import { categories } from "../lib/catalog"
import { useCountUp, useScrollReveal, useSeo } from "../lib/hooks"
import { CTABand, Eyebrow } from "../components/ui"

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: "Quality over quantity",
    text: "We'd rather ship one product people genuinely rely on than ten they forget. Every release is tested in real workflows before it reaches the shop.",
  },
  {
    icon: Compass,
    title: "Useful by design",
    text: "Beautiful is the baseline. Our templates, assets, and courses are built to be opened, used, and kept — not admired once and abandoned.",
  },
  {
    icon: ShieldCheck,
    title: "Buy once, own it",
    text: "No subscriptions, no lock-in. You pay once, download instantly, and keep what you bought forever — with free updates along the way.",
  },
  {
    icon: Layers,
    title: "Made by makers",
    text: "Everything is crafted by working designers, builders, and writers who use these tools every day. We make what we'd want to buy ourselves.",
  },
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
    <div ref={ref} className="border-2 border-ink bg-surface p-5">
      <div className="font-display text-3xl font-extrabold tracking-tight text-ink tnum sm:text-4xl">
        {display}
        <span className="text-signal">{suffix}</span>
      </div>
      <div className="mt-1 font-mono text-[0.68rem] uppercase tracking-wider text-faint">{label}</div>
    </div>
  )
}

export default function About() {
  useSeo({
    title: "About — Alternae",
    description:
      "Alternae makes premium digital products people actually use — Notion templates, design assets, AI prompt packs, and courses. Here's our story.",
    path: "/about",
  })
  useScrollReveal()

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="reveal relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <Eyebrow>Our story</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
              Premium digital products people actually <span className="text-signal">use.</span>
            </h1>
            <p className="max-w-xl font-sans text-lg text-muted">
              Alternae builds the templates, assets, prompt packs, and courses we always wished
              existed — crafted with care, delivered instantly, and yours to keep forever.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative bg-surface border-2 border-ink shadow-hard">
              <div className="flex items-center justify-between border-b-2 border-ink px-4 py-2">
                <span className="font-mono text-xs uppercase tracking-wider text-faint">Inside Alternae</span>
                <span className="font-mono text-xs uppercase tracking-wider text-signal-deep">Est. 2026</span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
                <img
                  src="/images/brand/about-hero.png"
                  alt="The Alternae studio"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Origin story */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Eyebrow>How it started</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              From scattered files to a real toolkit
            </h2>
          </div>
          <div className="flex flex-col gap-5 font-sans text-base text-ink-soft lg:col-span-8">
            <p>
              Alternae began with a simple frustration: the digital tools we relied on were either
              gorgeous but useless, or powerful but painful to set up. We spent more time fixing
              templates than using them, and more money on subscriptions than the work was worth.
            </p>
            <p>
              So we started making our own — connected Notion systems, clean design assets, prompt
              libraries that actually got results — and sharing them with friends. They worked.
              People stopped tweaking and started shipping. That was the whole point.
            </p>
            <p>
              Today, Alternae is a focused studio of designers, builders, and writers crafting
              premium digital products for people who want to get things done. Everything we sell is
              delivered the instant you check out, backed by a 14-day guarantee, and yours to keep
              forever.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-3">
            <Eyebrow>What we stand for</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              Four principles, every product
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col gap-3 border-2 border-ink bg-surface p-6">
                <Icon size={26} className="text-signal" />
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">{title}</h3>
                <p className="font-sans text-sm text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we make */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-3">
            <Eyebrow>What we make</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              Four categories, one standard
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, i) => (
              <div key={category.id} className="flex flex-col gap-3 border-2 border-ink bg-surface p-6">
                <span className="font-mono text-xs text-signal-deep">
                  {String(i + 1).padStart(2, "0")} —
                </span>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ink">
                  {category.name}
                </h3>
                <p className="font-sans text-sm text-muted">{category.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat target={12} suffix="k+" label="Happy customers" />
            <Stat target={30} suffix="+" label="Digital products" />
            <Stat target={4.9} decimals={1} label="Average rating" />
            <Stat target={50} suffix="+" label="Countries served" />
          </div>
        </div>
      </section>

      <div className="reveal">
        <CTABand />
      </div>
    </div>
  )
}
