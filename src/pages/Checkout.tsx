import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, ArrowRight, Check, Download, Lock, ShieldCheck, ShoppingBag } from "lucide-react"
import { company } from "../lib/site"
import { formatPrice } from "../lib/catalog"
import { useCart } from "../lib/cart"
import { useGo, useScrollReveal, useSeo } from "../lib/hooks"
import { Eyebrow, PrimaryButton } from "../components/ui"

const INPUT =
  "w-full bg-surface border-2 border-ink rounded-none px-4 py-3 text-ink placeholder:text-faint focus:outline-none focus:border-signal"
const LABEL = "font-mono text-xs uppercase tracking-wider text-faint"

const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Ireland",
  "Australia",
  "New Zealand",
  "Germany",
  "France",
  "Spain",
  "Italy",
  "Netherlands",
  "Other",
]

const CARD_BRANDS: { name: string; bg: string; fg: string; label: string }[] = [
  { name: "Visa", bg: "#1a1f71", fg: "#ffffff", label: "VISA" },
  { name: "Mastercard", bg: "#1c1c1c", fg: "#ff5f00", label: "MC" },
  { name: "American Express", bg: "#006fcf", fg: "#ffffff", label: "AMEX" },
  { name: "Discover", bg: "#f47216", fg: "#1c1c1c", label: "DISC" },
]

function CardBrand({ bg, fg, label, name }: { bg: string; fg: string; label: string; name: string }) {
  return (
    <svg viewBox="0 0 48 32" role="img" aria-label={name} className="h-7 w-10 shrink-0">
      <rect x="0.75" y="0.75" width="46.5" height="30.5" rx="3" fill={bg} stroke="#1c1c1c" strokeWidth="1.5" />
      <text
        x="24"
        y="17"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="monospace"
        fontSize="9"
        fontWeight="700"
        fill={fg}
      >
        {label}
      </text>
    </svg>
  )
}

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const onlyDigits = (v: string) => v.replace(/\D/g, "")

