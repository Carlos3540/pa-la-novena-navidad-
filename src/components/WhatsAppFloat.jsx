import { linkWhatsAppGeneral } from "../lib/helpers.js"
import { IWhatsapp } from "./icons.js"

// Botón flotante de WhatsApp (abajo a la derecha, siempre visible)
export default function WhatsAppFloat() {
  return (
    <a
      href={linkWhatsAppGeneral()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-20 right-5 z-50 flex items-center gap-2 rounded-full
                 bg-[#25D366] px-4 py-3 text-white shadow-2xl animate-pulseSoft
                 transition-transform hover:scale-105"
    >
      <IWhatsapp className="text-2xl" />
      <span className="hidden text-sm font-semibold sm:inline">Pide por WhatsApp</span>
    </a>
  )
}
