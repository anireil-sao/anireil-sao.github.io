import { useEffect, useState } from 'react'
import { resolveSkinUrl } from '../lib/api'

export function SkinAvatar({ username, className = '', version = 'default' }: { username: string; className?: string; version?: string }) {
  const [failed, setFailed] = useState(false)
  const skinUrl = resolveSkinUrl(`/skins/${encodeURIComponent(username)}.png?v=${encodeURIComponent(version)}`)
  useEffect(() => setFailed(false), [username, version])
  return (
    <span className={`skin-avatar ${className}`} aria-label={`Скин игрока ${username}`}>
      {!failed && skinUrl ? <img key={`${username}-${version}`} src={skinUrl} alt="" onError={() => setFailed(true)} /> : <span className="avatar-fallback">{username.slice(0, 1).toUpperCase()}</span>}
    </span>
  )
}
