import * as THREE from 'three'
import { CARDS, specRows, type CardData } from '../data'
import { BODIES } from '../components/CarArt'

/* Card and pack artwork, drawn on 2D canvases and used as WebGL textures. */

export const TEX_W = 1000
export const TEX_H = 1400
const PACK_W = 1000
const PACK_H = 1615

const C = {
  bgTop: '#1C1D21',
  bgBot: '#0C0C0E',
  panel: '#0A0A0B',
  hair: '#2E2F35',
  ink: '#F2F3F5',
  slate: '#9A9CA4',
  red: '#CC1F2A',
  chrome: '#D7D9DE',
}
const DISPLAY = 'Archivo, "Arial Black", Arial, sans-serif'
const MONO = '"JetBrains Mono", ui-monospace, monospace'

export type Tier = 'base' | 'spec' | 'holo'
export type Textures = {
  fronts: THREE.Texture[]
  backs: THREE.Texture[]
  tier: Record<Tier, THREE.Texture>
  packFront: THREE.Texture
  packBack: THREE.Texture
}

type Ctx = CanvasRenderingContext2D

function makeCanvas(w = TEX_W, h = TEX_H): [HTMLCanvasElement, Ctx] {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')!]
}

function setFont(ctx: Ctx, weight: number, size: number, family: string, expanded = false) {
  ctx.font = `${weight} ${size}px ${family}`
  const anyCtx = ctx as Ctx & { fontStretch?: string }
  if ('fontStretch' in anyCtx) anyCtx.fontStretch = expanded ? 'expanded' : 'normal'
}

/** Shrinks the font until the text fits maxW. */
function fit(ctx: Ctx, text: string, maxW: number, size: number, weight: number, family: string, expanded = false) {
  let s = size
  for (;;) {
    setFont(ctx, weight, s, family, expanded)
    if (ctx.measureText(text).width <= maxW || s <= 14) return s
    s -= 2
  }
}

function chromeFill(ctx: Ctx, y0: number, y1: number) {
  const g = ctx.createLinearGradient(0, y0, 0, y1)
  g.addColorStop(0, '#FFFFFF')
  g.addColorStop(0.45, '#D3D5DA')
  g.addColorStop(0.55, '#8B8E96')
  g.addColorStop(1, '#EDEEF0')
  return g
}

function base(ctx: Ctx, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w * 0.3, h)
  g.addColorStop(0, C.bgTop)
  g.addColorStop(1, C.bgBot)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  // brushed grain
  ctx.globalAlpha = 0.05
  ctx.fillStyle = '#fff'
  for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1)
  ctx.globalAlpha = 1
  // inner frame
  ctx.strokeStyle = C.hair
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.roundRect(30, 30, w - 60, h - 60, 26)
  ctx.stroke()
}

function grid(ctx: Ctx, x: number, y: number, w: number, h: number, step = 40) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'
  ctx.lineWidth = 2
  for (let gx = x; gx <= x + w; gx += step) {
    ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke()
  }
  for (let gy = y; gy <= y + h; gy += step) {
    ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke()
  }
  ctx.restore()
}

function drawLogo(ctx: Ctx, logo: HTMLImageElement, x: number, y: number, h: number, align: 'left' | 'right' | 'center' = 'left') {
  const w = (logo.width / logo.height) * h
  const dx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x
  ctx.drawImage(logo, dx, y, w, h)
}

