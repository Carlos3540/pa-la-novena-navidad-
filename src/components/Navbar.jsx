import { useEffect, useState } from "react"
import { MARCA } from "../data/site.js"
import { linkWhatsAppGeneral } from "../lib/helpers.js"
import { IGift } from "./icons.js"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-9 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-navidad-rojo-vino/95 backdrop-blur shadow-lg py-1.5"
          : "bg-transparent py-3"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
        {/* Logo de la marca */}
        <a href="#inicio" className="flex items-center gap-2">
          <img
            src={MARCA.logo}
            alt={MARCA.nombre}
            className="h-12 w-auto drop-shadow-md md:h-14"
          />
          <span className="hidden font-titulo text-lg font-bold text-navidad-dorado-claro sm:block">
            {MARCA.nombre}
          </span>
        </a>

        {/* Links */}
        <nav className="hidden items-center gap-7 md:flex">
          <a href="#combos" className="text-white/90 transition-colors hover:text-navidad-dorado">Combos</a>
          <a href="#individuales" className="text-white/90 transition-colors hover:text-navidad-dorado">Individuales</a>
          <a href="#pagos" className="text-white/90 transition-colors hover:text-navidad-dorado">Pagos</a>
          <a href="#contacto" className="text-white/90 transition-colors hover:text-navidad-dorado">Contacto</a>
        </nav>

        <a
          href={linkWhatsAppGeneral()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta !px-5 !py-2 text-sm"
        >
          <IGift /> Pedir
        </a>
      </div>
    </header>
  )
}
