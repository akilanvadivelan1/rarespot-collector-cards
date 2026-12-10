import { motion } from 'framer-motion'

const ITEMS = [
  { n: '01', k: 'CHECKLIST', title: '45-Card Multi-Era Checklist', body: 'Curated across JDM icons, European hypercars, American muscle, and vintage rally legends. One binder, every era.', meta: '45 CARDS / 4 GENRES' },
  { n: '02', k: 'BATTLE', title: 'Head-to-Head Stat Battles', body: 'Compare verified power-to-weight ratios, torque, and 0-60 times with friends at car meets. Highest number wins the round.', meta: 'HP/TON · LB-FT · 0-60' },
  { n: '03', k: 'SCARCITY', title: 'Numbered First-Edition Scarcity', body: 'Set 1: Genesis is strictly capped at 10,000 packs, featuring individually stamped /100 Apex Holo chase variants.', meta: '10,000 PACKS · /100 APEX' },
]

export function Breakdown() {
  return (
    <section id="spec" className="border-b border-hair">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="label !text-crimson">02 // The problem</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">From the Street to Your Sleeve</h2>
        <p className="mt-4 max-w-2xl text-slate2">
          Most car collectibles sit in a case and say nothing. RareSpot cards carry real numbers you can argue about, trade, and play.
        </p>
        <div className="mt-10 grid border border-hair md:grid-cols-3">
          {ITEMS.map((it, idx) => (
            <motion.article
              key={it.n}
              initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="panel group relative border-0 border-b border-hair p-6 transition-colors hover:bg-[#1b1b20] md:border-b-0 md:border-r md:last:border-r-0"
            >
              <div className="ruler-x absolute inset-x-0 top-0 h-1.5 opacity-70" aria-hidden />
              <div className="mono flex items-center justify-between text-xs text-slate2">
                <span>{it.n}</span><span className="text-crimson">{it.k}</span>
              </div>
              <h3 className="mt-8 text-xl font-extrabold leading-tight">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate2">{it.body}</p>
              <p className="mono mt-8 border-t border-hair pt-3 text-[11px] tracking-wider text-ink">{it.meta}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
