import { PAGOS } from "../data/site.js"
import { useReveal } from "../hooks/useReveal.js"
import { ICard } from "./icons.js"

export default function Pagos() {
  const { ref, visto } = useReveal()

  return (
    <section id="pagos" className="bg-navidad-crema px-4 py-16 md:py-20">
      <div ref={ref} className={`reveal ${visto ? "visible" : ""} mx-auto max-w-5xl`}>
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-2 font-semibold uppercase tracking-widest text-navidad-rojo">
            <ICard /> Medios de pago
          </p>
          <h2 className="mt-2 font-display text-4xl text-navidad-verde sm:text-5xl">
            Paga fácil y seguro
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Acepta tu método favorito. Envíanos el comprobante por WhatsApp y despachamos tu ancheta.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {PAGOS.map((m) => (
            <div
              key={m.id}
              className="flex flex-col items-center rounded-2xl bg-white p-5 text-center shadow-md ring-1 ring-black/5 transition-transform hover:-translate-y-1"
            >
              <div className="flex h-16 w-full items-center justify-center">
                <img src={m.logo} alt={m.nombre} className="max-h-14 max-w-[85%] object-contain" />
              </div>
              <h3 className="mt-3 font-semibold text-navidad-verde">{m.nombre}</h3>
              <p className="mt-1 select-all text-sm font-medium text-gray-500">{m.valor}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
