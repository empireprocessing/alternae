import LegalLayout, { LegalLink } from "./LegalLayout"
import { company } from "../lib/site"

export default function Terms() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated="June 2026"
      current="terms"
      description="The terms that govern your purchase and use of digital products from Alternae."
    >
      <p>
        These Terms of Service (the &ldquo;Terms&rdquo;) govern your access to and use of{" "}
        {company.domain} and any digital products, downloads, courses, or services offered by{" "}
        <strong>{company.legalName}</strong> (&ldquo;{company.brand}&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;). By browsing the store, creating an order, or downloading a product, you
        agree to these Terms. If you do not agree, please do not use the store.
      </p>

      <h2>1. Who we are</h2>
      <p>
        {company.legalName} is a digital-products store registered at {company.address}. You can
        reach us any time at <a href={`mailto:${company.email}`}>{company.email}</a> or{" "}
        <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>.
      </p>

      <h2>2. Digital products</h2>
      <p>
        Everything we sell is <strong>digital</strong> — Notion templates, design assets, AI prompt
        packs, ebooks, and courses. There is no physical item and nothing is shipped. Each purchase
        is a <strong>one-time payment, not a subscription</strong>: you are billed once and there
        are no recurring charges.
      </p>

      <h2>3. Delivery &amp; access</h2>
      <p>
        Products are delivered digitally and instantly. Your download links and access details are
        emailed to you and shown on the confirmation screen right after checkout. For full details
        see our <LegalLink to="/legal/delivery">Delivery &amp; Access policy</LegalLink>.
      </p>

      <h2>4. License &amp; permitted use</h2>
      <p>
        Unless a product page states otherwise, your purchase grants you a personal, non-exclusive,
        non-transferable license to use the product for your own purposes. Some products include a
        commercial or multi-project license — where that applies, it is stated clearly on the
        product page.
      </p>
      <ul>
        <li>You may download, keep, and use the files you purchased.</li>
        <li>You may not resell, redistribute, sublicense, or share the downloads.</li>
        <li>You may not present our products, in whole or in part, as your own for sale.</li>
      </ul>

      <h2>5. Intellectual property</h2>
      <p>
        All products, files, designs, text, and branding remain the intellectual property of{" "}
        {company.legalName} or its licensors. Buying a product transfers a license to use it — it
        does not transfer ownership or copyright. Redistribution or resale of any download is
        strictly prohibited.
      </p>

      <h2>6. Refunds</h2>
      <p>
        We offer a <strong>14-day money-back guarantee</strong> on digital products. To request a
        refund, see our <LegalLink to="/legal/refund">Refund Policy</LegalLink>.
      </p>

      <h2>7. Acceptable use</h2>
      <p>
        You agree not to misuse the store — including attempting to gain unauthorized access,
        disrupting the service, scraping content, or using the products for unlawful purposes. You
        must be at least 18 years old to make a purchase.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, {company.legalName} is not liable for indirect,
        incidental, or consequential damages arising from your use of the store or products. Our
        total liability for any claim is <strong>capped at the amount you paid</strong> for the
        product giving rise to the claim. Products are provided &ldquo;as is&rdquo; without
        warranties beyond those required by law.
      </p>

      <h2>9. Privacy &amp; cookies</h2>
      <p>
        Your use of the store is also governed by our{" "}
        <LegalLink to="/legal/privacy">Privacy Policy</LegalLink> and{" "}
        <LegalLink to="/legal/cookies">Cookie Policy</LegalLink>.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These Terms are governed by the laws of {company.governingLaw}, without regard to its
        conflict-of-laws rules. Any disputes will be handled by the competent courts located in
        Colorado.
      </p>

      <h2>11. Changes &amp; contact</h2>
      <p>
        We may update these Terms from time to time; the &ldquo;last updated&rdquo; date above
        reflects the latest version. Questions about these Terms? Contact us at{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> or{" "}
        <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>. {company.legalName},{" "}
        {company.address}.
      </p>
    </LegalLayout>
  )
}