export default function Checkout() {
  const navigate = useNavigate()
  const go = useGo()
  const { lines, subtotal, clear } = useCart()
  useSeo({
    title: "Secure checkout — Alternae",
    description: "Complete your purchase securely. Instant download after checkout, yours forever.",
    path: "/checkout",
  })
  useScrollReveal()

  const [step, setStep] = useState<1 | 2>(1)
  // Step 1
  const [email, setEmail] = useState("")
  const [fullName, setFullName] = useState("")
  const [country, setCountry] = useState("")
  // Step 2
  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [expiry, setExpiry] = useState("")
  const [cvc, setCvc] = useState("")
  // Misc
  const [promoInput, setPromoInput] = useState("")
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState("")
  const [agree, setAgree] = useState(false)
  const [showErrors, setShowErrors] = useState(false)

  const discount = promoApplied ? Math.round(subtotal * 0.1 * 100) / 100 : 0
  const total = useMemo(() => Math.max(0, subtotal - discount), [subtotal, discount])

  const step1Valid = emailOk(email) && fullName.trim().length > 1 && country !== ""
  const cardDigits = onlyDigits(cardNumber)
  const step2Valid =
    cardDigits.length >= 15 &&
    cardName.trim().length > 1 &&
    /^\d{2}\/\d{2}$/.test(expiry) &&
    onlyDigits(cvc).length >= 3
  const canPlace = step1Valid && step2Valid && agree

  const formatCardNumber = (v: string) =>
    onlyDigits(v).slice(0, 16).replace(/(.{4})/g, "$1 ").trim()

  const formatExpiry = (v: string) => {
    const d = onlyDigits(v).slice(0, 4)
    return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  }

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === company.promoCode) {
      setPromoApplied(true)
      setPromoError("")
    } else {
      setPromoApplied(false)
      setPromoError("That code isn't valid.")
    }
  }

  const goToPayment = () => {
    setShowErrors(true)
    if (step1Valid) {
      setShowErrors(false)
      setStep(2)
    }
  }

  const placeOrder = () => {
    setShowErrors(true)
    if (!canPlace) return
    const orderNumber = company.orderPrefix + "-" + String(Date.now()).slice(-6)
    navigate("/order-confirmed", { state: { orderNumber, total, email } })
    clear()
  }

  // Empty cart
  if (lines.length === 0) {
    return (
      <div className="overflow-x-clip">
        <section className="relative border-b-2 border-ink">
          <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 px-5 py-20 text-center sm:px-8">
            <span className="flex h-16 w-16 items-center justify-center border-2 border-ink bg-surface shadow-hard">
              <ShoppingBag size={28} className="text-signal" />
            </span>
            <Eyebrow>Secure checkout</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-ink sm:text-6xl">
              Your cart is empty
            </h1>
            <p className="max-w-md font-sans text-base text-muted">
              There&rsquo;s nothing to check out yet. Browse the shop and add a few digital products
              — they&rsquo;re yours the moment you pay.
            </p>
            <PrimaryButton to="/shop" tone="signal">
              Browse the shop
            </PrimaryButton>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="relative border-b-2 border-ink">
        <div className="grid-blueprint grid-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-3 px-5 py-12 sm:px-8 sm:py-16">
          <Eyebrow>Secure checkout</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
            Complete your <span className="text-signal">order.</span>
          </h1>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12">
          {/* FORM */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            {/* Step indicator */}
            <div className="flex items-center gap-3">
              {([
                { n: 1, label: "Information" },
                { n: 2, label: "Payment" },
              ] as const).map((s, i) => {
                const active = step === s.n
                const done = step > s.n
                return (
                  <div key={s.n} className="flex flex-1 items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink font-display text-sm font-bold ${
                        active ? "bg-signal text-on-signal" : done ? "bg-ink text-paper" : "bg-surface text-faint"
                      }`}
                    >
                      {done ? <Check size={16} strokeWidth={3} /> : s.n}
                    </div>
                    <span
                      className={`font-mono text-xs uppercase tracking-wider ${
                        active || done ? "text-ink" : "text-faint"
                      }`}
                    >
                      {s.label}
                    </span>
                    {i === 0 ? <span className="h-0.5 flex-1 bg-ink/20" /> : null}
                  </div>
                )
              })}
            </div>

            {/* STEP 1 — Information */}
            {step === 1 ? (
              <div className="flex flex-col gap-5 border-2 border-ink bg-surface p-6 shadow-hard sm:p-8">
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                  Your information
                </h2>
                <label className="flex flex-col gap-2">
                  <span className={LABEL}>Email address</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className={INPUT}
                  />
                  {showErrors && !emailOk(email) ? (
                    <span className="font-mono text-xs text-signal-deep">Enter a valid email — this is where your downloads go.</span>
                  ) : (
                    <span className="font-sans text-xs text-faint">Your download links are sent here.</span>
                  )}
                </label>
                <label className="flex flex-col gap-2">
                  <span className={LABEL}>Full name</span>
                  <input
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Rivera"
                    className={INPUT}
                  />
                  {showErrors && fullName.trim().length <= 1 ? (
                    <span className="font-mono text-xs text-signal-deep">Please enter your name.</span>
                  ) : null}
                </label>
                <label className="flex flex-col gap-2">
                  <span className={LABEL}>Billing country</span>
                  <select value={country} onChange={(e) => setCountry(e.target.value)} className={INPUT}>
                    <option value="" disabled>
                      Select a country
                    </option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {showErrors && country === "" ? (
                    <span className="font-mono text-xs text-signal-deep">Please select your billing country.</span>
                  ) : null}
                </label>
                <button
                  type="button"
                  onClick={goToPayment}
                  className="inline-flex items-center justify-center gap-2 bg-ink text-paper font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Continue to payment
                  <ArrowRight size={18} />
                </button>
              </div>
            ) : (
              /* STEP 2 — Payment */
              <div className="flex flex-col gap-5 border-2 border-ink bg-surface p-6 shadow-hard sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">Payment</h2>
                  <div className="flex items-center gap-1.5">
                    {CARD_BRANDS.map((b) => (
                      <CardBrand key={b.name} {...b} />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 border-2 border-signal bg-signal-soft px-4 py-2.5">
                  <Lock size={16} className="shrink-0 text-signal-deep" />
                  <span className="font-mono text-xs uppercase tracking-wider text-signal-deep">
                    Demo store — do not enter real card details.
                  </span>
                </div>

                <label className="flex flex-col gap-2">
                  <span className={LABEL}>Card number</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    className={INPUT}
                  />
                  {showErrors && cardDigits.length < 15 ? (
                    <span className="font-mono text-xs text-signal-deep">Enter a valid card number.</span>
                  ) : null}
                </label>

                <label className="flex flex-col gap-2">
                  <span className={LABEL}>Name on card</span>
                  <input
                    type="text"
                    autoComplete="cc-name"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Alex Rivera"
                    className={INPUT}
                  />
                  {showErrors && cardName.trim().length <= 1 ? (
                    <span className="font-mono text-xs text-signal-deep">Enter the name on the card.</span>
                  ) : null}
                </label>

                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-2">
                    <span className={LABEL}>Expiry (MM/YY)</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      placeholder="08/28"
                      maxLength={5}
                      className={INPUT}
                    />
                    {showErrors && !/^\d{2}\/\d{2}$/.test(expiry) ? (
                      <span className="font-mono text-xs text-signal-deep">MM/YY</span>
                    ) : null}
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className={LABEL}>CVC</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      value={cvc}
                      onChange={(e) => setCvc(onlyDigits(e.target.value).slice(0, 4))}
                      placeholder="123"
                      maxLength={4}
                      className={INPUT}
                    />
                    {showErrors && onlyDigits(cvc).length < 3 ? (
                      <span className="font-mono text-xs text-signal-deep">3–4 digits.</span>
                    ) : null}
                  </label>
                </div>

                {/* Legal checkbox */}
                <label className="flex cursor-pointer items-start gap-3 border-t-2 border-ink pt-5">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-signal"
                  />
                  <span className="font-sans text-sm text-ink-soft">
                    I am 18 or older and agree to the{" "}
                    <button type="button" onClick={() => go("/legal/terms")} className="font-medium text-signal-deep underline underline-offset-2">
                      Terms
                    </button>
                    ,{" "}
                    <button type="button" onClick={() => go("/legal/privacy")} className="font-medium text-signal-deep underline underline-offset-2">
                      Privacy Policy
                    </button>
                    ,{" "}
                    <button type="button" onClick={() => go("/legal/refund")} className="font-medium text-signal-deep underline underline-offset-2">
                      Refund Policy
                    </button>
                    ,{" "}
                    <button type="button" onClick={() => go("/legal/delivery")} className="font-medium text-signal-deep underline underline-offset-2">
                      Delivery Policy
                    </button>{" "}
                    and{" "}
                    <button type="button" onClick={() => go("/legal/cookies")} className="font-medium text-signal-deep underline underline-offset-2">
                      Cookie Policy
                    </button>
                    .
                  </span>
                </label>
                {showErrors && !agree ? (
                  <span className="font-mono text-xs text-signal-deep">Please agree to continue.</span>
                ) : null}

                <p className="font-sans text-xs text-faint">
                  Your card will be billed with the descriptor {company.domain}. Questions?{" "}
                  <a href={`mailto:${company.email}`} className="font-medium text-signal-deep underline underline-offset-2">
                    {company.email}
                  </a>{" "}
                  or {company.phoneDisplay}. All sales are digital and delivered instantly.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center justify-center gap-2 bg-transparent text-ink font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    <ArrowLeft size={18} />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={placeOrder}
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-signal text-on-signal font-display font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-none border-2 border-ink shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                  >
                    <Lock size={18} />
                    Place order · {formatPrice(total)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ORDER SUMMARY */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="flex flex-col gap-5 bg-surface border-2 border-ink p-6 shadow-hard">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink">Order summary</h2>
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">
                    {lines.length} item{lines.length > 1 ? "s" : ""}
                  </span>
                </div>

                {/* Line items */}
                <ul className="flex flex-col gap-3 border-t-2 border-ink pt-4">
                  {lines.map((line) => (
                    <li key={line.key} className="flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden border-2 border-ink bg-surface-2">
                        <img
                          src={line.product.images[0]}
                          alt={line.product.name}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center border border-ink bg-ink px-1 font-mono text-[0.6rem] font-medium text-paper">
                          {line.qty}
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-display font-bold tracking-tight text-ink">{line.product.name}</span>
                        <span className="font-mono text-xs uppercase tracking-wider text-faint">{line.variant.name}</span>
                      </div>
                      <span className="font-display font-bold tnum text-ink">{formatPrice(line.lineTotal)}</span>
                    </li>
                  ))}
                </ul>

                {/* Promo */}
                <div className="flex flex-col gap-2 border-t-2 border-ink pt-4">
                  <span className={LABEL}>Promo code</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value)
                        setPromoError("")
                      }}
                      placeholder={company.promoCode}
                      className={`${INPUT} flex-1`}
                    />
                    <button
                      type="button"
                      onClick={applyPromo}
                      className="inline-flex shrink-0 items-center justify-center gap-2 bg-ink text-paper font-display font-bold uppercase tracking-wide text-sm px-5 py-3 rounded-none border-2 border-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-live">
                      <Check size={14} /> {company.promoCode} applied — 10% off
                    </span>
                  ) : promoError ? (
                    <span className="font-mono text-xs text-signal-deep">{promoError}</span>
                  ) : null}
                </div>

                {/* Totals */}
                <div className="flex flex-col gap-2 border-t-2 border-ink pt-4 font-sans text-sm">
                  <div className="flex items-center justify-between text-ink-soft">
                    <span>Subtotal</span>
                    <span className="tnum">{formatPrice(subtotal)}</span>
                  </div>
                  {promoApplied ? (
                    <div className="flex items-center justify-between text-live">
                      <span>Discount (10%)</span>
                      <span className="tnum">−{formatPrice(discount)}</span>
                    </div>
                  ) : null}
                  <div className="flex items-center gap-2 text-muted">
                    <Download size={16} className="shrink-0 text-signal" />
                    <span className="font-mono text-xs uppercase tracking-wider">Instant download after checkout</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t-2 border-ink pt-4">
                  <span className="font-display text-lg font-extrabold uppercase tracking-tight text-ink">Total</span>
                  <span className="font-display text-2xl font-extrabold tracking-tight text-ink tnum">{formatPrice(total)}</span>
                </div>

                <div className="flex items-center gap-2 border-t border-line pt-4">
                  <ShieldCheck size={16} className="shrink-0 text-signal" />
                  <span className="font-mono text-xs uppercase tracking-wider text-faint">Encrypted &amp; secure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
