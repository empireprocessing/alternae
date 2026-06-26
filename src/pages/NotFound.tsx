import { Compass } from "lucide-react"
import { useSeo } from "../lib/hooks"
import { Eyebrow, GhostButton, PrimaryButton } from "../components/ui"

export default function NotFound() {
  useSeo({
    title: "404 — Page not found · Alternae",
    description: "The page you were looking for doesn't exist. Head back to the Alternae shop.",
    path: "/404",
  })

  return (
    <div className="overflow-x-clip">
      <section className="relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center gap-6 px-5 py-20 text-center sm:px-8">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="font-display text-7xl font-extrabold uppercase leading-[0.9] tracking-tight text-ink sm:text-9xl">
            4<span className="text-signal">0</span>4
          </h1>
          <p className="max-w-md font-sans text-lg text-muted">
            This page took a wrong turn. The link may be broken or the page may have moved — but the
            shop is right where you left it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton to="/" tone="signal">
              <Compass size={18} />
              Back to home
            </PrimaryButton>
            <GhostButton to="/shop">Browse the shop</GhostButton>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-faint">
            Lost? Everything is instant download &amp; yours forever.
          </span>
        </div>
      </section>
    </div>
  )
}
