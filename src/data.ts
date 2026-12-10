export type CardData = {
  id: string
  name: string
  year: number
  model: string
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
}

export const CARDS: CardData[] = [
  {
    id: 'r34', name: '1999 Nissan Skyline GT-R V-Spec', year: 1999, model: 'Skyline GT-R V-Spec', code: 'R34',
    genre: 'JDM Icons', rarity: 'APEX HOLO', serial: '014/100', no: '007/045',
    hp: 276, torque: 289, zeroSixty: 4.8, drive: 'AWD', weightLb: 3440,
    engine: '2.6L twin-turbo I6 (RB26DETT)', trans: '6-speed manual', built: 'Japan',
    body: 'gtr',
  },
  {
    id: 'gt3rs', name: '2023 Porsche 911 GT3 RS', year: 2023, model: '911 GT3 RS', code: '992',
    genre: 'Euro Hypercars', rarity: 'SPEC RARE', serial: 'NO SERIAL', no: '031/045',
    hp: 518, torque: 342, zeroSixty: 3.0, drive: 'RWD', weightLb: 3268,
    engine: '4.0L naturally aspirated flat-6', trans: '7-speed PDK', built: 'Germany',
    body: 'gt3',
  },
  {
    id: '22b', name: '1998 Subaru Impreza 22B STi', year: 1998, model: 'Impreza 22B STi', code: 'GC8',
    genre: 'Vintage Rally', rarity: 'BASE CLASS', serial: 'NO SERIAL', no: '019/045',
    hp: 276, torque: 268, zeroSixty: 4.7, drive: 'AWD', weightLb: 2800,
    engine: '2.2L turbo flat-4 (EJ22G)', trans: '5-speed manual', built: 'Japan',
    body: 'wrx',
  },
]

export const GENRES = ['JDM Icons', 'Euro Hypercars', 'American Muscle', 'Vintage Rally']

export const lbPerHp = (c: CardData) => (c.weightLb / c.hp).toFixed(1)
export const hpPerTon = (c: CardData) => Math.round((c.hp / c.weightLb) * 2000)
