import { useEffect } from 'react'
import { store, useStore, type SceneId } from '../store'

/** Watches every [data-scene] section and reports which one crosses the middle of the viewport. */
export function useSceneTracking() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) store.set({ scene: e.target.getAttribute('data-scene') as SceneId })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const TINTS: Record<SceneId, string> = {
  hero: 'radial-gradient(ellipse 55% 60% at 74% 55%, rgba(204,31,42,.16), transparent 70%)',
  cards: 'radial-gradient(ellipse 40% 14% at 50% 80%, rgba(215,217,222,.10), transparent 70%)',
  spec: 'linear-gradient(180deg, rgba(92,10,16,.55) 0%, rgba(60,8,12,.65) 55%, rgba(10,10,11,1) 100%)',
  pack: 'radial-gradient(ellipse 60% 70% at 72% 45%, rgba(58,59,65,.55), transparent 70%)',
  finale: 'radial-gradient(ellipse 50% 14% at 50% 78%, rgba(215,217,222,.10), transparent 70%)',
  after: 'none',
}

const SPOTLIT: SceneId[] = ['cards', 'finale', 'hero']

/** Fixed background behind the 3D canvas: stage spotlight from the top, and a tint per scene. */
export function SceneBackdrop() {
  const scene = useStore((s) => s.scene)
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-obsidian" aria-hidden>
      <div className="grid-ticks absolute inset-0 opacity-60" />
      {(Object.keys(TINTS) as SceneId[]).map((k) => (
        <div
          key={k}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ background: TINTS[k], opacity: scene === k ? 1 : 0 }}
        />
      ))}
      {/* stage lamp and light cone */}
      <div
        className="absolute left-1/2 top-0 h-[78vh] w-[60vw] max-w-[900px] -translate-x-1/2 transition-opacity duration-700"
        style={{
          opacity: SPOTLIT.includes(scene) ? 1 : 0.35,
          background: 'linear-gradient(180deg, rgba(235,237,242,.16), rgba(235,237,242,0) 85%)',
          clipPath: 'polygon(44% 0, 56% 0, 100% 100%, 0 100%)',
          filter: 'blur(18px)',
        }}
      />
      <div className="absolute left-1/2 top-[-40px] h-20 w-72 -translate-x-1/2 rounded-full bg-white/25 blur-2xl" />
    </div>
  )
}
