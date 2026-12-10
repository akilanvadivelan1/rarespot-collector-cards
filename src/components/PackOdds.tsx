import { Logo } from './Logo'

const SLOTS = [...Array(5).fill('base'), ...Array(2).fill('spec'), 'holo'] as const

const SLOT_STYLE: Record<string, string> = {
  base: 'border-hair bg-carbon',
  spec: 'border-chrome-dim/70 bg-[#202126]',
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

/** Flat foil pack, used only when WebGL is unavailable. */
export function PackFallback() {
  return (
    <div className="relative mx-auto flex aspect-[11/18] w-48 flex-col items-center justify-between rounded-md bg-gradient-to-b from-[#2B2C31] via-[#141417] to-[#0B0B0D] px-4 py-8 ring-1 ring-hair">
      <div className="absolute inset-x-0 top-[40%] h-12 -skew-y-6 bg-crimson" aria-hidden />
      <p className="mono z-10 text-[9px] tracking-[0.25em] text-slate2">SET 01 // GENESIS</p>
      <Logo className="z-10 h-auto !w-full max-w-[9rem]" />
      <p className="mono z-10 text-[9px] tracking-widest text-slate2">8 FOIL CARDS · $5.99</p>
    </div>
  )
}

export function OddsEthics() {
  return (
    <section id="odds" className="border-t border-hair">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:py-28">
        <p className="label !text-crimson-soft">Pull odds &amp; ethics</p>
        <h2 className="display text-chrome mt-3 max-w-4xl text-[clamp(2rem,5vw,4rem)]">What you pull is printed on the box</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="panel rounded-2xl p-5 sm:p-7">
            <h3 className="text-xl font-extrabold">$5.99 8-Card Foil Pack</h3>
            <ol className="mt-5 grid grid-cols-8 gap-1.5 sm:gap-2" aria-label="Pack contents, 8 cards">
              {SLOTS.map((s, i) => (
                <li key={i} className={`mono flex aspect-[5/7] items-end justify-end rounded border p-1 text-[9px] text-slate2 ${SLOT_STYLE[s]}`}>
                  {String(i + 1).padStart(2, '0')}
                </li>
              ))}
            </ol>
            <ul className="mono mt-4 grid gap-1.5 text-xs sm:grid-cols-2">
              <li className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm border border-hair bg-carbon" />5 Base Class</li>
              <li className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm border border-chrome-dim/70 bg-[#202126]" />2 Spec Rare</li>
              <li className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm border border-crimson bg-crimson/30" />1 Guaranteed Holo Foil</li>
              <li className="text-crimson-soft">+ chance at a /100 Apex Chase</li>
            </ul>
            <table className="mono mt-7 w-full border-collapse text-left text-xs">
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
                    <th scope="row" className={`py-2.5 font-bold ${o.hi ? 'text-crimson-soft' : ''}`}>{o.tier}</th>
                    <td className="py-2.5 text-slate2">{o.per}</td>
                    <td className={`py-2.5 text-right ${o.hi ? 'font-bold text-crimson-soft' : ''}`}>{o.odds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="relative rounded-2xl border-2 border-chrome-dim/40 bg-gradient-to-br from-[#222328] to-[#111114] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] sm:p-7">
            {['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'].map((p) => (
              <span key={p} className={`absolute ${p} h-2.5 w-2.5 rounded-full border border-chrome-dim/70 bg-obsidian`} aria-hidden />
            ))}
            <div className="flex items-center justify-between border-b border-chrome-dim/30 px-2 pb-3">
              <h3 className="text-xl font-extrabold">Our Three Core Ethical Standards</h3>
              <span className="mono hidden text-[10px] tracking-widest text-slate2 sm:block">PLATE RS-01</span>
            </div>
            <ol className="mt-2 divide-y divide-chrome-dim/20 px-2">
              {STANDARDS.map((s, i) => (
                <li key={s.t} className="flex gap-4 py-5">
                  <span className="mono flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-crimson text-sm font-bold text-crimson-soft">{i + 1}</span>
                  <div>
                    <h4 className="font-extrabold">{s.t}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate2">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mono mt-2 border-t border-chrome-dim/30 px-2 pt-3 text-[10px] tracking-widest text-slate2">INSPECTED // APPROVED // SET 01 GENESIS</p>
          </div>
        </div>
      </div>
    </section>
  )
}
