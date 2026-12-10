"use client"

import { useEffect, useRef } from "react"

/**
 * Dot grid drawn on a canvas. Dots near the pointer light up in CTL yellow
 * and swell slightly, like the dot patterns on the brand posts.
 */
export function DotField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const gap = 28
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let width = 0
    let height = 0
    let frame = 0
    let running = true

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.15
      pointer.y += (pointer.ty - pointer.y) * 0.15
      ctx.clearRect(0, 0, width, height)
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const d = Math.hypot(x - pointer.x, y - pointer.y)
          const t = Math.max(0, 1 - d / 170)
          ctx.beginPath()
          ctx.arc(x, y, 1.1 + t * 2.4, 0, Math.PI * 2)
          ctx.fillStyle = t > 0 ? `rgba(244, 210, 31, ${0.18 + t * 0.82})` : "rgba(255, 255, 255, 0.10)"
          ctx.fill()
        }
      }
      if (running && !reduced) frame = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - rect.left
      pointer.ty = e.clientY - rect.top
    }
    const onLeave = () => {
      pointer.tx = -9999
      pointer.ty = -9999
    }

    resize()
    draw()
    const parent = canvas.parentElement
    window.addEventListener("resize", resize)
    parent?.addEventListener("pointermove", onMove)
    parent?.addEventListener("pointerleave", onLeave)

    // Pause the loop when the hero is off screen.
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting
      if (visible && !running) {
        running = true
        draw()
      } else if (!visible) {
        running = false
        cancelAnimationFrame(frame)
      }
    })
    observer.observe(canvas)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("resize", resize)
      parent?.removeEventListener("pointermove", onMove)
      parent?.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />
}
