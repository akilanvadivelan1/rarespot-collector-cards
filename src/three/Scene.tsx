import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { pointer, store } from '../store'
import { buildTextures, type Textures } from './textures'
import { CH, CW, Card3D, PH, PW, Pack3D } from './objects'

/*
  One fixed WebGL canvas sits behind the page. Each DOM section marks which scene is active,
  and this rig eases 9 cards and 1 foil pack toward that scene's layout every frame.

  Card slots: 0 R34 (Apex), 1 GT3 RS (Spec Rare), 2 22B (Base),
  3-6 Base Class backs, 7 Spec Rare back, 8 Holo Foil back.
*/

type V3 = [number, number, number]
type Target = { p: V3; r: V3; s: number } | null
type Layout = { cards: Target[]; pack: Target }

const N = 9
const PI = Math.PI

function layout(vw: number, vh: number, t: number, P: { x: number; y: number }): Layout {
  const s = store.get()
  const cards: Target[] = Array(N).fill(null)
  let pack: Target = null
  const portrait = vw / vh < 0.85

  switch (s.scene) {
    case 'hero': {
      const sc = portrait ? (vh * 0.34) / CH : Math.min(1.1, (vh * 0.66) / CH)
      const x = portrait ? -0.3 * sc : vw * 0.23
      const y = portrait ? vh / 2 - vh * 0.13 - (CH * sc) / 2 : -vh * 0.02
      cards[0] = { p: [x, y, 0.4], r: [0.06 - P.y * 0.22, -0.3 + P.x * 0.42 + Math.sin(t * 0.7) * 0.07, 0.02], s: sc }
      cards[1] = { p: [x + 0.38 * sc, y + 0.1 * sc, -0.2], r: [0.04, -0.46 + P.x * 0.2, 0.09], s: sc * 0.96 }
      cards[2] = { p: [x + 0.76 * sc, y + 0.2 * sc, -0.6], r: [0.02, -0.6 + P.x * 0.1, 0.17], s: sc * 0.92 }
      break
    }
    case 'cards': {
      const a = s.active
      const sc = portrait ? Math.min(0.85, (vw * 0.6) / CW, (vh * 0.38) / CH) : Math.min(1, (vh * 0.42) / CH)
      const y = portrait ? vh * 0.1 : vh * 0.05
      const gap = portrait ? vw * 0.52 : Math.min(vw * 0.27, 4.2)
      for (let i = 0; i < 3; i++) {
        const k = i - a
        const on = k === 0
        cards[i] = {
          p: [k * gap, y - (on ? 0 : 0.2), on ? 0.6 : -1 - Math.abs(k) * 0.4],
          r: [on ? -P.y * 0.15 : 0, on ? (s.flipped ? PI - 0.14 : 0.08) + P.x * 0.3 : -k * 0.6, 0],
          s: on ? sc : sc * 0.72,
        }
      }
      break
    }
    case 'spec': {
      const st = s.steps.spec ?? 0
      const bx = portrait ? 0 : vw * 0.22
      const by = portrait ? vh * 0.19 : 0
      const sc = portrait ? Math.min((vh * 0.3) / CH, (vw * 0.5) / CW) : Math.min(0.95, (vh * 0.6) / CH)
      if (st === 0) {
        ;[3, 4, 2, 0, 1, 7, 8].forEach((idx, j) => {
          const off = j - 3
          cards[idx] = {
            p: [bx + off * 0.4 * sc, by - off * off * 0.035 * sc - 0.1, 0.3 - Math.abs(off) * 0.06],
            r: [-P.y * 0.1, P.x * 0.2, -off * 0.12],
            s: sc * 0.8,
          }
        })
      } else if (st === 1) {
        const s1 = portrait ? Math.min(sc, (vw * 0.42) / CW) : sc * 0.8
        const off = CW * s1 * 0.58
        cards[0] = { p: [bx - off, by, 0.3], r: [-P.y * 0.1, 0.34 + P.x * 0.15, 0.04], s: s1 }
        cards[1] = { p: [bx + off, by, 0.3], r: [-P.y * 0.1, -0.34 + P.x * 0.15, -0.04], s: s1 }
      } else {
        cards[0] = { p: [bx, by, 0.6], r: [-P.y * 0.15, PI + Math.sin(t * 0.5) * 0.35 + P.x * 0.2, 0], s: sc }
      }
      break
    }
    case 'pack': {
      const st = s.steps.pack ?? 0
      const sp = portrait ? Math.min((vh * 0.22) / PH, (vw * 0.35) / PW) : Math.min(0.8, (vh * 0.42) / PH)
      const px = portrait ? 0 : vw * 0.22
      const py = portrait ? vh * 0.08 : -vh * 0.16
      pack = { p: [px, py, 0], r: [-P.y * 0.1, P.x * 0.3 + Math.sin(t * 0.6) * 0.12, 0], s: sp }
      const csc = sp * 1.05
      const fy = py + PH * sp * 0.5 + CH * csc * 0.12
      const groups = [[2, 3, 4, 5, 6], [1, 7], [8], [0]]
      groups.forEach((g, gi) => {
        g.forEach((idx, j) => {
          const off = j - (g.length - 1) / 2
          if (gi < st) {
            cards[idx] = {
              p: [px + (gi - 1) * 0.35 * sp + off * 0.06, py + PH * sp * 0.3, -0.3 - gi * 0.03],
              r: [0, 0, (gi - 1) * 0.14 + off * 0.03],
              s: csc * 0.85,
            }
          } else if (gi === st) {
            const big = gi === 3 ? 1.15 : gi === 2 ? 1.08 : 1
            cards[idx] = {
              p: [px + off * CW * csc * 0.42, fy - Math.abs(off) * 0.08 + (gi >= 2 ? 0.1 : 0), 0.5 - Math.abs(off) * 0.03],
              r: [-P.y * 0.1, (gi >= 2 ? Math.sin(t * 0.7) * 0.4 : 0) + P.x * 0.22, -off * 0.1],
              s: csc * big,
            }
          }
        })
      })
      break
    }
    case 'finale': {
      const order = [3, 2, 4, 1, 0, 7, 5, 8, 6]
      const span = portrait ? vw * 1.05 : Math.min(vw * 0.9, 13)
      const step = span / 9
      const sc = portrait ? Math.min(0.42, (step * 1.9) / CW) : Math.min(0.72, (step * 1.5) / CW, (vh * 0.4) / CH)
      const y = portrait ? vh * 0.16 : vh * 0.1
      order.forEach((idx, j) => {
        const off = j - 4
        cards[idx] = {
          p: [off * step, y + Math.sin(t * 0.8 + j) * 0.04, -Math.abs(off) * 0.12],
          r: [-P.y * 0.1, -0.55 + P.x * 0.2, 0],
          s: sc,
        }
      })
      break
    }
    default:
      break
  }
  return { cards, pack }
}

