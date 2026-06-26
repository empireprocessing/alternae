import { useState } from "react"
import { CreditCard, Download, Minus, Plus, RefreshCw, Unlock } from "lucide-react"
import { company } from "../lib/site"
import { useScrollReveal, useSeo } from "../lib/hooks"
import { Eyebrow, GhostButton, PrimaryButton } from "../components/ui"

const QUICK = [
  {
    icon: Download,
    title: "Downloads",
    text: "Your links are emailed the instant you check out and shown on your confirmation screen.",
  },
  {
    icon: Unlock,
    title: "Access & updates",
    text: "Everything you buy is yours forever, and most products include free updates for life.",
  },
  {
    icon: RefreshCw,
    title: "Refunds",
    text: "Not the right fit? Our 14-day money-back guarantee has you covered, no fuss.",
  },
  {
    icon: CreditCard,
    title: "Billing",
    text: "One-time payments, never a subscription. Secure, encrypted checkout every time.",
  },
]

const FAQ = [
  {
    q: "How does delivery work?",
    a: "Everything is digital. The moment your payment is confirmed, your download links and access details are emailed to you and shown on the order confirmation screen — usually within seconds. Nothing is shipped.",
  },
  {
    q: "Can I re-download my products later?",
    a: "Yes. Your download links stay available in your confirmation email. If you ever lose them, email us with your order number and we'll resend everything right away.",
  },
  {
    q: "Do products receive updates?",
    a: "Many of our products include free lifetime updates. When we improve a template, asset pack, or course, owners get the new version at no extra cost.",
  },
  {
    q: "What is your refund policy?",
    a: "We offer a 14-day money-back guarantee on digital products. If something isn't right, email us within 14 days of purchase and we'll make it right. See our Refund Policy for full details.",
  },
  {
    q: "What license do I get?",
    a: "Unless a product page states otherwise, your purchase is a personal-use license. Some products — like our icon and UI kits — include a commercial or multi-project license, which is noted clearly on the product page.",
  },
  {
    q: "Do I need an account to buy?",
    a: "No account required. Just check out with your email and your products are delivered there instantly. Keep your confirmation email to re-download any time.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major cards — Visa, Mastercard, American Express, and Discover — through a secure, encrypted checkout. Every purchase is a one-time payment, never a subscription.",
  },
  {
    q: "Can I use products for my team or commercially?",
    a: "For team or commercial use, choose products that include a commercial license, or reach out and we'll help you find the right option. Reselling or redistributing the downloads themselves isn't permitted.",
  },
  {
    q: "I didn't get my confirmation email — what now?",
    a: "Check your spam, junk, and promotions folders first, and confirm you entered the correct email at checkout. Still nothing? Contact us and we'll get your links to you straight away.",
  },
]

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-2 border-ink bg-surface">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">{q}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink text-ink">
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-t-2 border-ink px-5 py-4 font-sans text-base text-ink-soft">{a}</p>
        </div>
      </div>
    </div>
  )
}

export default function Support() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  useSeo({
    title: "Support — Alternae",
    description:
      "Help with downloads, access, updates, refunds, billing, and licensing for your Alternae digital products. Answers to common questions.",
    path: "/support",
  })
  useScrollReveal()

  return (
    <div className="overflow-x-clip">
      <section className="reveal relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-5 py-16 sm:px-8 sm:py-24">
          <Eyebrow>Help center</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
            Support &amp; <span className="text-signal">answers.</span>
          </h1>
          <p className="max-w-xl font-sans text-lg text-muted">
            Everything you need to know about downloads, access, refunds, and billing — and a real
            team behind it if you still need a hand.
          </p>
        </div>
      </section>

      {/* Quick info */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col gap-3 border-2 border-ink bg-surface p-6">
                <Icon size={26} className="text-signal" />
                <h2 className="font-display text-lg font-bold tracking-tight text-ink">{title}</h2>
                <p className="font-sans text-sm text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="reveal border-b-2 border-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 font-sans text-base text-muted">
                Can&rsquo;t find what you&rsquo;re looking for? Our team replies within one business
                day.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-8">
            {FAQ.map((item, i) => (
              <FaqItem
                key={item.q}
                q={item.q}
                a={item.a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Still need help */}
      <section className="reveal">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col items-start gap-6 border-2 border-ink bg-surface p-8 shadow-hard sm:p-12">
            <div className="flex flex-col gap-3">
              <Eyebrow>Still need help?</Eyebrow>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                We&rsquo;re one message away
              </h2>
              <p className="max-w-xl font-sans text-base text-muted">
                Tell us what&rsquo;s going on and we&rsquo;ll sort it out — or keep browsing the
                shop. Reach us any time at{" "}
                <a href={`mailto:${company.email}`} className="font-medium text-signal-deep underline underline-offset-2">
                  {company.email}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryButton to="/contact" tone="signal">
                Contact support
              </PrimaryButton>
              <GhostButton to="/shop">Browse the shop</GhostButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