function drawCar(ctx: Ctx, body: CardData['body'], x: number, y: number, w: number) {
  const s = w / 360
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  ctx.strokeStyle = 'rgba(255,255,255,.14)'
  ctx.lineWidth = 1 / s
  ctx.beginPath(); ctx.moveTo(0, 126); ctx.lineTo(360, 126); ctx.stroke()
  const g = ctx.createLinearGradient(0, 55, 0, 125)
  g.addColorStop(0, '#5A5C64')
  g.addColorStop(0.5, '#2A2B30')
  g.addColorStop(1, '#141417')
  ctx.fillStyle = g
  const p = new Path2D(BODIES[body])
  ctx.fill(p)
  ctx.strokeStyle = C.red
  ctx.lineWidth = 1.4
  ctx.stroke(p)
  ctx.fillStyle = 'rgba(10,10,11,.9)'
  ctx.fill(new Path2D('M118 82 Q140 64 176 62 L214 62 Q238 66 252 82 Z'))
  for (const cx of [88, 270]) {
    ctx.beginPath(); ctx.arc(cx, 120, 19, 0, Math.PI * 2)
    ctx.fillStyle = C.panel; ctx.fill()
    ctx.strokeStyle = 'rgba(242,243,245,.75)'; ctx.lineWidth = 1.6; ctx.stroke()
    ctx.setLineDash([3, 3]); ctx.strokeStyle = C.red
    ctx.beginPath(); ctx.arc(cx, 120, 9, 0, Math.PI * 2); ctx.stroke()
    ctx.setLineDash([])
  }
  ctx.restore()
}

function cardTitle(ctx: Ctx, c: CardData, y: number, maxW: number) {
  ctx.textAlign = 'left'
  ctx.fillStyle = C.slate
  fit(ctx, `${c.year} ${c.make.toUpperCase()}`, maxW, 40, 800, DISPLAY, true)
  ctx.fillText(`${c.year} ${c.make.toUpperCase()}`, 70, y)
  const s = fit(ctx, c.model.toUpperCase(), 860, 64, 900, DISPLAY, true)
  ctx.fillStyle = chromeFill(ctx, y + 20, y + 20 + s)
  ctx.fillText(c.model.toUpperCase(), 70, y + 18 + s)
}

function drawFront(c: CardData, logo: HTMLImageElement) {
  const [cv, ctx] = makeCanvas()
  base(ctx, TEX_W, TEX_H)
  const apex = c.rarity === 'APEX HOLO'

  setFont(ctx, 500, 26, MONO)
  ctx.fillStyle = C.slate
  ctx.fillText(`${c.code} // ${c.genre.toUpperCase()}`, 70, 100)
  drawLogo(ctx, logo, 930, 52, 120, 'right')
  cardTitle(ctx, c, 165, 600)

  // telemetry window
  const wx = 70, wy = 290, ww = 860, wh = 600
  ctx.fillStyle = C.panel
  ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 14); ctx.fill()
  grid(ctx, wx, wy, ww, wh)
  ctx.strokeStyle = C.hair; ctx.lineWidth = 3
  ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 14); ctx.stroke()
  ctx.strokeStyle = 'rgba(204,31,42,.45)'; ctx.lineWidth = 2
  ctx.beginPath(); ctx.moveTo(wx, wy + wh * 0.5); ctx.lineTo(wx + ww, wy + wh * 0.5); ctx.stroke()
  // speed ruler
  ctx.strokeStyle = 'rgba(255,255,255,.22)'
  for (let i = 0; i <= 70; i++) {
    const tx = wx + 20 + i * 11.7
    ctx.beginPath(); ctx.moveTo(tx, wy + wh - 16); ctx.lineTo(tx, wy + wh - (i % 5 === 0 ? 40 : 26)); ctx.stroke()
  }
  setFont(ctx, 700, 24, MONO)
  ctx.fillStyle = C.red
  ctx.fillText('TELEMETRY LIVE', wx + 24, wy + 44)
  ctx.fillStyle = C.slate
  ctx.textAlign = 'right'
  ctx.fillText(`NO ${c.no}`, wx + ww - 24, wy + 44)
  ctx.textAlign = 'left'
  drawCar(ctx, c.body, wx + 30, wy + 150, ww - 60)

  // stats
  const stats: [string, string][] = [
    ['HP', String(c.hp)],
    ['LB-FT', String(c.torque)],
    ['0-60', `${c.zeroSixty.toFixed(1)}s`],
    ['DRIVE', c.drive],
  ]
  const bw = (860 - 3 * 18) / 4
  stats.forEach(([k, v], i) => {
    const bx = 70 + i * (bw + 18)
    ctx.fillStyle = 'rgba(10,10,11,.75)'
    ctx.beginPath(); ctx.roundRect(bx, 925, bw, 150, 12); ctx.fill()
    ctx.strokeStyle = C.hair; ctx.lineWidth = 3; ctx.stroke()
    setFont(ctx, 500, 22, MONO); ctx.fillStyle = C.slate
    ctx.fillText(k, bx + 20, 970)
    setFont(ctx, 700, 50, MONO); ctx.fillStyle = C.ink
    ctx.fillText(v, bx + 20, 1045)
  })

  // rarity strip
  setFont(ctx, 800, 32, MONO)
  const label = c.rarity
  const lw = ctx.measureText(label).width + 44
  ctx.beginPath(); ctx.roundRect(70, 1130, lw, 66, 8)
  if (apex) { ctx.fillStyle = C.red; ctx.fill(); ctx.fillStyle = '#fff' }
  else { ctx.strokeStyle = c.rarity === 'SPEC RARE' ? C.chrome : C.hair; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = c.rarity === 'SPEC RARE' ? C.chrome : C.slate }
  ctx.fillText(label, 92, 1175)
  ctx.textAlign = 'right'
  setFont(ctx, 800, 40, MONO)
  ctx.fillStyle = apex ? C.red : C.slate
  ctx.fillText(apex ? c.serial : 'OPEN EDITION', 930, 1178)
  ctx.textAlign = 'center'
  setFont(ctx, 500, 22, MONO)
  ctx.fillStyle = C.slate
  ctx.fillText('SET 01 // GENESIS  ·  RARESPOT COLLECTOR CARDS', TEX_W / 2, 1300)
  ctx.textAlign = 'left'
  return cv
}

