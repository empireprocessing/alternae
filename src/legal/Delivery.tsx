import LegalLayout, { LegalLink } from "./LegalLayout"
import { company } from "../lib/site"

export default function Delivery() {
  return (
    <LegalLayout
      title="Delivery & Access"
      updated="June 2026"
      current="delivery"
      description="How Alternae delivers digital products instantly and how to access them forever."
    >
      <p>
        Every product from <strong>{company.legalName}</strong> is delivered{" "}
        <strong>digitally and instantly</strong>. There is no physical item and nothing is shipped —
        the moment your payment is confirmed, your products are ready.
      </p>

      <h2>1. Instant delivery</h2>
      <p>
        As soon as you complete checkout, your <strong>download links and access details</strong>{" "}
        are emailed to the address you provided and shown on your order confirmation screen. Most
        customers have everything within seconds.
      </p>

      <h2>2. Re-downloading your products</h2>
      <p>
        Your download links remain available from your confirmation email. If you need them again,
        keep that email handy, or simply contact us at{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> with your order number and we&rsquo;ll
        resend your links.
      </p>

      <h2>3. Access duration &amp; updates</h2>
      <p>
        What you buy is <strong>yours forever</strong>. Many products also include{" "}
        <strong>free updates</strong> — when we improve a product, owners get the new version at no
        extra cost. There&rsquo;s no subscription and no expiry.
      </p>

      <h2>4. No physical shipping</h2>
      <p>
        Because all of our products are digital, we never ship a physical item and there are no
        shipping fees or delivery addresses to enter. Everything happens online.
      </p>

      <h2>5. Didn&rsquo;t get your email?</h2>
      <p>
        If your confirmation email hasn&rsquo;t arrived within a few minutes:
      </p>
      <ul>
        <li>Check your spam, junk, or promotions folders.</li>
        <li>Confirm you entered the correct email address at checkout.</li>
        <li>
          Still nothing? Email <a href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
          <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a> and we&rsquo;ll get your links
          to you right away.
        </li>
      </ul>

      <h2>6. Related policies</h2>
      <p>
        Covered by our 14-day guarantee — see the{" "}
        <LegalLink to="/legal/refund">Refund Policy</LegalLink>. Your purchase is also subject to our{" "}
        <LegalLink to="/legal/terms">Terms of Service</LegalLink>. {company.legalName},{" "}
        {company.address}.
      </p>
    </LegalLayout>
  )
}
