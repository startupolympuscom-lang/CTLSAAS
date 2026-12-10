"use client"

import { useEffect, useRef, useState } from "react"

/** True once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, inView])

  return { ref, inView }
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const onChange = () => setReduced(query.matches)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])
  return reduced
}

/** Types `text` out character by character once `active` is true. */
export function useTypewriter(text: string, active: boolean, speed = 18) {
  const [output, setOutput] = useState("")
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!active) {
      setOutput("")
      return
    }
    if (reduced) {
      setOutput(text)
      return
    }
    let i = 0
    setOutput("")
    const id = window.setInterval(() => {
      i += 2
      setOutput(text.slice(0, i))
      if (i >= text.length) window.clearInterval(id)
    }, speed)
    return () => window.clearInterval(id)
  }, [text, active, speed, reduced])

  return { output, done: output.length >= text.length }
}
