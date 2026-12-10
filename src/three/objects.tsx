import { forwardRef, useMemo } from 'react'
import * as THREE from 'three'

export const CW = 2.5
export const CH = 3.5
const CT = 0.035
const CR = 0.13
export const PW = 2.6
export const PH = 4.2

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

let faceGeo: THREE.ShapeGeometry | null = null
let edgeGeo: THREE.ExtrudeGeometry | null = null
let packGeo: THREE.BoxGeometry | null = null

function cardFace() {
  if (!faceGeo) {
    faceGeo = new THREE.ShapeGeometry(roundedRect(CW, CH, CR), 8)
    const p = faceGeo.attributes.position
    const uv = faceGeo.attributes.uv
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + CW / 2) / CW, (p.getY(i) + CH / 2) / CH)
    uv.needsUpdate = true
  }
  return faceGeo
}

function cardEdge() {
  if (!edgeGeo) {
    edgeGeo = new THREE.ExtrudeGeometry(roundedRect(CW, CH, CR), { depth: CT, bevelEnabled: false, curveSegments: 8 })
    edgeGeo.translate(0, 0, -CT / 2)
  }
  return edgeGeo
}

/** Foil pack: a box whose faces bulge like a filled wrapper and flatten into crimped ends. */
function packGeometry() {
  if (!packGeo) {
    packGeo = new THREE.BoxGeometry(PW, PH, 0.2, 24, 40, 1)
    const pos = packGeo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const nx = pos.getX(i) / (PW / 2)
      const ny = pos.getY(i) / (PH / 2)
      const crimp = Math.abs(ny) > 0.93 ? 0 : 1
      const bulge = (1 - nx * nx * 0.85) * (1 - Math.pow(Math.abs(ny), 8)) * crimp
      pos.setZ(i, Math.sign(pos.getZ(i)) * (0.012 + bulge * 0.15))
    }
    packGeo.computeVertexNormals()
  }
  return packGeo
}

export type Finish = 'apex' | 'holo' | 'spec' | 'base'

const FINISH: Record<Finish, Partial<THREE.MeshPhysicalMaterialParameters>> = {
  apex: { iridescence: 1, metalness: 0.32, roughness: 0.2 },
  holo: { iridescence: 0.85, metalness: 0.3, roughness: 0.24 },
  spec: { iridescence: 0.35, metalness: 0.18, roughness: 0.3 },
  base: { iridescence: 0.08, metalness: 0.05, roughness: 0.42 },
}

function foil(map: THREE.Texture, finish: Finish) {
  return new THREE.MeshPhysicalMaterial({
    map,
    clearcoat: 0.6,
    clearcoatRoughness: 0.18,
    iridescenceIOR: 1.45,
    iridescenceThicknessRange: [180, 820],
    ...FINISH[finish],
  })
}

const edgeMat = new THREE.MeshStandardMaterial({ color: '#C9CBD0', metalness: 0.9, roughness: 0.28 })

type CardProps = {
  front: THREE.Texture
  back: THREE.Texture
  finish: Finish
  backFinish?: Finish
  onSelect?: () => void
  selectable?: () => boolean
}

export const Card3D = forwardRef<THREE.Group, CardProps>(function Card3D(
  { front, back, finish, backFinish = 'base', onSelect, selectable },
  ref,
) {
  const mats = useMemo(() => ({ f: foil(front, finish), b: foil(back, backFinish) }), [front, back, finish, backFinish])
  const can = () => !!onSelect && (selectable ? selectable() : true)
  return (
    <group
      ref={ref}
      scale={0.0001}
      onClick={(e) => {
        if (!can()) return
        e.stopPropagation()
        onSelect!()
      }}
      onPointerOver={() => {
        if (can()) document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = ''
      }}
    >
      <mesh geometry={cardEdge()} material={edgeMat} />
      <mesh geometry={cardFace()} material={mats.f} position={[0, 0, CT / 2 + 0.002]} />
      <mesh geometry={cardFace()} material={mats.b} position={[0, 0, -CT / 2 - 0.002]} rotation={[0, Math.PI, 0]} />
    </group>
  )
})

export const Pack3D = forwardRef<THREE.Group, { front: THREE.Texture; back: THREE.Texture }>(function Pack3D({ front, back }, ref) {
  const mats = useMemo(() => {
    const side = new THREE.MeshStandardMaterial({ color: '#3A3B41', metalness: 0.85, roughness: 0.3 })
    const make = (map: THREE.Texture) =>
      new THREE.MeshPhysicalMaterial({ map, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2, iridescence: 0.2, iridescenceIOR: 1.4 })
    return [side, side, side, side, make(front), make(back)]
  }, [front, back])
  return (
    <group ref={ref} scale={0.0001}>
      <mesh geometry={packGeometry()} material={mats} />
    </group>
  )
})
