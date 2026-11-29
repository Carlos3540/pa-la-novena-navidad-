import { MARCA, PLANTILLA_WHATSAPP, MENSAJE_GENERAL } from "../data/site.js"

// Formatea un número como precio colombiano:  54900  ->  "$54.900"
export function formatoPrecio(valor) {
  if (valor == null) return null
  return "$" + new Intl.NumberFormat("es-CO").format(valor)
}

// Arma el link de WhatsApp con el mensaje pre-escrito para un combo
export function linkComboWhatsApp(nombreCombo) {
  const texto = PLANTILLA_WHATSAPP.replace("{combo}", nombreCombo)
  return `https://wa.me/${MARCA.whatsapp}?text=${encodeURIComponent(texto)}`
}

// Link general de WhatsApp (botón flotante, banner, etc.)
export function linkWhatsAppGeneral(mensaje = MENSAJE_GENERAL) {
  return `https://wa.me/${MARCA.whatsapp}?text=${encodeURIComponent(mensaje)}`
}

// Calcula el % de descuento entre el precio tachado y el real
export function porcentajeDescuento(antes, ahora) {
  if (!antes || !ahora || antes <= ahora) return null
  return Math.round(((antes - ahora) / antes) * 100)
}
