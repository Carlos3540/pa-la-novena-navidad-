import { useReveal } from "../hooks/useReveal.js"
import {
  formatoPrecio,
  linkComboWhatsApp,
  porcentajeDescuento,
} from "../lib/helpers.js"
import { MARCA } from "../data/site.js"
import { useLightbox } from "./Lightbox.jsx"
import { IStar, ICheck, IWhatsapp, IWine, ITruck, IZoom } from "./icons.js"

export default function ComboCard({ combo, index }) {
  const { ref, visto } = useReveal()
  const abrir = useLightbox()
  const desc = porcentajeDescuento(combo.precioAntes, combo.precio)

  return (
    <article
      ref={ref}
      className={`tarjeta reveal ${visto ? "visible" : ""} flex flex-col`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      {/* Imagen con etiquetas encima (tócala para verla en grande) */}
      <button
        type="button"
        onClick={() => abrir(combo.imagen, combo.nombre)}
        aria-label={`Ver imagen de ${combo.nombre}`}
        className="group relative block w-full cursor-zoom-in"
      >
        <img
          src={combo.imagen}
          alt={`Ancheta ${combo.nombre}`}
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Etiqueta "más pedido" */}
        {combo.estrella && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navidad-dorado px-3 py-1 text-xs font-bold text-navidad-rojo-vino shadow">
            <IStar /> El más pedido
          </span>
        )}

        {/* Etiqueta de DESCUENTO (arriba derecha) */}
        {desc && (
          <span className="absolute right-3 top-3 rounded-full bg-navidad-rojo px-3 py-1 text-xs font-bold text-white shadow">
            -{desc}%
          </span>
        )}

        {/* Icono de lupa: indica que se puede ampliar */}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
          <IZoom /> Ver
        </span>

        {/* Etiqueta de NIVEL DE ALCOHOL (abajo derecha) */}
        {combo.alcohol && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-navidad-rojo-osc/90 px-3 py-1 text-xs font-semibold text-white shadow backdrop-blur">
            <IWine /> {combo.alcohol} Vol.
          </span>
        )}
      </button>

      {/* Contenido */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-titulo text-xl font-bold text-navidad-verde">
          {combo.nombre}
        </h3>
        <p className="mt-1.5 flex-1 text-sm text-gray-600">{combo.descripcion}</p>

        {/* Incluye */}
        {combo.incluye?.length > 0 && (
          <ul className="mt-3 space-y-1">
            {combo.incluye.map((item) => (
              <li key={item} className="flex items-start gap-1.5 text-xs text-gray-500">
                <ICheck className="mt-0.5 shrink-0 text-navidad-verde" /> {item}
              </li>
            ))}
          </ul>
        )}

        {/* Precios */}
        <div className="mt-4 flex items-end gap-2">
          {combo.precio != null ? (
            <>
              <span className="text-2xl font-extrabold text-navidad-rojo">
                {formatoPrecio(combo.precio)}
              </span>
              {combo.precioAntes != null && (
                <span className="mb-0.5 text-sm text-gray-400 line-through">
                  {formatoPrecio(combo.precioAntes)}
                </span>
              )}
            </>
          ) : (
            <span className="text-lg font-semibold text-navidad-verde">Consulta el precio</span>
          )}
        </div>

        {/* Recordatorio de envío gratis */}
        {MARCA.envioGratis && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-navidad-verde">
            <ITruck /> Envío gratis incluido
          </p>
        )}

        {/* Botón WhatsApp -> abre chat con mensaje de este combo */}
        <a
          href={linkComboWhatsApp(combo.nombre)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta mt-3 w-full"
        >
          <IWhatsapp className="text-lg" /> Pedir este combo
        </a>
      </div>
    </article>
  )
}
