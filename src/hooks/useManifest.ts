import { useEffect, useState } from 'react'
import { loadManifest } from '../lib/manifest'
import type { LauncherManifest } from '../types'

export function useManifest() {
  const [manifest, setManifest] = useState<LauncherManifest | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    loadManifest()
      .then((value) => { if (active) setManifest(value) })
      .catch(() => { if (active) setError(true) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return { manifest, loading, error }
}
