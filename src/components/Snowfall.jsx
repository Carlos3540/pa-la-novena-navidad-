import { useMemo } from "react"

// ❄️ Nieve cayendo (pura CSS, sin emojis). Cambia CANTIDAD para más/menos copos.
const CANTIDAD = 40

export default function Snowfall() {
  const copos = useMemo(() => {
    return Array.from({ length: CANTIDAD }).map((_, i) => {
      const izquierda = Math.random() * 100
      const duracion = 6 + Math.random() * 9 // entre 6s y 15s
      const retraso = Math.random() * -15
      const tam = 3 + Math.random() * 6 // tamaño del copo (px)
      const opacidad = 0.4 + Math.random() * 0.5
      return { i, izquierda, duracion, retraso, tam, opacidad }
    })
  }, [])

  return (
    <div aria-hidden="true">
      {copos.map((c) => (
        <span
          key={c.i}
          className="snow"
          style={{
            left: `${c.izquierda}vw`,
            width: `${c.tam}px`,
            height: `${c.tam}px`,
            opacity: c.opacidad,
            animationDuration: `${c.duracion}s`,
            animationDelay: `${c.retraso}s`,
          }}
        />
      ))}
    </div>
  )
}
