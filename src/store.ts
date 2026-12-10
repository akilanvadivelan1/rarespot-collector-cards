import { useSyncExternalStore } from 'react'

/** Which full-screen scene is in the middle of the viewport. The 3D rig reads this every frame. */
export type SceneId = 'hero' | 'cards' | 'spec' | 'pack' | 'finale' | 'after'

type State = {
  scene: SceneId
  steps: Record<string, number>
  active: number
  flipped: boolean
}

let state: State = { scene: 'hero', steps: {}, active: 0, flipped: false }
const subs = new Set<() => void>()

export const store = {
  get: () => state,
  set(patch: Partial<State>) {
    state = { ...state, ...patch }
    subs.forEach((f) => f())
  },
  setStep(key: string, n: number) {
    if (state.steps[key] === n) return
    store.set({ steps: { ...state.steps, [key]: n } })
  },
  subscribe(f: () => void) {
    subs.add(f)
    return () => {
      subs.delete(f)
    }
  },
}

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(store.subscribe, () => select(state))
}

/** Normalized pointer position, -1..1 on both axes. Mutated directly, never triggers renders. */
export const pointer = { x: 0, y: 0 }

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )
}

export function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}
