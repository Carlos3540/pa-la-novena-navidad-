import { MARCA } from "../data/site.js"
import { linkWhatsAppGeneral } from "../lib/helpers.js"
import { IWhatsapp, IPin, IClock, ITruck } from "./icons.js"

export default function Footer() {
  return (
    <footer id="contacto" className="bg-navidad-rojo-vino px-4 pt-14 pb-8 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        {/* Marca */}
        <div>
          <img src={MARCA.logo} alt={MARCA.nombre} className="h-16 w-auto" />
          <p className="mt-3 text-sm text-white/60">{MARCA.eslogan}</p>
          {MARCA.envioGratis && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-navidad-rojo px-3 py-1 text-xs font-semibold text-white">
              <ITruck /> Envío GRATIS
            </p>
          )}
        </div>

        {/* Contacto */}
        <div>
          <h4 className="font-semibold text-white">Contáctanos</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <IWhatsapp className="text-navidad-dorado" />
              <a
                href={linkWhatsAppGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navidad-dorado hover:underline"
              >
                {MARCA.whatsappVisible}
              </a>
            </li>
            <li className="flex items-center gap-2"><IPin className="text-navidad-dorado" /> {MARCA.ciudad}</li>
            <li className="flex items-center gap-2"><IClock className="text-navidad-dorado" /> Lun a Sáb · 8:00 a.m. – 8:00 p.m.</li>
          </ul>
        </div>

        {/* Enlaces */}
        <div>
          <h4 className="font-semibold text-white">Catálogo</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#combos" className="hover:text-navidad-dorado">Combos de vino y galletas</a></li>
            <li><a href="#individuales" className="hover:text-navidad-dorado">Productos individuales</a></li>
            <li><a href="#pagos" className="hover:text-navidad-dorado">Medios de pago</a></li>
            <li><a href="#inicio" className="hover:text-navidad-dorado">Volver al inicio</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {MARCA.nombre} · Hecho con cariño para tu Navidad.
        <br className="sm:hidden" />
        <span className="ml-1">Bebe con moderación. El exceso de alcohol es perjudicial para la salud.</span>
      </div>
    </footer>
  )
}
