import { Github, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react"
import { categories } from "../lib/catalog"
import { company } from "../lib/site"
import { useGo } from "../lib/hooks"
import { Wordmark } from "./Logo"
import { NewsletterForm } from "./shop"

function FooterLink({ to, children }: { to: string; children: string }) {
  const go = useGo()
  return (
    <li>
      <button
        type="button"
        onClick={() => go(to)}
        className="font-sans text-sm text-muted transition-colors hover:text-signal-deep"
      >
        {children}
      </button>
    </li>
  )
}

function ColumnHeading({ children }: { children: string }) {
  return <h3 className="font-mono text-xs uppercase tracking-wider text-faint">{children}</h3>
}

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-surface">
      {/* Newsletter band */}
      <div className="border-b-2 border-ink bg-surface-2">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <span className="kicker text-signal-deep">Stay in the loop</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
              New drops, straight to your inbox.
            </h2>
          </div>
          <div className="w-full max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {/* Brand + contact */}
        <div className="flex flex-col gap-4">
          <Wordmark />
          <p className="max-w-xs font-sans text-sm text-muted">
            Premium digital products — templates, design assets, AI prompt packs, and courses. Instant download, yours forever.
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-signal-deep"
              >
                <Mail size={15} className="text-signal" />
                {company.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${company.phone}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-signal-deep"
              >
                <Phone size={15} className="text-signal" />
                {company.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2 font-mono text-xs text-muted">
              <MapPin size={15} className="mt-0.5 shrink-0 text-signal" />
              <span>{company.address}</span>
            </li>
          </ul>
        </div>

        {/* Shop */}
        <div className="flex flex-col gap-4">
          <ColumnHeading>Shop</ColumnHeading>
          <ul className="flex flex-col gap-2">
            {categories.map((c) => (
              <FooterLink key={c.id} to={`/shop/${c.id}`}>
                {c.name}
              </FooterLink>
            ))}
            <FooterLink to="/shop">Shop all</FooterLink>
          </ul>
        </div>

        {/* Company */}
        <div className="flex flex-col gap-4">
          <ColumnHeading>Company</ColumnHeading>
          <ul className="flex flex-col gap-2">
            <FooterLink to="/about">About</FooterLink>
            <FooterLink to="/contact">Contact</FooterLink>
            <FooterLink to="/support">Support</FooterLink>
          </ul>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-4">
          <ColumnHeading>Legal</ColumnHeading>
          <ul className="flex flex-col gap-2">
            <FooterLink to="/legal/terms">Terms</FooterLink>
            <FooterLink to="/legal/privacy">Privacy</FooterLink>
            <FooterLink to="/legal/refund">Refund</FooterLink>
            <FooterLink to="/legal/delivery">Delivery</FooterLink>
            <FooterLink to="/legal/cookies">Cookies</FooterLink>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t-2 border-ink">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
          <p className="font-mono text-xs text-faint">
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {[
              { icon: Twitter, label: "Twitter" },
              { icon: Instagram, label: "Instagram" },
              { icon: Github, label: "GitHub" },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-none border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
