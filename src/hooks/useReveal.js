import { useEffect, useRef, useState } from "react"

// Hook sencillo: añade la clase "visible" cuando el elemento entra en pantalla.
// Úsalo así:  const { ref, visto } = useReveal()
export function useReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [visto, setVisto] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisto(true)
          observer.unobserve(entry.target) // solo una vez
        }
      })
    }, options)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visto }
}