function drawBack(c: CardData, logo: HTMLImageElement) {
  const [cv, ctx] = makeCanvas()
  base(ctx, TEX_W, TEX_H)
  const apex = c.rarity === 'APEX HOLO'
  setFont(ctx, 700, 28, MONO)
  ctx.fillStyle = C.red
  ctx.fillText('FACTORY SPEC SHEET', 70, 100)
  drawLogo(ctx, logo, 930, 52, 110, 'right')
  cardTitle(ctx, c, 165, 600)

  const rows = specRows(c)
  let y = 330
  rows.forEach(([k, v]) => {
    ctx.strokeStyle = C.hair; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(930, y); ctx.stroke()
    setFont(ctx, 500, 27, MONO); ctx.fillStyle = C.slate; ctx.textAlign = 'left'
    ctx.fillText(k, 80, y + 44)
    ctx.textAlign = 'right'; ctx.fillStyle = C.ink
    fit(ctx, v, 560, 30, 700, MONO)
    ctx.fillText(v, 920, y + 44)
    y += 64
  })
  ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(930, y); ctx.stroke()
  ctx.textAlign = 'left'

  // serial stamp
  setFont(ctx, 500, 22, MONO); ctx.fillStyle = C.slate
  ctx.fillText('SERIAL STAMP', 80, 1050)
  ctx.save()
  ctx.translate(80, 1075)
  ctx.rotate(-0.06)
  ctx.strokeStyle = apex ? C.red : C.hair
  ctx.lineWidth = 7
  ctx.beginPath(); ctx.roundRect(0, 0, 440, 120, 10); ctx.stroke()
  setFont(ctx, 800, apex ? 64 : 44, MONO)
  ctx.fillStyle = apex ? C.red : C.slate
  ctx.textAlign = 'center'
  ctx.fillText(apex ? c.serial : 'OPEN EDITION', 220, apex ? 84 : 76)
  ctx.restore()

  ctx.textAlign = 'right'
  setFont(ctx, 500, 24, MONO); ctx.fillStyle = C.slate
  ctx.fillText('SET 01 GENESIS', 920, 1110)
  ctx.fillText(`CARD ${c.no}`, 920, 1148)
  ctx.textAlign = 'center'
  setFont(ctx, 500, 20, MONO)
  ctx.fillText('FIGURES VERIFIED AGAINST MANUFACTURER DATA', TEX_W / 2, 1300)
  ctx.textAlign = 'left'
  return cv
}

