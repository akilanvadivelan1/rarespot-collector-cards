import { motion, useReducedMotion } from 'framer-motion'
import { Logo } from './Logo'

const SLOTS = [
  ...Array(5).fill('base'), ...Array(2).fill('spec'), 'holo',
] as const

const SLOT_STYLE: Record<string, string> = {
  base: 'border-hair bg-carbon',
  spec: 'border-slate2/60 bg-[#1f1f25]',
  holo: 'border-crimson bg-crimson/15',
}

const ODDS = [
  { tier: 'Base Class', per: '5 per pack', odds: '100% of packs' },
  { tier: 'Spec Rare', per: '2 per pack', odds: '100% of packs' },
  { tier: 'Holo Foil', per: '1 per pack', odds: 'Guaranteed' },
  { tier: 'Apex Holo /100', per: 'Chase slot', odds: '1 in 20 packs', hi: true },
]

const STANDARDS = [
  { t: 'Honest Vehicle Specs', d: 'Every figure verified against manufacturer engineering data. Zero inflated ratings.' },
  { t: 'Published Pull Odds', d: 'Exact rarity distribution printed openly on every 24-pack display box.' },
  { t: '100% FSC-Certified Paper', d: 'Printed on sustainably milled 350 GSM cardstock with soy inks and recyclable wrappers.' },
]

function Pack() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      style={{ perspective: 900 }}
      className="mx-auto w-44 shrink-0 sm:w-52"
      animate={reduce ? undefined : { rotateY: [-14, 14, -14] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="relative drop-shadow-[0_24px_30px_rgba(0,0,0,.8)]">
        <div className="pack-crimp relative flex aspect-[11/18] flex-col items-center justify-between bg-gradient-to-b from-[#2a2a31] via-[#18181c] to-[#0f0f12] px-4 py-8 ring-1 ring-hair">
          <div className="absolute inset-y-0 left-0 w-3 bg-white/5" aria-hidden />
          <div className="absolute inset-x-0 top-[38%] h-12 -skew-y-6 bg-crimson" aria-hidden />
          <p className="mono z-10 text-[9px] tracking-[0.25em] text-slate2">SET 01 // GENESIS</p>
          <Logo className="z-10 h-20 w-20" />
          <div className="z-10 text-center">
            <p className="text-lg font-extrabold leading-none">RARESPOT</p>
            <p className="mono mt-1 text-[9px] tracking-widest text-slate2">8 FOIL CARDS · $5.99</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function PackOdds() {
  return (
    <section id="odds" className="grid-ticks border-b border-hair">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="label !text-crimson">03 // Inside the pack</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">What you pull is printed on the box</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="panel p-5 sm:p-6">
            <h3 className="text-xl font-extrabold">$5.99 8-Card Foil Pack</h3>
            <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row">
              <Pack />
              <div className="w-full">
                <ol className="grid grid-cols-4 gap-2" aria-label="Pack contents, 8 cards">
                  {SLOTS.map((s, i) => (
                    <li key={i} className={`mono flex aspect-[5/7] items-end justify-end border p-1 text-[10px] text-slate2 ${SLOT_STYLE[s]}`}>
                      {String(i + 1).padStart(2, '0')}
                    </li>
                  ))}
                </ol>
                <ul className="mono mt-4 space-y-1.5 text-xs">
                  <li className="flex items-center gap-2"><i className="h-2.5 w-2.5 border border-hair bg-carbon" />5 Base Class</li>
                  <li className="flex items-center gap-2"><i className="h-2.5 w-2.5 border border-slate2/60 bg-[#1f1f25]" />2 Spec Rare</li>
                  <li className="flex items-center gap-2"><i className="h-2.5 w-2.5 border border-crimson bg-crimson/30" />1 Guaranteed Holo Foil</li>
                  <li className="pt-1 text-crimson">+ chance at a /100 Apex Chase</li>
                </ul>
              </div>
            </div>
            <table className="mono mt-8 w-full border-collapse text-left text-xs">
              <caption className="label mb-2 text-left">Set 01 pull odds (target, final figures print on the box)</caption>
              <thead>
                <tr className="border-y border-hair text-slate2">
                  <th scope="col" className="py-2 font-normal">Tier</th>
                  <th scope="col" className="py-2 font-normal">Slot</th>
                  <th scope="col" className="py-2 text-right font-normal">Odds</th>
                </tr>
              </thead>
              <tbody>
                {ODDS.map((o) => (
                  <tr key={o.tier} className="border-b border-hair">
                    <th scope="row" className={`py-2.5 font-bold ${o.hi ? 'text-crimson' : ''}`}>{o.tier}</th>
                    <td className="py-2.5 text-slate2">{o.per}</td>
                    <td className={`py-2.5 text-right ${o.hi ? 'font-bold text-crimson' : ''}`}>{o.odds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="relative border-2 border-slate2/40 bg-gradient-to-br from-[#202026] to-[#121215] p-5 sm:p-6">
            {[['left-2 top-2'], ['right-2 top-2'], ['left-2 bottom-2'], ['right-2 bottom-2']].map(([p]) => (
              <span key={p} className={`absolute ${p} h-2.5 w-2.5 rounded-full border border-slate2/60 bg-obsidian`} aria-hidden />
            ))}
            <div className="flex items-center justify-between border-b border-slate2/30 px-3 pb-3">
              <h3 className="text-xl font-extrabold">Our Three Core Ethical Standards</h3>
              <span className="mono hidden text-[10px] tracking-widest text-slate2 sm:block">PLATE RS-01</span>
            </div>
            <ol className="mt-2 divide-y divide-slate2/20 px-3">
              {STANDARDS.map((s, i) => (
                <li key={s.t} className="flex gap-4 py-5">
                  <span className="mono flex h-9 w-9 shrink-0 items-center justify-center border border-crimson text-sm font-bold text-crimson">{i + 1}</span>
                  <div>
                    <h4 className="font-extrabold">{s.t}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate2">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mono mt-2 border-t border-slate2/30 px-3 pt-3 text-[10px] tracking-widest text-slate2">INSPECTED // APPROVED // SET 01 GENESIS</p>
          </div>
        </div>
      </div>
    </section>
  )
}
