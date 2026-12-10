import { motion } from 'framer-motion'
import { CardShowcase } from './CardShowcase'
import { SignupForm } from './SignupForm'

export function Hero() {
  return (
    <section id="top" className="grid-ticks relative border-b border-hair">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="mono inline-block border border-crimson/60 px-3 py-1.5 text-[11px] tracking-[0.16em] text-crimson">
            LIMITED FIRST EDITION · 10,000 PACKS ONLY
          </p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl">
            Spot the Spec.<br /><span className="text-crimson">Own the Drive.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate2">
            Real performance cars. Verified factory specs. Pocket-sized stat battles on 350 GSM FSC-certified holographic stock.
          </p>
          <div className="mt-8 max-w-xl"><SignupForm /></div>
          <ul className="mono mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[11px] uppercase tracking-wider text-slate2">
            <li>$5.99 / 8-Card Foil Pack</li>
            <li aria-hidden className="text-crimson">·</li>
            <li>01/100 Serialized Chase Cards</li>
            <li aria-hidden className="text-crimson">·</li>
            <li>Published Pull Odds</li>
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }}>
          <CardShowcase />
        </motion.div>
      </div>
    </section>
  )
}
