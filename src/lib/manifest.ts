import { MANIFEST_URL, RELEASES_URL, SERVER_ADDRESS } from '../config'
import type { LauncherManifest, ManifestMod } from '../types'

const fallbackManifest: LauncherManifest = {
  minecraft: '1.21.11',
  fabric_loader: '0.18.4',
  server_ip: SERVER_ADDRESS,
  launcher_version: '0.2.0',
  launcher_download_url: '',
  mods: [],
  optional_mods: [],
}

export async function loadManifest(): Promise<LauncherManifest> {
  const response = await fetch(MANIFEST_URL, { cache: 'no-store' })
  if (!response.ok) throw new Error(`Manifest недоступен (${response.status})`)
  const data = (await response.json()) as LauncherManifest
  return {
    ...fallbackManifest,
    ...data,
    mods: Array.isArray(data.mods) ? data.mods : [],
    optional_mods: Array.isArray(data.optional_mods) ? data.optional_mods : [],
  }
}

export function getLauncherUrl(manifest: LauncherManifest | null): string {
  const url = manifest?.launcher_download_url?.trim()
  return url || RELEASES_URL
}

export function getMods(manifest: LauncherManifest | null): Array<ManifestMod & { source: 'required' | 'optional' }> {
  if (!manifest) return []
  return [
    ...(manifest.mods ?? []).map((mod) => ({ ...mod, source: 'required' as const })),
    ...(manifest.optional_mods ?? []).map((mod) => ({ ...mod, source: 'optional' as const })),
  ]
}
