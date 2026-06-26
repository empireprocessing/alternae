import LegalLayout, { LegalLink } from "./LegalLayout"
import { company } from "../lib/site"

export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="June 2026"
      current="privacy"
      description="How Alternae collects, uses, and protects your personal information."
    >
      <p>
        This Privacy Policy explains how <strong>{company.legalName}</strong> (&ldquo;
        {company.brand}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and protects
        your personal information when you visit {company.domain} or buy our digital products. We
        keep it simple: we collect only what we need to run the store and deliver your purchases.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Order information</strong> — your name, email address, and billing country when
          you check out.
        </li>
        <li>
          <strong>Payment information</strong> — processed securely by our payment provider. We do
          not store full card numbers on our servers.
        </li>
        <li>
          <strong>Usage data</strong> — basic analytics such as pages visited and device type, used
          to improve the store.
        </li>
        <li>
          <strong>Communications</strong> — messages you send us through the contact form or by
          email.
        </li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To process your order and deliver your download links and access details.</li>
        <li>To send order confirmations, receipts, and product updates.</li>
        <li>To provide customer support and respond to your questions.</li>
        <li>To detect fraud, secure the store, and meet legal obligations.</li>
        <li>To improve our products and the shopping experience.</li>
      </ul>

      <h2>3. Sharing with processors</h2>
      <p>
        We share data only with trusted service providers who help us run the store, and only to
        the extent they need it:
      </p>
      <ul>
        <li>
          <strong>Payment processors</strong> — to take payment securely.
        </li>
        <li>
          <strong>Email &amp; delivery providers</strong> — to send your download links and
          receipts.
        </li>
        <li>
          <strong>Analytics providers</strong> — to understand and improve site usage.
        </li>
      </ul>
      <p>
        <strong>We do not sell your personal information.</strong> We never trade or rent your data
        to third parties for their own marketing.
      </p>

      <h2>4. Cookies</h2>
      <p>
        We use cookies and similar technologies as described in our{" "}
        <LegalLink to="/legal/cookies">Cookie Policy</LegalLink>.
      </p>

      <h2>5. Data security</h2>
      <p>
        We use encryption in transit and reasonable technical and organizational measures to protect
        your data. No method of transmission or storage is completely secure, but we work to keep
        your information safe.
      </p>

      <h2>6. Data retention</h2>
      <p>
        We keep order and billing records for as long as needed to fulfill your purchase, provide
        support, and comply with legal, tax, and accounting requirements. When data is no longer
        needed, we delete or anonymize it.
      </p>

      <h2>7. Children</h2>
      <p>
        Our store is intended for adults. We do not knowingly collect information from children
        under 18, and our products are not directed to them.
      </p>

      <h2>8. Your rights (EEA / GDPR)</h2>
      <p>
        If you are in the European Economic Area, you have the right to access, correct, delete,
        restrict, or port your personal data, and to object to certain processing. You may also
        withdraw consent at any time and lodge a complaint with your local data-protection
        authority.
      </p>

      <h2>9. Your rights (California / CCPA)</h2>
      <p>
        If you are a California resident, you have the right to know what personal information we
        collect, to request its deletion, and to opt out of the sale of personal information. As
        noted above, <strong>we do not sell personal information</strong>. We will not discriminate
        against you for exercising these rights.
      </p>

      <h2>10. Contact</h2>
      <p>
        To exercise any of these rights or ask a privacy question, email{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
        <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>. {company.legalName},{" "}
        {company.address}.
      </p>
    </LegalLayout>
  )
}
