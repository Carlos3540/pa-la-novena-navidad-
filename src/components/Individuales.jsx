import { INDIVIDUALES } from "../data/combos.js"
import { useReveal } from "../hooks/useReveal.js"
import { useLightbox } from "./Lightbox.jsx"
import { formatoPrecio, linkComboWhatsApp } from "../lib/helpers.js"
import { ITree, IWine, IZoom, IWhatsapp } from "./icons.js"

function CardMini({ p, index }) {
  const { ref, visto } = useReveal()
  const abrir = useLightbox()

  return (
    <div
      ref={ref}
      className={`tarjeta reveal ${visto ? "visible" : ""} flex flex-col`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      {/* Imagen: tócala para verla en grande */}
      <button
        type="button"
        onClick={() => abrir(p.imagen, p.nombre)}
        aria-label={`Ver imagen de ${p.nombre}`}
        className="group relative block w-full cursor-zoom-in"
      >
        <img
          src={p.imagen}
          alt={p.nombre}
          className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
          <IZoom /> Ver
        </span>
        {p.alcohol && (
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-navidad-rojo-osc/90 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow backdrop-blur">
            <IWine /> {p.alcohol} Vol.
          </span>
        )}
      </button>

      {/* Info + pedir por WhatsApp */}
      <a
        href={linkComboWhatsApp(p.nombre)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col p-4"
      >
        <h3 className="font-semibold text-navidad-verde">{p.nombre}</h3>
        <p className="mt-0.5 flex-1 text-xs text-gray-500">{p.descripcion}</p>
        <p className="mt-2 text-sm font-bold text-navidad-rojo">
          {p.precio != null ? formatoPrecio(p.precio) : "Consultar precio"}
        </p>
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#128C7E]">
          <IWhatsapp /> Pedir
        </span>
      </a>
    </div>
  )
}

export default function Individuales() {
  return (
    <section id="individuales" className="bg-navidad-rojo-vino py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-widest text-navidad-dorado">
            ¿Quieres armar el tuyo?
          </p>
          <h2 className="mt-2 flex items-center justify-center gap-3 font-display text-4xl text-white sm:text-5xl">
            <ITree className="text-navidad-dorado" /> También individuales
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Elige tus vinos y galletas favoritos por separado. Escríbenos y te cotizamos.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {INDIVIDUALES.map((p, i) => (
            <CardMini key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
