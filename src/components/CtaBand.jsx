import { MARCA } from "../data/site.js"
import { linkWhatsAppGeneral } from "../lib/helpers.js"
import { IWhatsapp, ISnowman } from "./icons.js"

// Franja de llamado a la acción (entre secciones)
export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-navidad-verde-osc to-navidad-verde px-4 py-14 text-center">
      <div className="pointer-events-none absolute inset-0 opacity-20"
           style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      <div className="relative mx-auto max-w-2xl">
        <h2 className="flex items-center justify-center gap-3 font-display text-4xl text-white sm:text-5xl">
          <ISnowman /> ¡No te quedes sin la tuya!
        </h2>
        <p className="mt-3 text-white/90">
          Las anchetas vuelan en diciembre. Aparta la tuya hoy mismo
          {MARCA.envioGratis && " con envío totalmente GRATIS"}.
        </p>
        <a
          href={linkWhatsAppGeneral()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-navidad-rojo shadow-xl transition-transform hover:scale-105"
        >
          <IWhatsapp className="text-xl" /> Escríbenos ahora
        </a>
      </div>
    </section>
  )
}
