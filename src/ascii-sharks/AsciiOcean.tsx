import { useEffect, useRef } from 'react'
import { OceanEngine, type OceanOptions } from './engine'
import { HERO_SHARKS } from './presets'
import type { SharkSpec } from './world'

interface Props {
  sharks?: SharkSpec[]
  options?: OceanOptions
}

/** Full-viewport ASCII ocean, as in the upstream dark.html demo. Sits behind page content. */
export default function AsciiOcean({ sharks = HERO_SHARKS, options }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const engine = new OceanEngine(canvas, sharks, { theme: 'light', contain: true, ...options })
    return () => engine.destroy()
    // The roster is fixed for the life of the canvas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="ascii-ocean" />
      <div className="ascii-pool" aria-hidden="true" />
    </>
  )
}
