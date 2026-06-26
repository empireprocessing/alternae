import { useEffect, useState } from "react"
import { Cookie } from "lucide-react"
import { useGo } from "../lib/hooks"

const CONSENT_KEY = "alternae-cookie-consent"

export function getConsent(): string | null {
  if (typeof window === "undefined") return null
  try {
    return window.localStorage.getItem(CONSENT_KEY)
  } catch {
    return null
  }
}

export default function CookieBanner() {
  const go = useGo()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!getConsent()) setVisible(true)
  }, [])

  const decide = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value)
    } catch {
      /* ignore */
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 border-2 border-ink bg-surface p-5 shadow-hard sm:flex-row sm:items-center sm:gap-6">
        <div className="flex items-start gap-3">
          <Cookie size={22} className="mt-0.5 shrink-0 text-signal" />
          <div className="flex flex-col gap-1">
            <span className="font-display font-bold uppercase tracking-tight text-ink">We use cookies</span>
            <p className="font-sans text-sm text-muted">
              We use cookies to run the store and improve your experience. Read our{" "}
              <button
                type="button"
                onClick={() => go("/legal/cookies")}
                className="font-medium text-signal-deep underline underline-offset-2"
              >
                Cookie Policy
              </button>
              .
            </p>
          </div>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3 sm:ml-auto sm:w-64">
          <button
            type="button"
            onClick={() => decide("declined")}
            className="inline-flex items-center justify-center gap-2 rounded-none border-2 border-ink bg-transparent px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="inline-flex items-center justify-center gap-2 rounded-none border-2 border-ink bg-ink px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-paper shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
