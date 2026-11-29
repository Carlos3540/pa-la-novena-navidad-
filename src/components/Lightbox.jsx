import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { IClose } from "./icons.js"

// ============================================================
//  🔍  LIGHTBOX (visor de imágenes)
//  Permite abrir la foto del producto en grande al tocarla.
//  Funciona en celular (tocar fuera o la X para cerrar).
//
//  Uso:  const abrir = useLightbox()
//        <button onClick={() => abrir(src, "Nombre")}> ... </button>
// ============================================================

const LightboxContext = createContext(() => {})
export function useLightbox() {
  return useContext(LightboxContext)
}

export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null) // { src, title }

  const abrir = useCallback((src, title) => setItem({ src, title }), [])
  const cerrar = useCallback(() => setItem(null), [])

  // Cerrar con tecla Escape y bloquear el scroll del fondo
  useEffect(() => {
    if (!item) return
    const onKey = (e) => e.key === "Escape" && cerrar()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [item, cerrar])

  return (
    <LightboxContext.Provider value={abrir}>
      {children}

      {item && (
        <div
          onClick={cerrar}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          {/* Botón cerrar (área grande para el dedo) */}
          <button
            onClick={cerrar}
            aria-label="Cerrar imagen"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-2xl text-white transition-colors hover:bg-white/30"
          >
            <IClose />
          </button>

          {/* Imagen (no cierra al tocarla) */}
          <img
            src={item.src}
            alt={item.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
          />

          {item.title && (
            <p className="mt-4 text-center text-lg font-semibold text-white">{item.title}</p>
          )}
          <p className="mt-1 text-xs text-white/60">Toca fuera de la imagen para cerrar</p>
        </div>
      )}
    </LightboxContext.Provider>
  )
}