const damp = THREE.MathUtils.damp

function ease(g: THREE.Object3D, tg: Target, k: number, d: number) {
  if (tg) {
    g.position.set(damp(g.position.x, tg.p[0], k, d), damp(g.position.y, tg.p[1], k, d), damp(g.position.z, tg.p[2], k, d))
    g.rotation.set(damp(g.rotation.x, tg.r[0], k, d), damp(g.rotation.y, tg.r[1], k, d), damp(g.rotation.z, tg.r[2], k, d))
  }
  const ns = damp(g.scale.x, tg ? tg.s : 0, tg ? k : k * 2.5, d)
  g.scale.setScalar(Math.max(ns, 0.0001))
  g.visible = ns > 0.003
}

function Rig({ tex }: { tex: Textures }) {
  const cards = useRef<(THREE.Group | null)[]>([])
  const pack = useRef<THREE.Group>(null)
  const reduce = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useFrame((st, dt) => {
    const t = reduce.current ? 0 : st.clock.elapsedTime
    const P = reduce.current ? { x: 0, y: 0 } : pointer
    const L = layout(st.viewport.width, st.viewport.height, t, P)
    const k = reduce.current ? 40 : 4.2
    const d = Math.min(dt, 0.05)
    cards.current.forEach((g, i) => g && ease(g, L.cards[i], k, d))
    if (pack.current) ease(pack.current, L.pack, k, d)
  })

  const select = (i: number) => () => {
    const s = store.get()
    store.set(i === s.active ? { flipped: !s.flipped } : { active: i, flipped: false })
  }
  const inLineup = () => store.get().scene === 'cards'
  const set = (i: number) => (g: THREE.Group | null) => {
    cards.current[i] = g
  }

  return (
    <>
      <Card3D ref={set(0)} front={tex.fronts[0]} back={tex.backs[0]} finish="apex" onSelect={select(0)} selectable={inLineup} />
      <Card3D ref={set(1)} front={tex.fronts[1]} back={tex.backs[1]} finish="spec" onSelect={select(1)} selectable={inLineup} />
      <Card3D ref={set(2)} front={tex.fronts[2]} back={tex.backs[2]} finish="base" onSelect={select(2)} selectable={inLineup} />
      {[3, 4, 5, 6].map((i) => (
        <Card3D key={i} ref={set(i)} front={tex.tier.base} back={tex.tier.base} finish="base" />
      ))}
      <Card3D ref={set(7)} front={tex.tier.spec} back={tex.tier.spec} finish="spec" backFinish="spec" />
      <Card3D ref={set(8)} front={tex.tier.holo} back={tex.tier.holo} finish="holo" backFinish="holo" />
      <Pack3D ref={pack} front={tex.packFront} back={tex.packBack} />
    </>
  )
}

function World() {
  const { gl, scene } = useThree()
  const [tex, setTex] = useState<Textures | null>(null)

  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    // Softer reflections: at full strength, cards facing the camera flat wash out to white.
    scene.environmentIntensity = 0.5
    return () => {
      env.dispose()
      pm.dispose()
    }
  }, [gl, scene])

  useEffect(() => {
    let dead = false
    buildTextures().then((t) => {
      if (!dead) setTex(t)
    })
    return () => {
      dead = true
    }
  }, [])

  return (
    <>
      <ambientLight intensity={0.35} />
      <spotLight position={[0, 9, 7]} angle={0.5} penumbra={1} intensity={2.4} decay={0} />
      <directionalLight position={[-5, 3, 6]} intensity={0.5} />
      {tex && <Rig tex={tex} />}
    </>
  )
}

export default function Scene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 10], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        eventSource={document.getElementById('root')!}
        eventPrefix="client"
      >
        <World />
      </Canvas>
    </div>
  )
}
