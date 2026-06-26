import { type ReactNode } from "react"
import { useGo } from "../lib/hooks"
import { company } from "../lib/site"

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`kicker text-signal-deep ${className}`}>{children}</span>
}

export function PrimaryButton({
  to,
  onClick,
  children,
  className = "",
  tone = "ink",
}: {
  to?: string
  onClick?: () => void
  children: ReactNode
  className?: string
  tone?: "ink" | "signal"
}) {
  const go = useGo()
  const palette = tone === "signal" ? "bg-signal text-on-signal" : "bg-ink text-paper"
  const handleClick = () => {
    onClick?.()
    if (to) go(to)
  }
  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 ${palette} font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </button>
  )
}

export function GhostButton({
  to,
  onClick,
  children,
  className = "",
}: {
  to?: string
  onClick?: () => void
  children: ReactNode
  className?: string
}) {
  const go = useGo()
  const handleClick = () => {
    onClick?.()
    if (to) go(to)
  }
  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 bg-transparent text-ink font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink transition-colors hover:bg-ink hover:text-paper ${className}`}
    >
      {children}
    </button>
  )
}

export function Marquee({ items }: { items: string[] }) {
  const row = (
    <div className="marquee-track flex shrink-0 items-center gap-6 pr-6" aria-hidden="true">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-paper">
          <span>{item}</span>
          <span className="text-signal">◆</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className="flex overflow-hidden bg-ink py-3">
      {row}
      {row}
    </div>
  )
}

export function TickRule({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full border-t-2 border-ink ${className}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="h-2 w-px bg-ink/40" />
        ))}
      </div>
    </div>
  )
}

export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="dot-grid absolute inset-0 opacity-10" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-16 sm:px-8 sm:py-24">
        <span className="kicker text-signal">{company.tagline}</span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-paper">
          Build your toolkit.<br />Download in seconds.
        </h2>
        <p className="max-w-xl font-sans text-base text-paper/70">
          {company.delivery} · {company.access}.
        </p>
        <PrimaryButton to="/shop" tone="signal">
          Browse the shop
        </PrimaryButton>
      </div>
    </section>
  )
}
