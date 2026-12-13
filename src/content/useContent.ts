import { useEffect, useState } from 'react'
import defaults from './content.json'
import { normalizers } from './normalize'
import type { Content } from './types'

export type SyncStatus = 'connecting' | 'live' | 'offline'

const CACHE_KEY = 'portfolio:content:v2'
const keys = Object.keys(normalizers) as (keyof Content)[]
const fallback = defaults as unknown as Content

function apply(raw: Partial<Record<keyof Content, unknown>>): Content {
  const out = { ...fallback }
  for (const k of keys) {
    if (!(k in raw)) continue
    const value = (normalizers[k] as (v: unknown, d: unknown) => unknown)(raw[k], fallback[k])
    if (value !== undefined) (out as Record<string, unknown>)[k] = value
  }
  return out
}

function readCache(): Partial<Record<keyof Content, unknown>> {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

/**
 * Contenu du portfolio : valeurs par défaut embarquées (content.json),
 * puis dernière version en cache, puis données Firebase en temps réel.
 * Chaque nœud est écouté séparément : une modification dans la console
 * Firebase est visible instantanément, sans redéploiement.
 */
export function useContent() {
  const [raw, setRaw] = useState(readCache)
  const [status, setStatus] = useState<SyncStatus>('connecting')

  useEffect(() => {
    let cancelled = false
    const unsubs: (() => void)[] = []

    // Le SDK Firebase est chargé après le premier rendu : la page s'affiche
    // immédiatement avec le contenu embarqué.
    import('../lib/firebase').then(({ subscribe, watchConnection }) => {
      if (cancelled) return
      unsubs.push(watchConnection((ok) => setStatus(ok ? 'live' : 'offline')))
      for (const key of keys) {
        unsubs.push(
          subscribe(
            key,
            (value) =>
              setRaw((prev) => {
                const next = { ...prev }
                if (value === null) delete next[key]
                else next[key] = value
                try {
                  localStorage.setItem(CACHE_KEY, JSON.stringify(next))
                } catch {
                  /* stockage indisponible : sans importance */
                }
                return next
              }),
            (err) => console.warn(`[firebase] ${key}:`, err.message),
          ),
        )
      }
    }).catch(() => setStatus('offline'))

    return () => {
      cancelled = true
      unsubs.forEach((u) => u())
    }
  }, [])

  return { content: apply(raw), status }
}
