import { useEffect, useState } from 'react'
import { resolveSkinUrl } from '../lib/api'

const FALLBACK_SKIN = '/default-skin.png'
const OUTPUT_SIZE = 64

function cropHead(image: HTMLImageElement): string | null {
  const width = image.naturalWidth
  const height = image.naturalHeight
  if (!((width === 64 && (height === 32 || height === 64)) || (width === 128 && height === 128))) return null

  const scale = width / 64
  const canvas = document.createElement('canvas')
  canvas.width = OUTPUT_SIZE
  canvas.height = OUTPUT_SIZE
  const context = canvas.getContext('2d')
  if (!context) return null

  context.imageSmoothingEnabled = false
  context.clearRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE)
  context.drawImage(image, 8 * scale, 8 * scale, 8 * scale, 8 * scale, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE)

  // Legacy 64x32 skins do not have a separate head overlay region.
  if (height >= 64 * scale) {
    context.drawImage(image, 40 * scale, 8 * scale, 8 * scale, 8 * scale, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE)
  }

  return canvas.toDataURL('image/png')
}

export function SkinAvatar({ username, className = '', version = 'default' }: { username: string; className?: string; version?: string }) {
  const [avatar, setAvatar] = useState<string | null>(null)
  const [fallbackFailed, setFallbackFailed] = useState(false)
  const skinPath = `/skins/${encodeURIComponent(username)}.png?v=${encodeURIComponent(version)}`
  const skinUrl = resolveSkinUrl(skinPath)

  useEffect(() => {
    let disposed = false
    setAvatar(null)
    setFallbackFailed(false)

    const loadAndCrop = (source: string, isFallback: boolean) => {
      const image = new Image()
      image.crossOrigin = 'anonymous'
      image.onload = () => {
        if (disposed) return
        const cropped = cropHead(image)
        if (cropped) {
          setAvatar(cropped)
          return
        }
        if (!isFallback) loadAndCrop(FALLBACK_SKIN, true)
        else setFallbackFailed(true)
      }
      image.onerror = () => {
        if (disposed) return
        if (!isFallback) loadAndCrop(FALLBACK_SKIN, true)
        else setFallbackFailed(true)
      }
      image.src = source
    }

    loadAndCrop(skinUrl ?? FALLBACK_SKIN, !skinUrl)
    return () => { disposed = true }
  }, [skinUrl, username, version])

  return (
    <span className={`skin-avatar ${className}`} aria-label={`Скин игрока ${username}`}>
      {avatar ? <img src={avatar} alt="" /> : fallbackFailed ? <span className="avatar-fallback">{username.slice(0, 1).toUpperCase()}</span> : <span className="avatar-loading" aria-hidden="true" />}
    </span>
  )
}
