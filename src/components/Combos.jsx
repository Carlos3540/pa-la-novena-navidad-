import { COMBOS } from "../data/combos.js"
import ComboCard from "./ComboCard.jsx"
import { IWine, ICookie } from "./icons.js"

export default function Combos() {
  return (
    <section id="combos" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      {/* Encabezado */}
      <div className="mb-10 text-center">
        <p className="font-semibold uppercase tracking-widest text-navidad-rojo">
          Nuestras anchetas
        </p>
        <h2 className="mt-2 flex items-center justify-center gap-3 font-display text-4xl text-navidad-verde sm:text-5xl">
          <IWine className="text-navidad-rojo" /> Combos de Vino &amp; Galletas <ICookie className="text-navidad-dorado" />
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Cada combo trae una selección especial para regalar.
          Toca el que te guste y te escribimos por WhatsApp. ¡Con envío gratis!
        </p>
      </div>

      {/* Grid de combos */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {COMBOS.map((combo, i) => (
          <ComboCard key={combo.id} combo={combo} index={i} />
        ))}
      </div>
    </section>
  )
}
