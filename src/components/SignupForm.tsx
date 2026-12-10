import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GENRES } from '../data'
import { pad, useWaitlist } from '../useWaitlist'

export function SignupForm() {
  const [email, setEmail] = useState('')
  const [genre, setGenre] = useState('')
  const { result, error, submit, reset } = useWaitlist('spotter')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit(email, genre || undefined)
  }

  return (
    <div id="signup" className="w-full">
      <AnimatePresence mode="wait" initial={false}>
        {result ? (
          <motion.div
            key="ok"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="panel relative rounded-2xl border-l-2 border-l-crimson p-5"
          >
            <p className="label">Plate issued</p>
            <p className="mono mt-2 text-2xl font-bold text-crimson sm:text-3xl">SPOTTER #{pad(result.queue)} // VERIFIED</p>
            <p className="mt-3 text-sm text-slate2">
              You are in the Set 1 queue as <span className="mono text-ink">{result.email}</span>. We will email launch access
              in queue order. This queue number is a simulated preview for the MVP.
            </p>
            <button type="button" onClick={() => { reset(); setEmail('') }} className="mono mt-4 text-xs uppercase tracking-widest text-slate2 underline underline-offset-4 hover:text-ink">
              Use another email
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="panel rounded-2xl bg-carbon/85 p-3 backdrop-blur sm:p-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="signup-email" className="label mb-1.5 block">Email</label>
                <input
                  id="signup-email" type="email" autoComplete="email" required placeholder="driver@example.com"
                  value={email} onChange={(e) => setEmail(e.target.value)} className="field"
                  aria-invalid={!!error} aria-describedby={error ? 'signup-err' : undefined}
                />
              </div>
              <div>
                <label htmlFor="signup-genre" className="label mb-1.5 block">Favorite genre (optional)</label>
                <select id="signup-genre" value={genre} onChange={(e) => setGenre(e.target.value)} className="field">
                  <option value="">No preference</option>
                  {GENRES.map((g) => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div className="flex items-end">
                <button type="submit" className="btn-crimson w-full">Join Set 1 Waitlist</button>
              </div>
            </div>
            {error && <p id="signup-err" role="alert" className="mono mt-3 text-xs text-crimson-soft">{error}</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
