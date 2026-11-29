import { MARCA, PAGOS } from "../data/site.js"
import { linkWhatsAppGeneral } from "../lib/helpers.js"
import { IWhatsapp, ITree, ITruck, IGift, ICard, IStar } from "./icons.js"

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden
                 bg-gradient-to-br from-navidad-rojo-vino via-navidad-rojo to-navidad-rojo-vino
                 pt-32 pb-16"
    >
      {/* Luces / brillos de fondo */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-navidad-dorado/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-black/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
        {/* Texto */}
        <div className="text-center md:text-left">
          {/* Badge envío gratis (grande y llamativo) */}
          {MARCA.envioGratis && (
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-white/40 bg-navidad-dorado px-5 py-2
                             text-base font-bold uppercase tracking-wide text-navidad-rojo-vino shadow-xl animate-float">
              <ITruck className="text-lg" /> Envío GRATIS a toda la ciudad
            </span>
          )}

          <h1 className="font-display text-5xl leading-tight text-white drop-shadow-lg sm:text-6xl md:text-7xl">
            Anchetas <span className="texto-dorado">Navideñas</span>
          </h1>

          <p className="mt-3 font-titulo text-2xl text-navidad-dorado-claro sm:text-3xl">
            {MARCA.nombre}
          </p>
          <p className="mt-1 text-sm uppercase tracking-widest text-white/60">
            {MARCA.eslogan}
          </p>

          <p className="mx-auto mt-4 max-w-md text-lg text-white/85 md:mx-0">
            Combos únicos de <strong>vino y galletas</strong> para regalar amor
            esta Navidad. Pide fácil y rápido por WhatsApp.
          </p>

          {/* Beneficios rápidos */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-white ring-1 ring-white/20">
              <IGift className="text-navidad-dorado" /> Listas para regalar
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-white ring-1 ring-white/20">
              <ICard className="text-navidad-dorado" /> Pago contra entrega
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-white ring-1 ring-white/20">
              <IStar className="text-navidad-dorado" /> Calidad garantizada
            </span>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:items-start">
            <a href={linkWhatsAppGeneral()} target="_blank" rel="noopener noreferrer" className="btn-cta text-lg">
              <IWhatsapp className="text-xl" /> Pedir por WhatsApp
            </a>
            <a href="#combos" className="btn-oro text-lg">
              <ITree /> Ver combos
            </a>
          </div>

          {/* Fila de medios de pago aceptados */}
          <div className="mt-8 flex flex-col items-center gap-2 md:items-start">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/70">
              <ICard className="text-navidad-dorado" /> Aceptamos
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              {PAGOS.map((m) => (
                <span
                  key={m.id}
                  title={m.nombre}
                  className="flex h-9 items-center rounded-lg bg-white px-2.5 shadow-md"
                >
                  <img src={m.logo} alt={m.nombre} className="max-h-5 w-auto object-contain" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Mascota (buñuelo) */}
        <div className="relative mx-auto max-w-[20rem] md:max-w-sm">
          <div className="absolute inset-x-6 bottom-6 h-10 rounded-full bg-black/30 blur-xl" />
          <img
            src={MARCA.mascota}
            alt="Buñuelo, la mascota de Pa' la Novena"
            className="relative animate-float drop-shadow-2xl"
            loading="eager"
          />
          {/* Sello de descuento */}
          <div className="absolute -right-1 top-2 flex h-20 w-20 rotate-12 items-center justify-center
                          rounded-full bg-navidad-rojo text-center text-white shadow-xl animate-wiggle">
            <span className="text-xs font-bold leading-tight">OFERTAS<br/>NAVIDAD</span>
          </div>
        </div>
      </div>

      {/* Franja de luces inferior */}
      <div className="franja-luces absolute bottom-0 h-2 w-full" />
    </section>
  )
}
