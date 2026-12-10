import type { CardData } from '../data'

export const BODIES: Record<CardData['body'], string> = {
  gtr: 'M20 118 L28 98 Q34 90 52 88 L96 84 Q112 62 150 58 L214 58 Q244 60 262 86 L312 92 Q334 96 340 108 L344 122 L20 122 Z',
  gt3: 'M18 120 L30 100 Q40 90 66 88 L118 84 Q146 60 196 58 Q236 58 262 82 L300 90 Q328 94 342 108 L346 122 L18 122 Z M286 70 L338 70 L338 76 L286 78 Z',
  wrx: 'M22 120 L30 100 Q38 90 58 88 L100 84 Q120 62 156 58 L222 58 Q248 62 262 84 L310 92 Q332 98 338 110 L342 122 L22 122 Z M104 54 L134 50 L134 56 L104 58 Z',
}

export function CarArt({ body }: { body: CardData['body'] }) {
  return (
    <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Stylized side profile illustration">
      <defs>
        <linearGradient id={`b-${body}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a3a42" />
          <stop offset="1" stopColor="#15151a" />
        </linearGradient>
      </defs>
      <path d="M0 126 H360" stroke="#26262C" />
      <path d={BODIES[body]} fill={`url(#b-${body})`} stroke="#D91E2A" strokeWidth="1.2" fillRule="nonzero" />
      <path d="M118 82 Q140 64 176 62 L214 62 Q238 66 252 82 Z" fill="#0B0B0D" opacity=".85" />
      {[88, 270].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="120" r="19" fill="#0B0B0D" stroke="#F4F4F6" strokeOpacity=".7" strokeWidth="1.5" />
          <circle cx={cx} cy="120" r="9" fill="none" stroke="#D91E2A" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      ))}
    </svg>
  )
}
