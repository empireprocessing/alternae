import { useCallback, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

export function useGo() {
  const navigate = useNavigate()
  return useCallback((path: string) => { navigate(path); window.scrollTo({ top: 0, behavior: "smooth" }) }, [navigate])
}

export function useScrollReveal(dep?: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"))
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } })
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" })
    const vh = window.innerHeight || 800
    els.forEach((el) => { if (el.getBoundingClientRect().top < vh * 0.95) el.classList.add("in"); else io.observe(el) })
    const fallback = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach((el) => {
        if (el.getBoundingClientRect().top < (window.innerHeight || 800)) el.classList.add("in")
      })
    }, 1000)
    return () => { io.disconnect(); window.clearTimeout(fallback) }
  }, [dep])
}

export function useCountUp(target: number, duration = 1600) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [value, setValue] = useState(0)
  const started = useRef(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration); const eased = 1 - Math.pow(1 - p, 3)
            setValue(target * eased); if (p < 1) requestAnimationFrame(tick); else setValue(target)
          }
          requestAnimationFrame(tick)
        }
      })
    }, { threshold: 0.4 })
    io.observe(el); return () => io.disconnect()
  }, [target, duration])
  return [ref, value] as const
}

interface Meta { title: string; description: string; path: string }
export function useSeo({ title, description, path }: Meta) {
  useEffect(() => {
    document.title = title
    const set = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null
      if (!el) { el = document.createElement("meta"); const [, key, val] = selector.match(/\[(.+?)="(.+?)"\]/) || []; if (key && val) el.setAttribute(key, val); document.head.appendChild(el) }
      el.setAttribute(attr, value)
    }
    set('meta[name="description"]', "content", description)
    set('meta[property="og:title"]', "content", title)
    set('meta[property="og:description"]', "content", description)
    set('meta[property="og:url"]', "content", `https://alternae-tech.com${path}`)
  }, [title, description, path])
}
