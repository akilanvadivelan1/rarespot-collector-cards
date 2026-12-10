import { useState } from 'react'
import { CARDS } from '../data'
import { TradingCard } from './TradingCard'

export function CardShowcase() {
  const [i, setI] = useState(0)
  const card = CARDS[i]
  return (
    <div id="cards" className="scroll-mt-28">
      <div role="tablist" aria-label="Sample cards from Set 1" className="mx-auto mb-6 grid max-w-md grid-cols-3 border border-hair bg-carbon">
        {CARDS.map((c, idx) => (
          <button
            key={c.id} role="tab" type="button" id={`tab-${c.id}`} aria-selected={i === idx} aria-controls="card-panel"
            onClick={() => setI(idx)}
            className={`mono border-r border-hair px-2 py-2.5 text-[11px] uppercase tracking-wider last:border-r-0 ${i === idx ? 'bg-crimson text-white' : 'text-slate2 hover:text-ink'}`}
          >
            {c.code}
          </button>
        ))}
      </div>
      <div id="card-panel" role="tabpanel" aria-labelledby={`tab-${card.id}`}>
        <TradingCard key={card.id} card={card} />
        <p className="mono mx-auto mt-5 max-w-sm text-center text-xs leading-relaxed text-slate2" aria-live="polite">
          {card.hp} HP | {card.torque} LB-FT | {card.zeroSixty.toFixed(1)}s 0-60 | {card.drive} | {card.rarity}
          {card.rarity === 'APEX HOLO' ? ` ${card.serial}` : ''}
        </p>
      </div>
    </div>
  )
}
