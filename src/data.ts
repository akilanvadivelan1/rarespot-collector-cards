// Card artwork is imported so Vite gives each file a content-hashed name (no stale browser caches).
import r34Front from './assets/cards/r34-front.webp'
import r34Back from './assets/cards/r34-back.webp'
import gt3Front from './assets/cards/gt3rs-front.webp'
import gt3Back from './assets/cards/gt3rs-back.webp'
import wrxFront from './assets/cards/22b-front.webp'
import wrxBack from './assets/cards/22b-back.webp'

export type CardData = {
  id: string
  name: string
  year: number
  make: string
  model: string
  short: string
  code: string
  genre: string
  rarity: 'APEX HOLO' | 'SPEC RARE' | 'BASE CLASS'
  serial: string
  no: string
  hp: number
  torque: number
  zeroSixty: number
  drive: 'AWD' | 'RWD'
  weightLb: number
  engine: string
  trans: string
  built: string
  body: 'gtr' | 'gt3' | 'wrx'
  /** Card artwork URLs (845x1184), from src/assets/cards. */
  front: string
  back: string
}

export const CARDS: CardData[] = [
  {
    id: 'r34', name: '1999 Nissan Skyline GT-R V-Spec', year: 1999, make: 'Nissan', model: 'Skyline GT-R V-Spec',
    short: 'Skyline GT-R', code: 'R34', genre: 'JDM Icons', rarity: 'APEX HOLO', serial: '014/100', no: '007/045',
    hp: 276, torque: 289, zeroSixty: 4.8, drive: 'AWD', weightLb: 3440,
    engine: '2.6L twin-turbo I6 (RB26DETT)', trans: '6-speed manual', built: 'Japan', body: 'gtr', front: r34Front, back: r34Back,
  },
  {
    id: 'gt3rs', name: '2023 Porsche 911 GT3 RS', year: 2023, make: 'Porsche', model: '911 GT3 RS',
    short: '911 GT3 RS', code: '992', genre: 'Euro Track', rarity: 'SPEC RARE', serial: 'NO SERIAL', no: '019/045',
    hp: 518, torque: 342, zeroSixty: 3.0, drive: 'RWD', weightLb: 3268,
    engine: '4.0L naturally aspirated flat-6', trans: '7-speed PDK dual-clutch', built: 'Germany', body: 'gt3',
    front: gt3Front, back: gt3Back,
  },
  {
    id: '22b', name: '1998 Subaru Impreza 22B STi', year: 1998, make: 'Subaru', model: 'Impreza 22B STi',
    short: 'Impreza 22B', code: 'GC8', genre: 'Vintage Rally', rarity: 'BASE CLASS', serial: 'NO SERIAL', no: '031/045',
    hp: 276, torque: 268, zeroSixty: 4.7, drive: 'AWD', weightLb: 2799,
    engine: '2.2L turbocharged flat-4 (EJ22G)', trans: '5-speed manual', built: 'Japan', body: 'wrx',
    front: wrxFront, back: wrxBack,
  },
]

export const GENRES = ['JDM Icons', 'Euro Hypercars', 'American Muscle', 'Vintage Rally']

export const lbPerHp = (c: CardData) => (c.weightLb / c.hp).toFixed(1)
export const hpPerTon = (c: CardData) => Math.round((c.hp / c.weightLb) * 2000)

export const specRows = (c: CardData): [string, string][] => [
  ['ENGINE', c.engine],
  ['POWER', `${c.hp} HP`],
  ['TORQUE', `${c.torque} LB-FT`],
  ['0-60 MPH', `${c.zeroSixty.toFixed(1)} s`],
  ['DRIVE', c.drive],
  ['TRANS', c.trans],
  ['CURB WT', `~${c.weightLb.toLocaleString('en-US')} LB`],
  ['LB / HP', lbPerHp(c)],
  ['HP / TON', String(hpPerTon(c))],
  ['BUILT', c.built],
]
