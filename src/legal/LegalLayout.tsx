import { type ReactNode } from "react"
import { useGo, useSeo } from "../lib/hooks"
import { Eyebrow } from "../components/ui"

type LegalKey = "terms" | "privacy" | "cookies" | "refund" | "delivery"

export function LegalLink({ to, children }: { to: string; children: ReactNode }) {
  const go = useGo()
  return (
    <button
      type="button"
      onClick={() => go(to)}
      className="font-medium text-signal-deep underline underline-offset-2"
    >
      {children}
    </button>
  )
}

const DOCS: { key: LegalKey; label: string; to: string }[] = [
  { key: "terms", label: "Terms of Service", to: "/legal/terms" },
  { key: "privacy", label: "Privacy Policy", to: "/legal/privacy" },
  { key: "cookies", label: "Cookie Policy", to: "/legal/cookies" },
  { key: "refund", label: "Refund Policy", to: "/legal/refund" },
  { key: "delivery", label: "Delivery & Access", to: "/legal/delivery" },
]

export default function LegalLayout({
  title,
  updated,
  current,
  description,
  children,
}: {
  title: string
  updated: string
  current: LegalKey
  description: string
  children: ReactNode
}) {
  const go = useGo()
  useSeo({ title: `${title} — Alternae`, description, path: `/legal/${current}` })

  return (
    <div className="overflow-x-clip">
      <section className="relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-5 py-14 sm:px-8 sm:py-20">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
            {title}
          </h1>
          <p className="font-mono text-xs uppercase tracking-wider text-faint">Last updated {updated}</p>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-faint">Policies</p>
              <nav className="flex flex-col border-2 border-ink bg-surface">
                {DOCS.map((doc, i) => {
                  const active = doc.key === current
                  return (
                    <button
                      key={doc.key}
                      type="button"
                      onClick={() => go(doc.to)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-3 text-left font-display text-sm font-bold uppercase tracking-wide transition-colors ${
                        i > 0 ? "border-t-2 border-ink" : ""
                      } ${active ? "bg-ink text-paper" : "text-ink hover:bg-surface-2"}`}
                    >
                      {doc.label}
                    </button>
                  )
                })}
              </nav>
            </div>
          </aside>

          <article className="legal-prose lg:col-span-9">{children}</article>
        </div>
      </section>
    </div>
  )
}
