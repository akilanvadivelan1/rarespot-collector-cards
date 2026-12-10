import { AnimatePresence, motion } from 'framer-motion'
import { CARDS, specRows } from '../data'
import { store, useStore } from '../store'
import { CardShowcase } from './CardShowcase'

/** "The Cards": spotlight line-up of the 3 preview cards. The 3D cards follow store.active and store.flipped. */
export function Lineup({ webgl }: { webgl: boolean }) {
  const active = useStore((s) => s.active)
  const flipped = useStore((s) => s.flipped)
  const c = CARDS[active]
  const go = (d: number) => store.set({ active: (active + d + CARDS.length) % CARDS.length, flipped: false })

  if (!webgl) {
    return (
      <section id="cards" data-scene="cards" className="relative px-4 py-28">
        <h2 className="display text-chrome mb-10 text-center text-4xl sm:text-6xl">The Cards</h2>
        <CardShowcase />
      </section>
    )
  }

  return (
    <section id="cards" data-scene="cards" className="relative h-[100svh] min-h-[640px]" aria-labelledby="lineup-title">
      <p className="label absolute inset-x-0 top-24 text-center sm:top-28">
        The cards // Set 01 preview · {String(active + 1).padStart(2, '0')}/{String(CARDS.length).padStart(2, '0')}
      </p>

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-8 text-center sm:pb-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            <p className="mono text-[11px] tracking-[0.2em] text-slate2">
              {c.year} {c.make.toUpperCase()} · {c.code} · {c.genre.toUpperCase()}
            </p>
            <h2 id="lineup-title" className="display text-chrome mt-2 text-[clamp(2.2rem,7vw,5.5rem)]">
              {c.short}
            </h2>
            <p className="mono mt-3 text-xs text-ink sm:text-sm">
              {c.hp} HP <span className="text-slate2">|</span> {c.torque} LB-FT <span className="text-slate2">|</span>{' '}
              {c.zeroSixty.toFixed(1)}s 0-60 <span className="text-slate2">|</span> {c.drive} <span className="text-slate2">|</span>{' '}
              <span className={c.rarity === 'APEX HOLO' ? 'font-bold text-crimson-soft' : 'text-chrome'}>
                {c.rarity}
                {c.rarity === 'APEX HOLO' ? ` ${c.serial}` : ''}
              </span>
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button type="button" className="btn-ghost" onClick={() => go(-1)} aria-label="Previous card">
            ‹ Prev
          </button>
          <button type="button" className="btn-chrome" aria-pressed={flipped} onClick={() => store.set({ flipped: !flipped })}>
            {flipped ? 'Show front' : 'Flip to spec sheet'}
          </button>
          <button type="button" className="btn-ghost" onClick={() => go(1)} aria-label="Next card">
            Next ›
          </button>
        </div>
        <div role="tablist" aria-label="Choose a sample card" className="mt-4 flex gap-2">
          {CARDS.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => store.set({ active: i, flipped: false })}
              className={`mono rounded-full px-3 py-1 text-[10px] tracking-widest transition-colors ${i === active ? 'bg-crimson text-white' : 'border border-hair text-slate2 hover:text-ink'}`}
            >
              {x.code}
            </button>
          ))}
        </div>
        <dl className="sr-only" aria-live="polite">
          <dt>{flipped ? 'Card back: factory spec sheet' : 'Card front'}</dt>
          {specRows(c).map(([k, v]) => (
            <dd key={k}>
              {k}: {v}
            </dd>
          ))}
          <dd>Serial: {c.rarity === 'APEX HOLO' ? c.serial : 'open edition'}</dd>
        </dl>
      </div>
    </section>
  )
}
