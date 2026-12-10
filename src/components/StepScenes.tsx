import { useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { store, type SceneId } from '../store'

export type Step = { title: string; body: string; meta: string }

type Props = {
  id: string
  scene: Extract<SceneId, 'spec' | 'pack'>
  eyebrow: string
  heading: string
  counter: string
  steps: Step[]
  /** Shown instead of the 3D visual when WebGL is unavailable. */
  fallback?: ReactNode
  webgl: boolean
}

/**
 * A pinned, scroll-through sequence: each 100vh of scroll advances one step.
 * The left column swaps copy while the 3D rig rearranges cards for store.steps[scene].
 */
export function StepScenes({ id, scene, eyebrow, heading, counter, steps, fallback, webgl }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  const n = steps.length
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const k = Math.min(n - 1, Math.max(0, Math.floor(v * n)))
    setI(k)
    store.setStep(scene, k)
  })

  const jump = (k: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: top + (span * (k + 0.5)) / n, behavior: reduce ? 'auto' : 'smooth' })
  }

  const s = steps[i]
  return (
    <section ref={ref} id={id} data-scene={scene} style={{ height: `${n * 100}svh` }} className="relative" aria-labelledby={`${id}-h`}>
      <div className="sticky top-0 flex h-[100svh] items-end overflow-hidden lg:items-center">
        <div className="mx-auto grid w-full max-w-[1400px] gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-2 lg:pb-0">
          <div className="relative z-10 rounded-2xl bg-gradient-to-t from-obsidian via-obsidian/85 to-transparent pt-10 lg:bg-none lg:pt-0">
            <p className="label !text-crimson-soft">{eyebrow}</p>
            <h2 id={`${id}-h`} className="mt-2 text-lg font-bold text-ink sm:text-xl">
              {heading}
            </h2>
            <div className="mono mt-6 flex items-center gap-3 text-[11px] tracking-[0.2em] text-slate2">
              <span className="h-px w-8 bg-crimson" aria-hidden />
              {counter} {i + 1}/{n}
            </div>
            <div aria-live="polite" className="min-h-[15rem] sm:min-h-[16rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3 className="display text-chrome mt-3 text-[clamp(2rem,5vw,4.4rem)]">{s.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-slate2">{s.body}</p>
                  <p className="mono mt-5 inline-block rounded-full border border-hair px-3 py-1 text-[11px] tracking-wider text-ink">{s.meta}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {!webgl && <div className="flex items-center justify-center">{fallback}</div>}
        </div>

        <nav aria-label={`${heading} steps`} className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2 sm:right-6">
          {steps.map((x, k) => (
            <button
              key={x.title}
              type="button"
              onClick={() => jump(k)}
              aria-label={`Step ${k + 1}: ${x.title}`}
              aria-current={k === i ? 'step' : undefined}
              className={`mono flex h-8 w-8 items-center justify-center rounded-full border text-[10px] transition-colors ${k === i ? 'border-crimson bg-crimson text-white' : 'border-hair bg-obsidian/60 text-slate2 hover:text-ink'}`}
            >
              {k + 1}
            </button>
          ))}
        </nav>
      </div>
    </section>
  )
}
