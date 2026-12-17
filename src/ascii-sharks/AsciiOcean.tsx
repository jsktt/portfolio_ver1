import { useEffect, useRef } from 'react'
import { OceanEngine, type OceanOptions } from './engine'
import { HERO_SHARKS } from './presets'
import type { SharkSpec } from './world'

interface Props {
  sharks?: SharkSpec[]
  options?: OceanOptions
}

/** Full-viewport ASCII ocean, as in the upstream dark.html demo. Sits behind page content. */
export default function AsciiOcean({ sharks, options }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    // Phones get a smaller cast: seven sharks crowd a narrow screen and cost battery.
    const cast = sharks ?? (window.innerWidth < 640 ? HERO_SHARKS.slice(0, 4) : HERO_SHARKS)
    const engine = new OceanEngine(canvas, cast, { theme: 'light', contain: true, ...options })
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
