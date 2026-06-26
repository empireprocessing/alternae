export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return <img src="/images/brand/logo-mark.png" alt="Alternae" className={`rounded-none ${className}`} />
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Logo />
      <span className="font-display font-extrabold tracking-tight text-ink">Alternae</span>
    </span>
  )
}
