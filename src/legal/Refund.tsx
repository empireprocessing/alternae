import LegalLayout, { LegalLink } from "./LegalLayout"
import { company } from "../lib/site"

export default function Refund() {
  return (
    <LegalLayout
      title="Refund Policy"
      updated="June 2026"
      current="refund"
      description="Our 14-day money-back guarantee on digital products and how to request a refund."
    >
      <p>
        We want you to be happy with what you buy. Every digital product from{" "}
        <strong>{company.legalName}</strong> is backed by a{" "}
        <strong>14-day money-back guarantee</strong>. If a product isn&rsquo;t right for you, reach
        out within 14 days of purchase and we&rsquo;ll make it right.
      </p>

      <h2>1. The 14-day guarantee</h2>
      <p>
        You have 14 days from the date of purchase to request a refund. We honor this guarantee in
        good faith — if the product didn&rsquo;t meet your expectations, tell us why and we&rsquo;ll
        process your refund.
      </p>

      <h2>2. How to request a refund</h2>
      <p>
        Email <a href={`mailto:${company.email}`}>{company.email}</a> with your order number and the
        product name. You can find your order number on your confirmation screen and in your receipt
        email. A short note on what went wrong helps us improve.
      </p>

      <h2>3. How refunds are issued</h2>
      <p>
        Approved refunds are returned to your <strong>original payment method</strong>. Funds
        typically arrive within <strong>5&ndash;7 business days</strong>, depending on your bank or
        card provider.
      </p>

      <h2>4. A note on digital products</h2>
      <p>
        Because our products are delivered <strong>instantly</strong> and can be downloaded and kept
        immediately, refunds after substantial download or use are at our discretion. That said, the
        14-day guarantee is honored in good faith — our goal is for you to feel the purchase was
        worth it, and we&rsquo;ll always try to find a fair outcome.
      </p>

      <h2>5. Related policies</h2>
      <p>
        For how products are delivered, see our{" "}
        <LegalLink to="/legal/delivery">Delivery &amp; Access policy</LegalLink>. This policy forms
        part of our <LegalLink to="/legal/terms">Terms of Service</LegalLink>.
      </p>

      <h2>6. Contact</h2>
      <p>
        Need help with a refund? Email{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
        <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>. {company.legalName},{" "}
        {company.address}.
      </p>
    </LegalLayout>
  )
}
