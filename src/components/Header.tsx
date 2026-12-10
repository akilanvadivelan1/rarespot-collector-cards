import { useEffect, useState } from 'react'
import { Logo } from './Logo'

export function focusSignup() {
  const el = document.getElementById('signup')
  el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
  window.setTimeout(() => document.getElementById('signup-email')?.focus({ preventScroll: true }), 650)
}

const LINKS = [
  { href: '#cards', label: 'The Cards' },
  { href: '#spec', label: 'Spec Sheet' },
  { href: '#odds', label: 'Pull Odds & Ethics' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-hair/70 bg-obsidian/75 backdrop-blur-md' : 'border-b border-transparent'}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded-full focus:bg-crimson focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto grid h-16 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:h-20 sm:px-6">
        <div className="flex items-center gap-5">
          <span className="mono hidden items-center gap-2 rounded-full border border-hair bg-carbon/70 px-3 py-1 text-[10px] tracking-widest text-slate2 sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson" aria-hidden />
            SET 01 // GENESIS
          </span>
          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="mono text-[11px] uppercase tracking-widest text-slate2 transition-colors hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <a href="#top" aria-label="RareSpot Collector Cards, back to top" className="justify-self-center">
          <Logo className="h-11 sm:h-14" />
        </a>
        <div className="flex justify-end">
          <button type="button" onClick={focusSignup} className="btn-crimson px-3 py-2 text-[11px] sm:px-5 sm:py-2.5 sm:text-sm">
            <span className="sm:hidden">Claim Access</span>
            <span className="hidden sm:inline">Claim First-Edition Access</span>
          </button>
        </div>
      </div>
      <nav aria-label="Sections" className="flex justify-center gap-5 pb-2 lg:hidden">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="mono text-[10px] uppercase tracking-wider text-slate2 hover:text-ink">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
