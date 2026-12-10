import { useRef, useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { hpPerTon, lbPerHp, type CardData } from '../data'
import { CarArt } from './CarArt'
import { Logo } from './Logo'

const stat = (label: string, value: string) => (
  <div className="border border-hair bg-obsidian/70 px-2 py-1.5">
    <div className="label !text-[9px]">{label}</div>
    <div className="mono text-sm font-bold text-ink">{value}</div>
  </div>
)

export function TradingCard({ card }: { card: CardData }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [flipped, setFlipped] = useState(false)
  const [active, setActive] = useState(false)
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const isApex = card.rarity === 'APEX HOLO'
  const foilOpacity = isApex ? 0.95 : card.rarity === 'SPEC RARE' ? 0.6 : 0.3

  const onMove = (e: PointerEvent) => {
    const el = ref.current
    if (!el || reduce) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 22)
    rx.set((0.5 - py) * 22)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    el.style.setProperty('--bx', `${px * 100}%`)
    el.style.setProperty('--by', `${py * 100}%`)
    setActive(true)
  }
  const onLeave = () => { rx.set(0); ry.set(0); setActive(false) }

  return (
    <div className="flex flex-col items-center gap-4">
      <div style={{ perspective: 1100 }} className="w-full max-w-[320px]">
        <motion.div
          ref={ref}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ rotateX: rx, rotateY: ry }}
          className="preserve-3d relative aspect-[5/7] w-full"
        >
          <motion.div
            className="preserve-3d absolute inset-0"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 17 }}
          >
            {/* FRONT */}
            <div aria-hidden={flipped} className="backface-hidden absolute inset-0 overflow-hidden border border-hair bg-carbon p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)]">
              <div className="flex h-full flex-col border border-hair p-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="mono text-[10px] tracking-widest text-slate2">{card.code} // {card.genre.toUpperCase()}</p>
                    <h3 className="mt-1 text-[15px] font-extrabold leading-tight">{card.name}</h3>
                  </div>
                  <Logo className="h-7 w-7 shrink-0" />
                </div>
                <div className="grid-ticks relative mt-2 flex-1 border border-hair bg-obsidian">
                  <div className="absolute inset-x-0 top-1/2 h-px bg-crimson/40" aria-hidden />
                  <span className="mono absolute left-1.5 top-1 text-[9px] text-crimson">TELEMETRY LIVE</span>
                  <span className="mono absolute bottom-1 right-1.5 text-[9px] text-slate2">NO {card.no}</span>
                  <div className="flex h-full items-center px-2"><CarArt body={card.body} /></div>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {stat('HP', String(card.hp))}
                  {stat('LB-FT', String(card.torque))}
                  {stat('0-60', `${card.zeroSixty.toFixed(1)}s`)}
                  {stat('DRIVE', card.drive)}
                </div>
                <div className="mono mt-2 flex items-center justify-between text-[10px] tracking-widest">
                  <span className={isApex ? 'bg-crimson px-1.5 py-0.5 font-bold text-white' : 'border border-hair px-1.5 py-0.5 text-slate2'}>
                    {card.rarity}
                  </span>
                  <span className={isApex ? 'text-crimson' : 'text-slate2'}>{card.serial}</span>
                </div>
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{ opacity: active ? foilOpacity : foilOpacity * 0.18 }}
              >
                <div className="foil absolute inset-0" />
                <div className="foil-fine absolute inset-0" />
              </div>
            </div>

            {/* BACK */}
            <div
              aria-hidden={!flipped}
              className="backface-hidden absolute inset-0 overflow-hidden border border-hair bg-carbon p-3"
              style={{ transform: 'rotateY(180deg)' }}
            >
              <div className="flex h-full flex-col border border-hair p-2.5">
                <div className="flex items-center justify-between">
                  <p className="label !text-crimson">Factory spec sheet</p>
                  <Logo className="h-6 w-6" />
                </div>
                <h3 className="mt-1 text-sm font-extrabold leading-tight">{card.name}</h3>
                <dl className="mono mt-2 flex-1 divide-y divide-hair border-y border-hair text-[11px]">
                  {[
                    ['ENGINE', card.engine],
                    ['POWER', `${card.hp} HP`],
                    ['TORQUE', `${card.torque} LB-FT`],
                    ['0-60 MPH', `${card.zeroSixty.toFixed(1)} s`],
                    ['DRIVE', card.drive],
                    ['TRANS', card.trans],
                    ['CURB WT', `~${card.weightLb.toLocaleString()} LB`],
                    ['LB / HP', lbPerHp(card)],
                    ['HP / TON', String(hpPerTon(card))],
                    ['BUILT', card.built],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 py-1">
                      <dt className="shrink-0 text-slate2">{k}</dt>
                      <dd className="text-right text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <p className="label !text-[9px]">Serial stamp</p>
                    <p className={`mono mt-0.5 -rotate-3 border-2 px-2 py-0.5 text-sm font-bold tracking-widest ${isApex ? 'border-crimson text-crimson' : 'border-hair text-slate2'}`}>
                      {isApex ? card.serial : 'OPEN EDITION'}
                    </p>
                  </div>
                  <p className="mono text-right text-[9px] leading-tight text-slate2">SET 01 GENESIS<br />{card.no}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="mono border border-hair bg-carbon px-4 py-2 text-xs uppercase tracking-widest text-ink transition-colors hover:border-crimson"
      >
        {flipped ? 'Show front' : 'Flip to spec sheet'}
      </button>
    </div>
  )
}
