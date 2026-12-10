import { motion } from 'framer-motion'
import { CardShowcase } from './CardShowcase'
import { SignupForm } from './SignupForm'

export function Hero({ webgl }: { webgl: boolean }) {
  return (
    <section id="top" data-scene="hero" className="relative">
      <div
        className={`mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:pt-28 ${webgl ? 'pt-[52svh]' : 'pt-32'}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 rounded-2xl bg-obsidian/70 p-1 backdrop-blur-sm lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
        >
          <p className="mono inline-block rounded-full border border-crimson/60 px-3 py-1.5 text-[10px] tracking-[0.16em] text-crimson-soft sm:text-[11px]">
            LIMITED FIRST EDITION · 10,000 PACKS ONLY
          </p>
          <h1 className="display mt-6 text-[clamp(2.3rem,5.6vw,5rem)]">
            <span className="text-chrome block">On the street,</span>
            <span className="text-red block">into your pocket.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate2 sm:text-lg">
            Real performance cars. Verified factory specs. Pocket-sized stat battles on 350 GSM FSC-certified holographic stock.
          </p>
          <div className="mt-8 max-w-xl">
            <SignupForm />
          </div>
          <ul className="mono mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[11px] uppercase tracking-wider text-slate2">
            <li>$5.99 / 8-Card Foil Pack</li>
            <li aria-hidden className="text-crimson">·</li>
            <li>01/100 Serialized Chase Cards</li>
            <li aria-hidden className="text-crimson">·</li>
            <li>Published Pull Odds</li>
          </ul>
        </motion.div>
        {/* With WebGL, the 3D card deck renders here from the fixed canvas. */}
        {!webgl && <CardShowcase />}
      </div>
      <p className="mono pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-slate2 lg:block">
        Scroll to open the set
      </p>
    </section>
  )
}