const TIER_LABEL: Record<Tier, string> = { base: 'BASE CLASS', spec: 'SPEC RARE', holo: 'HOLO FOIL' }

function drawTierBack(tier: Tier, logo: HTMLImageElement) {
  const [cv, ctx] = makeCanvas()
  base(ctx, TEX_W, TEX_H)
  grid(ctx, 34, 34, TEX_W - 68, TEX_H - 68, 50)
  // diagonal racing band
  ctx.save()
  ctx.translate(TEX_W / 2, 640)
  ctx.rotate(-0.2)
  const band = ctx.createLinearGradient(0, -90, 0, 90)
  band.addColorStop(0, '#E2323C'); band.addColorStop(0.5, C.red); band.addColorStop(1, '#8E0F17')
  ctx.fillStyle = band
  ctx.fillRect(-800, -95, 1600, 190)
  ctx.restore()
  drawLogo(ctx, logo, TEX_W / 2, 420, 440, 'center')
  ctx.textAlign = 'center'
  setFont(ctx, 600, 30, MONO); ctx.fillStyle = C.slate
  ctx.fillText('SET 01 // GENESIS', TEX_W / 2, 200)
  const s = fit(ctx, TIER_LABEL[tier], 820, 84, 900, DISPLAY, true)
  ctx.fillStyle = tier === 'holo' ? C.red : chromeFill(ctx, 1080 - s, 1080)
  ctx.fillText(TIER_LABEL[tier], TEX_W / 2, 1080)
  setFont(ctx, 500, 24, MONO); ctx.fillStyle = C.slate
  ctx.fillText('ONE OF 45  ·  RARESPOT COLLECTOR CARDS', TEX_W / 2, 1160)
  ctx.textAlign = 'left'
  return cv
}

function drawPackFront(logo: HTMLImageElement) {
  const [cv, ctx] = makeCanvas(PACK_W, PACK_H)
  const g = ctx.createLinearGradient(0, 0, PACK_W, PACK_H)
  g.addColorStop(0, '#2B2C31'); g.addColorStop(0.5, '#141417'); g.addColorStop(1, '#0B0B0D')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, PACK_W, PACK_H)
  ctx.globalAlpha = 0.06; ctx.fillStyle = '#fff'
  for (let x = 0; x < PACK_W; x += 4) ctx.fillRect(x, 0, 1, PACK_H)
  ctx.globalAlpha = 1
  // crimp bands
  for (const y0 of [0, PACK_H - 110]) {
    ctx.fillStyle = '#3A3B41'
    ctx.fillRect(0, y0, PACK_W, 110)
    ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = 3
    for (let x = 0; x < PACK_W; x += 18) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 110); ctx.stroke() }
  }
  ctx.save()
  ctx.translate(PACK_W / 2, 820)
  ctx.rotate(-0.22)
  const band = ctx.createLinearGradient(0, -120, 0, 120)
  band.addColorStop(0, '#E2323C'); band.addColorStop(0.5, C.red); band.addColorStop(1, '#8E0F17')
  ctx.fillStyle = band
  ctx.fillRect(-900, -120, 1800, 240)
  ctx.restore()
  drawLogo(ctx, logo, PACK_W / 2, 560, 520, 'center')
  ctx.textAlign = 'center'
  setFont(ctx, 600, 34, MONO); ctx.fillStyle = C.slate
  ctx.fillText('SET 01 // GENESIS', PACK_W / 2, 250)
  setFont(ctx, 900, 56, DISPLAY, true); ctx.fillStyle = chromeFill(ctx, 300, 360)
  ctx.fillText('FIRST EDITION', PACK_W / 2, 350)
  setFont(ctx, 700, 36, MONO); ctx.fillStyle = C.ink
  ctx.fillText('8 FOIL CARDS  ·  $5.99', PACK_W / 2, 1300)
  setFont(ctx, 500, 26, MONO); ctx.fillStyle = C.slate
  ctx.fillText('10,000 PACKS ONLY  ·  ODDS PRINTED ON BOX', PACK_W / 2, 1360)
  ctx.textAlign = 'left'
  return cv
}

