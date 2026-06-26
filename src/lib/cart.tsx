import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react"
import { findProduct, type Product, type Variant } from "./catalog"

const STORAGE_KEY = "alternae-cart-v1"

export interface CartLine { key: string; slug: string; variantId: string; qty: number }
export interface ResolvedLine extends CartLine { product: Product; variant: Variant; lineTotal: number }

const lineKey = (slug: string, variantId: string) => `${slug}:${variantId}`
const clampQty = (n: number) => Math.max(1, Math.min(99, Math.round(n)))

type Action =
  | { type: "add"; slug: string; variantId: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "setQty"; key: string; qty: number }
  | { type: "clear" }
  | { type: "hydrate"; lines: CartLine[] }

function reducer(state: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case "add": {
      const key = lineKey(action.slug, action.variantId)
      const existing = state.find((l) => l.key === key)
      if (existing) return state.map((l) => (l.key === key ? { ...l, qty: clampQty(l.qty + action.qty) } : l))
      return [...state, { key, slug: action.slug, variantId: action.variantId, qty: clampQty(action.qty) }]
    }
    case "remove": return state.filter((l) => l.key !== action.key)
    case "setQty": return state.map((l) => (l.key === action.key ? { ...l, qty: clampQty(action.qty) } : l))
    case "clear": return []
    case "hydrate": return action.lines
    default: return state
  }
}

interface CartCtx {
  lines: ResolvedLine[]
  count: number
  subtotal: number
  shipping: number
  taxEstimate: number
  total: number
  freeShippingThreshold: number
  freeShippingRemaining: number
  add: (slug: string, variantId: string, qty?: number) => void
  remove: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  lastAddedAt: number
}

const Ctx = createContext<CartCtx | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, dispatch] = useReducer(reducer, [])
  const [isOpen, setIsOpen] = useState(false)
  const [lastAddedAt, setLastAddedAt] = useState(0)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) dispatch({ type: "hydrate", lines: JSON.parse(stored) })
    } catch { /* ignore */ }
  }, [])

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(raw)) } catch { /* ignore */ }
  }, [raw])

  const lines: ResolvedLine[] = useMemo(() => {
    return raw
      .map((l) => {
        const product = findProduct(l.slug)
        if (!product) return null
        const variant = product.variants.find((v) => v.id === l.variantId) ?? product.variants[0]
        return { ...l, product, variant, lineTotal: product.price * l.qty }
      })
      .filter((x): x is ResolvedLine => Boolean(x))
  }, [raw])

  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0)
  const count = lines.reduce((s, l) => s + l.qty, 0)
  // Digital storefront: instant delivery, no shipping or tax line.
  const shipping = 0
  const taxEstimate = 0
  const total = subtotal + shipping + taxEstimate

  const value: CartCtx = {
    lines, count, subtotal, shipping, taxEstimate, total,
    freeShippingThreshold: 0,
    freeShippingRemaining: 0,
    add: (slug, variantId, qty = 1) => { dispatch({ type: "add", slug, variantId, qty }); setLastAddedAt(Date.now()); setIsOpen(true) },
    remove: (key) => dispatch({ type: "remove", key }),
    setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
    clear: () => dispatch({ type: "clear" }),
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    lastAddedAt,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
