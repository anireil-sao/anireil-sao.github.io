import { useEffect, useState } from 'react'
import { resolveSkinUrl } from '../lib/api'

const headCache = new Map<string, string>()

function extractHeadDataUrl(img: HTMLImageElement): string {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  ctx.imageSmoothingEnabled = false
  // Base face (8,8,8,8)
  ctx.drawImage(img, 8, 8, 8, 8, 0, 0, 64, 64)
  // Hat / hair overlay (40,8,8,8) if present
  if (img.naturalWidth >= 64 && img.naturalHeight >= 32) {
    ctx.drawImage(img, 40, 8, 8, 8, 0, 0, 64, 64)
  }
  return canvas.toDataURL('image/png')
}

export function SkinAvatar({
  username,
  className = '',
  version = 'default',
}: {
  username: string
  className?: string
  version?: string
}) {
  const skinUrl = resolveSkinUrl(
    `/skins/${encodeURIComponent(username)}.png?v=${encodeURIComponent(version)}`
  )
  const cacheKey = `${username}:${version}`
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    () => headCache.get(cacheKey) ?? null
  )
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
    const cached = headCache.get(cacheKey)
    if (cached) {
      setAvatarUrl(cached)
      return
    }
    if (!skinUrl) {
      setFailed(true)
      return
    }
    let cancelled = false
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      if (cancelled) return
      try {
        const dataUrl = extractHeadDataUrl(img)
        if (dataUrl) {
          headCache.set(cacheKey, dataUrl)
          setAvatarUrl(dataUrl)
        } else {
          setFailed(true)
        }
      } catch {
        setFailed(true)
      }
    }
    img.onerror = () => {
      if (!cancelled) setFailed(true)
    }
    img.src = skinUrl
    return () => {
      cancelled = true
    }
  }, [cacheKey, skinUrl])

  return (
    <span className={`skin-avatar ${className}`} aria-label={`Скин игрока ${username}`}>
      {!failed && avatarUrl ? (
        <img src={avatarUrl} alt="" draggable={false} />
      ) : (
        <span className="avatar-fallback">{username.slice(0, 1).toUpperCase()}</span>
      )}
    </span>
  )
}
