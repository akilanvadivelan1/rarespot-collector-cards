import { useCallback, useState } from 'react'

const KEY = 'rarespot:waitlist:v1'

type Entry = { email: string; genre?: string; queue: number; kind: 'spotter' | 'shop'; at: string }

function load(): Entry[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]') as Entry[]
  } catch {
    return []
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Simulated queue: no server. Entries live only in this browser's localStorage. */
export function useWaitlist(kind: Entry['kind']) {
  const [result, setResult] = useState<Entry | null>(null)
  const [error, setError] = useState('')

  const submit = useCallback(
    (email: string, genre?: string) => {
      const clean = email.trim().toLowerCase()
      if (!isEmail(clean)) {
        setError('Enter a valid email address, like driver@example.com.')
        return false
      }
      setError('')
      const all = load()
      const existing = all.find((e) => e.email === clean && e.kind === kind)
      const entry: Entry =
        existing ?? { email: clean, genre, kind, queue: 400 + (hash(clean) % 560), at: new Date().toISOString() }
      if (!existing) {
        try {
          localStorage.setItem(KEY, JSON.stringify([...all, entry]))
        } catch {
          /* storage blocked, still confirm */
        }
      }
      setResult(entry)
      return true
    },
    [kind],
  )

  const reset = useCallback(() => setResult(null), [])
  return { result, error, submit, reset }
}

export const pad = (n: number) => String(n).padStart(4, '0')
