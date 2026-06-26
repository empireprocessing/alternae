import { useState } from "react"
import { ArrowUpRight, CheckCircle2, Clock, LifeBuoy, Mail, MapPin } from "lucide-react"
import { company } from "../lib/site"
import { useGo, useScrollReveal, useSeo } from "../lib/hooks"
import { Eyebrow } from "../components/ui"

const TOPICS = ["Order or download help", "Refund request", "Product question", "Licensing & commercial use", "Something else"]

const INPUT = "w-full bg-surface border-2 border-ink rounded-none px-4 py-3 text-ink placeholder:text-faint focus:outline-none focus:border-signal"
const LABEL = "font-mono text-xs uppercase tracking-wider text-faint"

function ContactForm() {
  const go = useGo()
  const [done, setDone] = useState(false)
  const [topic, setTopic] = useState(TOPICS[0])

  if (done) {
    return (
      <div className="flex flex-col items-start gap-4 border-2 border-ink bg-surface p-8 shadow-hard">
        <CheckCircle2 size={36} className="text-signal" />
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">Message sent</h2>
        <p className="font-sans text-base text-muted">
          Thanks for reaching out — we&rsquo;ve got your message and a real person will reply to your
          email shortly, usually within one business day.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="font-mono text-xs uppercase tracking-wider text-signal-deep underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
      className="flex flex-col gap-5 border-2 border-ink bg-surface p-6 shadow-hard sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={LABEL}>Full name</span>
          <input type="text" name="name" required autoComplete="name" placeholder="Alex Rivera" className={INPUT} />
        </label>
        <label className="flex flex-col gap-2">
          <span className={LABEL}>Email</span>
          <input type="email" name="email" required autoComplete="email" placeholder="you@email.com" className={INPUT} />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className={LABEL}>Topic</span>
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className={INPUT}>
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2">
        <span className={LABEL}>Message</span>
        <textarea required rows={6} placeholder="How can we help?" className={`${INPUT} resize-y`} />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 bg-signal text-on-signal font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
      >
        <Mail size={18} />
        Send message
      </button>
      <p className="font-sans text-xs text-faint">
        By sending this message you agree to our{" "}
        <button
          type="button"
          onClick={() => go("/legal/privacy")}
          className="font-medium text-signal-deep underline underline-offset-2"
        >
          Privacy Policy
        </button>
        .
      </p>
    </form>
  )
}

export default function Contact() {
  const go = useGo()
  useSeo({
    title: "Contact — Alternae",
    description:
      "Get in touch with the Alternae team about orders, downloads, refunds, licensing, or anything else. We reply within one business day.",
    path: "/contact",
  })
  useScrollReveal()

  return (
    <div className="overflow-x-clip">
      <section className="reveal relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-5 py-16 sm:px-8 sm:py-24">
          <Eyebrow>We&rsquo;re here to help</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
            Get in <span className="text-signal">touch.</span>
          </h1>
          <p className="max-w-xl font-sans text-lg text-muted">
            Questions about an order, a download, or which product fits your workflow? Send us a note
            — a real person reads every message.
          </p>
        </div>
      </section>

      <section className="reveal">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14">
          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex flex-col gap-5 border-2 border-ink bg-surface p-6">
              <div className="flex items-start gap-3">
                <Mail size={22} className="mt-0.5 shrink-0 text-signal" />
                <div className="flex flex-col">
                  <span className={LABEL}>Email us</span>
                  <a href={`mailto:${company.email}`} className="font-display font-bold tracking-tight text-ink underline underline-offset-2">
                    {company.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t-2 border-ink pt-5">
                <Clock size={22} className="mt-0.5 shrink-0 text-signal" />
                <div className="flex flex-col">
                  <span className={LABEL}>Support hours</span>
                  <span className="font-display font-bold tracking-tight text-ink">Mon–Fri, 9am–6pm MT</span>
                  <span className="font-sans text-sm text-muted">We reply within one business day.</span>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t-2 border-ink pt-5">
                <MapPin size={22} className="mt-0.5 shrink-0 text-signal" />
                <div className="flex flex-col">
                  <span className={LABEL}>Studio</span>
                  <span className="font-sans text-sm text-ink-soft">{company.address}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => go("/support")}
              className="group flex items-center justify-between gap-3 border-2 border-ink bg-surface p-6 text-left transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard"
            >
              <div className="flex items-start gap-3">
                <LifeBuoy size={22} className="mt-0.5 shrink-0 text-signal" />
                <div className="flex flex-col">
                  <span className="font-display font-bold uppercase tracking-tight text-ink">Help center</span>
                  <span className="font-sans text-sm text-muted">Downloads, access, refunds & billing.</span>
                </div>
              </div>
              <ArrowUpRight size={20} className="shrink-0 text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => go("/support")}
              className="group flex items-center justify-between gap-3 border-2 border-ink bg-surface p-6 text-left transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-signal" />
                <div className="flex flex-col">
                  <span className="font-display font-bold uppercase tracking-tight text-ink">Browse the FAQ</span>
                  <span className="font-sans text-sm text-muted">Quick answers to common questions.</span>
                </div>
              </div>
              <ArrowUpRight size={20} className="shrink-0 text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
