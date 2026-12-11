import { useRef, useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { specRows, type CardData } from '../data'

/** CSS 3D version of a card, used only when WebGL is unavailable. Faces are the official card artwork. */
export function TradingCard({ card }: { card: CardData }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [flipped, setFlipped] = useState(false)
  const [active, setActive] = useState(false)
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const foilOpacity = card.rarity === 'APEX HOLO' ? 0.75 : card.rarity === 'SPEC RARE' ? 0.45 : 0.22

  const onMove = (e: PointerEvent) => {
    const el = ref.current
    if (!el || reduce) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 22)
    rx.set((0.5 - py) * 22)
    for (const [k, v] of [['--mx', px], ['--my', py], ['--bx', px], ['--by', py]] as const) el.style.setProperty(k, `${v * 100}%`)
    setActive(true)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
    setActive(false)
  }

  const face = 'backface-hidden absolute inset-0 overflow-hidden rounded-[14px] bg-carbon shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)] ring-1 ring-hair'

  return (
    <div className="flex flex-col items-center gap-4">
      <div style={{ perspective: 1100 }} className="w-full max-w-[320px]">
        <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} style={{ rotateX: rx, rotateY: ry }} className="preserve-3d relative aspect-[845/1184] w-full">
          <motion.div className="preserve-3d absolute inset-0" animate={{ rotateY: flipped ? 180 : 0 }} transition={{ type: 'spring', stiffness: 120, damping: 17 }}>
            <div aria-hidden={flipped} className={face}>
              <img src={card.front} alt={`${card.name} card front: ${card.hp} HP, ${card.torque} LB-FT, ${card.zeroSixty.toFixed(1)}s 0-60, ${card.drive}, ${card.rarity}`} className="h-full w-full object-cover" draggable={false} />
              <div aria-hidden className="pointer-events-none absolute inset-0 transition-opacity duration-300" style={{ opacity: active ? foilOpacity : foilOpacity * 0.15 }}>
                <div className="foil absolute inset-0" />
                <div className="foil-fine absolute inset-0" />
              </div>
            </div>
            <div aria-hidden={!flipped} className={face} style={{ transform: 'rotateY(180deg)' }}>
              <img
                src={card.back}
                alt={`${card.name} factory spec sheet: ${specRows(card).map(([k, v]) => `${k} ${v}`).join(', ')}`}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="btn-ghost"
      >
        {flipped ? 'Show front' : 'Flip to spec sheet'}
      </button>
    </div>
  )
}