function drawPackBack(logo: HTMLImageElement) {
  const [cv, ctx] = makeCanvas(PACK_W, PACK_H)
  ctx.fillStyle = '#121215'
  ctx.fillRect(0, 0, PACK_W, PACK_H)
  for (const y0 of [0, PACK_H - 110]) { ctx.fillStyle = '#3A3B41'; ctx.fillRect(0, y0, PACK_W, 110) }
  drawLogo(ctx, logo, PACK_W / 2, 200, 260, 'center')
  ctx.textAlign = 'center'
  setFont(ctx, 900, 52, DISPLAY, true); ctx.fillStyle = C.ink
  ctx.fillText('PUBLISHED PULL ODDS', PACK_W / 2, 590)
  const rows: [string, string][] = [['BASE CLASS', '5 PER PACK'], ['SPEC RARE', '2 PER PACK'], ['HOLO FOIL', '1 GUARANTEED'], ['APEX HOLO /100', '1 IN 20 PACKS']]
  rows.forEach(([k, v], i) => {
    const y = 690 + i * 110
    ctx.strokeStyle = C.hair; ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(110, y - 60); ctx.lineTo(890, y - 60); ctx.stroke()
    setFont(ctx, 700, 36, MONO); ctx.fillStyle = i === 3 ? C.red : C.ink
    ctx.textAlign = 'left'; ctx.fillText(k, 120, y)
    ctx.textAlign = 'right'; ctx.fillText(v, 880, y)
  })
  ctx.textAlign = 'center'
  setFont(ctx, 500, 26, MONO); ctx.fillStyle = C.slate
  ctx.fillText('350 GSM FSC-CERTIFIED STOCK  ·  SOY INKS', PACK_W / 2, 1280)
  ctx.fillText('RECYCLABLE WRAPPER', PACK_W / 2, 1325)
  ctx.textAlign = 'left'
  return cv
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function imageTexture(img: HTMLImageElement) {
  const t = new THREE.Texture(img)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  t.needsUpdate = true
  return t
}

function toTexture(cv: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  t.needsUpdate = true
  return t
}

export async function buildTextures(): Promise<Textures> {
  await Promise.all([
    document.fonts.load('900 60px Archivo'),
    document.fonts.load('800 40px Archivo'),
    document.fonts.load('700 30px "JetBrains Mono"'),
    document.fonts.load('500 30px "JetBrains Mono"'),
  ]).catch(() => undefined)
  const logo = await loadImage(`${import.meta.env.BASE_URL}rarespot-logo.png`)
  // The three preview cards use the official card artwork. Drawn versions are the fallback if an image fails.
  const art = (path: string, draw: () => HTMLCanvasElement) =>
    loadImage(path).then(imageTexture, () => toTexture(draw()))
  const [fronts, backs] = await Promise.all([
    Promise.all(CARDS.map((c) => art(c.front, () => drawFront(c, logo)))),
    Promise.all(CARDS.map((c) => art(c.back, () => drawBack(c, logo)))),
  ])
  return {
    fronts,
    backs,
    tier: {
      base: toTexture(drawTierBack('base', logo)),
      spec: toTexture(drawTierBack('spec', logo)),
      holo: toTexture(drawTierBack('holo', logo)),
    },
    packFront: toTexture(drawPackFront(logo)),
    packBack: toTexture(drawPackBack(logo)),
  }
}
