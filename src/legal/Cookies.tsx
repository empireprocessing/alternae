import LegalLayout, { LegalLink } from "./LegalLayout"
import { company } from "../lib/site"

export default function Cookies() {
  return (
    <LegalLayout
      title="Cookie Policy"
      updated="June 2026"
      current="cookies"
      description="How and why Alternae uses cookies, and how you can manage them."
    >
      <p>
        This Cookie Policy explains how <strong>{company.legalName}</strong> uses cookies and similar
        technologies on {company.domain}. Cookies are small text files stored on your device that
        help the store work and help us understand how it is used.
      </p>

      <h2>1. Types of cookies we use</h2>
      <ul>
        <li>
          <strong>Essential cookies</strong> — required for core features like your cart, secure
          checkout, and remembering your cookie choice. The store cannot work properly without
          these.
        </li>
        <li>
          <strong>Preference cookies</strong> — remember choices you make, such as your region, so
          your next visit is smoother.
        </li>
        <li>
          <strong>Analytics cookies</strong> — help us understand which pages and products are
          popular so we can improve the store. This data is aggregated.
        </li>
        <li>
          <strong>Marketing cookies</strong> — may be used to measure the effectiveness of our
          campaigns. These are only set with your consent.
        </li>
      </ul>

      <h2>2. Managing cookies</h2>
      <p>
        When you first visit, our cookie banner lets you accept or decline non-essential cookies.
        You can also control cookies through your browser settings — most browsers let you block or
        delete cookies. Note that blocking essential cookies may break parts of the store such as
        the cart and checkout.
      </p>

      <h2>3. Related policies</h2>
      <p>
        For how we handle the data collected through cookies, see our{" "}
        <LegalLink to="/legal/privacy">Privacy Policy</LegalLink>. Your use of the store is also
        subject to our <LegalLink to="/legal/terms">Terms of Service</LegalLink>.
      </p>

      <h2>4. Contact</h2>
      <p>
        Questions about our use of cookies? Email{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
        <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>. {company.legalName},{" "}
        {company.address}.
      </p>
    </LegalLayout>
  )
}
