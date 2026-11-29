import { ITruck, ICard, IWhatsapp, ICheck } from "./icons.js"

// Barra superior de anuncios (siempre visible) con texto en movimiento.
// Da publicidad constante al ENVÍO GRATIS y a los medios de pago.
const MENSAJES = [
  { Icono: ITruck, texto: "ENVÍO GRATIS en toda la ciudad" },
  { Icono: ICard, texto: "Paga con Bre-B, Nequi o Daviplata" },
  { Icono: ICheck, texto: "También aceptamos pago contra entrega" },
  { Icono: IWhatsapp, texto: "Pide hoy por WhatsApp y recíbela en casa" },
]

function Pista() {
  // Un bloque de mensajes (se repite dos veces para el bucle continuo)
  return (
    <div className="flex shrink-0 items-center">
      {MENSAJES.map(({ Icono, texto }, i) => (
        <span key={i} className="mx-6 inline-flex items-center gap-2 text-sm font-semibold">
          <Icono className="text-navidad-dorado-claro" /> {texto}
          <span className="ml-6 text-navidad-dorado">●</span>
        </span>
      ))}
    </div>
  )
}

export default function TopBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 overflow-hidden bg-gradient-to-r from-navidad-verde-osc via-navidad-verde to-navidad-verde-osc py-2 text-white">
      <div className="marquee-track">
        <Pista />
        <Pista />
      </div>
    </div>
  )
}
