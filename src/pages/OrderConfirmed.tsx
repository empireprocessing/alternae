import { Check, Download, Inbox, Infinity as InfinityIcon } from "lucide-react"
import { useLocation } from "react-router-dom"
import { company } from "../lib/site"
import { formatPrice } from "../lib/catalog"
import { useSeo } from "../lib/hooks"
import { Eyebrow, GhostButton, PrimaryButton } from "../components/ui"
import { TrustRow } from "../components/shop"

interface ConfirmState {
  orderNumber?: string
  total?: number
  email?: string
}

const STEPS = [
  {
    icon: Check,
    title: "Payment confirmed",
    text: "Your one-time payment went through securely — no subscription, no surprises.",
  },
  {
    icon: Inbox,
    title: "Check your inbox",
    text: "Your download links and access details are on their way to your email right now.",
  },
  {
    icon: InfinityIcon,
    title: "Download & keep forever",
    text: "Download your products and keep them for good, with free updates where included.",
  },
]

export default function OrderConfirmed() {
  const { state } = useLocation()
  const data = (state ?? null) as ConfirmState | null
  const hasOrder = Boolean(data?.orderNumber)

  useSeo({
    title: "Order confirmed — Alternae",
    description: "Thank you for your purchase. Your digital products are ready to download.",
    path: "/order-confirmed",
  })

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-20 text-center sm:px-8 sm:py-24">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <span className="ping-ring absolute inset-0 border-2 border-signal" aria-hidden="true" />
            <span className="relative flex h-20 w-20 items-center justify-center border-2 border-ink bg-signal text-on-signal shadow-hard">
              <Check size={36} strokeWidth={3} />
            </span>
          </div>
          <Eyebrow>{hasOrder ? "Thank you for your order" : "You're all set"}</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
            Order <span className="text-signal">confirmed.</span>
          </h1>

          {hasOrder ? (
            <>
              <div className="grid w-full max-w-md grid-cols-1 gap-px overflow-hidden border-2 border-ink bg-ink sm:grid-cols-2">
                <div className="flex flex-col gap-1 bg-surface p-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">Order number</span>
                  <span className="font-mono text-lg font-medium text-ink">{data!.orderNumber}</span>
                </div>
                <div className="flex flex-col gap-1 bg-surface p-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">Total paid</span>
                  <span className="font-display text-lg font-extrabold tracking-tight text-ink">
                    {typeof data!.total === "number" ? formatPrice(data!.total) : "—"}
                  </span>
                </div>
              </div>
              <p className="max-w-lg font-sans text-base text-muted">
                Your download links and access details have been sent to{" "}
                {data!.email ? (
                  <span className="font-display font-bold text-ink">{data!.email}</span>
                ) : (
                  "your email"
                )}
                . They&rsquo;re yours forever.
              </p>
            </>
          ) : (
            <p className="max-w-lg font-sans text-base text-muted">
              Thanks for shopping with {company.brand}. If you just completed a purchase, your
              download links and access details are on their way to your email. Need a hand? Our
              support team is here for you.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton to="/shop" tone="signal">
              <Download size={18} />
              Keep shopping
            </PrimaryButton>
            <GhostButton to="/support">Visit support</GhostButton>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="border-b-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-3">
            <Eyebrow>What happens next</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              From checkout to forever
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex flex-col gap-3 border-2 border-ink bg-surface p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-signal-deep">{String(i + 1).padStart(2, "0")} —</span>
                  <Icon size={22} className="text-signal" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">{title}</h3>
                <p className="font-sans text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Trust */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <TrustRow />
        </div>
      </section>
    </div>
  )
}
