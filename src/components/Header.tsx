import { Logo } from './Logo'

export function focusSignup() {
  const el = document.getElementById('signup')
  el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
  window.setTimeout(() => document.getElementById('signup-email')?.focus({ preventScroll: true }), 450)
}

const LINKS = [
  { href: '#cards', label: 'The Cards' },
  { href: '#spec', label: 'Spec Sheet' },
  { href: '#odds', label: 'Pull Odds & Ethics' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-obsidian/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-crimson focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-3" aria-label="RareSpot home">
          <Logo className="h-12 sm:h-16" />
          <span className="mono hidden items-center gap-2 border border-hair bg-carbon px-2 py-1 text-[11px] tracking-widest text-slate2 sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson" aria-hidden />
            SET 01 // GENESIS
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate2 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={focusSignup} className="btn-crimson px-3 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm">
          Claim First-Edition Access
        </button>
      </div>
      <nav aria-label="Sections" className="flex justify-around border-t border-hair md:hidden">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="mono py-2 text-[11px] uppercase tracking-wider text-slate2 hover:text-ink">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
