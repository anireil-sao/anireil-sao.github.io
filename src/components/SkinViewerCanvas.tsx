import { useEffect, useRef } from 'react'
import { SkinViewer } from 'skinview3d'
import type { SkinModel } from '../types'

export function SkinViewerCanvas({ skinUrl, model }: { skinUrl: string; model: SkinModel }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const viewerRef = useRef<SkinViewer | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const viewer = new SkinViewer({ canvas, width: 380, height: 480, skin: skinUrl })
    viewer.controls.enableRotate = true
    viewer.controls.enableZoom = false
    viewer.controls.enablePan = false
    viewer.autoRotate = false
    viewerRef.current = viewer

    const resize = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const width = Math.max(1, Math.floor(entry.contentRect.width))
      const height = Math.max(1, Math.floor(entry.contentRect.height))
      viewer.setSize(width, height)
    })
    resize.observe(canvas.parentElement ?? canvas)
    return () => {
      resize.disconnect()
      viewer.dispose()
      viewerRef.current = null
    }
  }, [])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return
    void viewer.loadSkin(skinUrl, { model: model === 'slim' ? 'slim' : 'default' })
  }, [skinUrl, model])

  return <canvas ref={canvasRef} className="skin-viewer-canvas" aria-label="Интерактивная 3D-модель скина. Перетаскивай мышью, чтобы повернуть персонажа." />
}
