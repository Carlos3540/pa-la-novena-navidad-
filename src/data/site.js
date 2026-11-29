// ============================================================
//  ⚙️  CONFIGURACIÓN GENERAL DE LA MARCA
//  Edita aquí lo básico: nombre, WhatsApp, pagos, envío.
// ============================================================

export const MARCA = {
  nombre: "Pa' la Novena",
  eslogan: "Brindis, galletas y alegría colombiana",
  logo: "/logo.png",          // imagen del logo (en /public/logo.png)
  mascota: "/mascota.png",    // el buñuelo mascota (en /public/mascota.png)

  // WhatsApp: código de país (57 = Colombia) + número SIN espacios ni símbolos
  whatsapp: "573183414381",
  whatsappVisible: "+57 318 341 4381",

  envioGratis: true,          // pon false si dejas de dar envío gratis
  ciudad: "Colombia",
  instagram: "",              // opcional: "https://instagram.com/tumarca"
  facebook: "",               // opcional
}

// ============================================================
//  💳  MEDIOS DE PAGO
//  Edita las llaves / números aquí. Los logos están en /public/pagos/
// ============================================================
export const PAGOS = [
  { id: "breb",          nombre: "Llave Bre-B",         valor: "@millave1023364631", logo: "/pagos/breb.png" },
  { id: "daviplata",     nombre: "Daviplata",           valor: "318 341 4381",       logo: "/pagos/daviplata.png" },
  { id: "nequi",         nombre: "Nequi",               valor: "312 861 0797",       logo: "/pagos/nequi.png" },
  { id: "contraentrega", nombre: "Pago contra entrega", valor: "Paga al recibir",    logo: "/pagos/contraentrega.png" },
]

// Mensaje que se auto-escribe en WhatsApp cuando el cliente toca un combo.
// {combo} se reemplaza por el nombre del combo automáticamente.
export const PLANTILLA_WHATSAPP =
  "Hola Pa' la Novena, quiero pedir la ancheta *{combo}*. ¿Me das más información y la disponibilidad?"

// Mensaje general del botón flotante / botones del banner
export const MENSAJE_GENERAL =
  "Hola Pa' la Novena, quiero información sobre las anchetas navideñas."
