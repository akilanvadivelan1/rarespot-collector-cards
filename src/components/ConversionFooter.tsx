import { useState, type FormEvent } from 'react'
import { useWaitlist } from '../useWaitlist'
import { Logo } from './Logo'

export function ConversionBanner() {
  const [email, setEmail] = useState('')
  const { result, error, submit, reset } = useWaitlist('shop')
  const onSubmit = (e: FormEvent) => { e.preventDefault(); submit(email) }

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:py-24">
      <div className="panel relative grid gap-8 rounded-2xl border-t-2 border-t-crimson p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="label !text-crimson-soft">Shops and car meets</p>
          <h2 className="display text-chrome mt-3 text-[clamp(1.6rem,3.4vw,2.6rem)] !leading-[1.05]">Want RareSpot Set 1 in your local card shop or car meet?</h2>
          <p className="mt-3 text-slate2">Leave an email and we will send wholesale terms and display box details when Set 1 allocations open.</p>
        </div>
        <div aria-live="polite">
          {result ? (
            <div role="status" className="rounded-lg border border-hair border-l-2 border-l-crimson bg-obsidian p-4">
              <p className="mono text-sm font-bold text-crimson">INQUIRY LOGGED // THANK YOU</p>
              <p className="mt-2 text-sm text-slate2">We saved <span className="mono text-ink">{result.email}</span> on this device and will follow up about shop and meet allocations.</p>
              <button type="button" onClick={() => { reset(); setEmail('') }} className="mono mt-3 text-xs uppercase tracking-widest text-slate2 underline underline-offset-4 hover:text-ink">Add another</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-3">
              <label htmlFor="shop-email" className="label block">Shop or organizer email</label>
              <input id="shop-email" type="email" autoComplete="email" placeholder="shop@example.com" value={email}
                onChange={(e) => setEmail(e.target.value)} className="field" aria-invalid={!!error} aria-describedby={error ? 'shop-err' : undefined} />
              {error && <p id="shop-err" role="alert" className="mono text-xs text-crimson-soft">{error}</p>}
              <button type="submit" className="btn-crimson w-full">Request Wholesale Info</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-hair">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Logo className="h-20" />
          <p className="max-w-xs text-sm text-slate2">Bridging car spotting passion with tactile gameplay</p>
        </div>
        <p className="mono text-xs text-slate2">© {new Date().getFullYear()} RareSpot Collector Cards. Not affiliated with any vehicle manufacturer.</p>
      </div>
    </footer>
  )
}
