// ============================================================
//  🎁  CATÁLOGO DE COMBOS (ANCHETAS)
// ============================================================
//
//  CÓMO EDITAR LOS PRECIOS  💲
//  --------------------------------------------------------
//     precioAntes:  →  precio TACHADO = lo que costaría comprando
//                      los productos POR SEPARADO (más caro).
//     precio:       →  precio REAL del combo (lo que paga el cliente).
//  Escribe SOLO el número (sin $ ni puntos).  Ej:  precio: 29000
//  - Para ocultar el tachado:  precioAntes: null
//  - Para "Consultar precio":  precio: null
//
//  NIVEL DE ALCOHOL  🍷   alcohol: "6%" (null si no lleva licor)
//  FOTO 🖼️  → /public/products/ .  Ruta: "/products/NOMBRE.jpg"
//
//  --- LISTA DE PRECIOS BASE (ref. para recalcular) -----------
//   Producto              Individual   En combo
//   Vino Cariñoso          24.000       22.000
//   Vino Moscatel Convier  22.000       21.000
//   Vino Valdemoro         16.000       15.000
//   Vino Dama Imperial     15.000       14.000
//   Galleta Caravana       11.500       11.000
//   Galleta Sultana         9.500        9.000
//   Galleta Rizadas (econ.) 7.000        7.000
//   Galleta Butter          6.000        5.000
// ============================================================

export const COMBOS = [
  {
    id: "fantasia-dulce",
    nombre: "Fantasía Dulce",
    estrella: true,
    descripcion:
      "Aperitivo Dama Imperial de manzana (750 ml) + 1 bolsa de Butter Cookies Danish Craft. El combo premium para sorprender.",
    incluye: ["1 Dama Imperial 750 ml", "1 Butter Cookies Danish Craft 150 g"],
    imagen: "/products/fantasia-dulce.jpg",
    alcohol: "6%",
    precioAntes: 25000, // 15.000 + 3x6.000
    precio: 19000,      // 14.000 + 3x5.000
  },
  {
    id: "brindis-dorado",
    nombre: "Brindis Dorado",
    estrella: false,
    descripcion:
      "Vino Moscatel Convier (750 ml) acompañado de la caja Galletas Rizadas Merry Christmas. Elegancia para la cena navideña.",
    incluye: ["1 Convier Vino Moscatel 750 ml", "15 Galletas Rizadas 200 g"],
    imagen: "/products/brindis-dorado.jpg",
    alcohol: "7%",
    precioAntes: 29000, // 22.000 + 7.000
    precio: 28000,      // 21.000 + 7.000
  },
  {
    id: "caravana-encantada",
    nombre: "Caravana Encantada",
    estrella: false,
    descripcion:
      "Dama Imperial manzana (750 ml) + paquete surtido Noel Caravana. Variedad de galletas para compartir en familia.",
    incluye: ["1 Dama Imperial 750 ml", "1 Noel Caravana 200 g"],
    imagen: "/products/caravana-encantada.jpg",
    alcohol: "6%",
    precioAntes: 26500, // 15.000 + 11.500
    precio: 25000,      // 14.000 + 11.000
  },
  {
    id: "abrazo-navideno",
    nombre: "Abrazo Navideño",
    estrella: false,
    descripcion:
      "Vino de manzana Cariñoso (750 ml) con el surtido Noel Caravana. Un detalle cálido para quien más quieres.",
    incluye: ["1 Cariñoso Vino de Manzana 750 ml", "1 Noel Caravana 200 g"],
    imagen: "/products/abrazo-navideno.jpg",
    alcohol: "7%",
    precioAntes: 35500, // 24.000 + 11.500
    precio: 33000,      // 22.000 + 11.000
  },
  {
    id: "dulce-tradicion",
    nombre: "Dulce Tradición",
    estrella: false,
    descripcion:
      "Vino de manzana Cariñoso (750 ml) + galletas Noel Sultana. El clásico que nunca falla en Navidad.",
    incluye: ["1 Cariñoso Vino de Manzana 750 ml", "1 Noel Sultana 220 g"],
    imagen: "/products/dulce-tradicion.jpg",
    alcohol: "7%",
    precioAntes: 33500, // 24.000 + 9.500
    precio: 31000,      // 22.000 + 9.000
  },
  {
    id: "tesoro-rojo",
    nombre: "Tesoro Rojo",
    estrella: false,
    descripcion:
      "Vino Rojo de Uva Valdemoro (750 ml) con la caja Galletas Rizadas Merry Christmas. Color y sabor de temporada.",
    incluye: ["1 Valdemoro Vino Rojo de Uva 750 ml", "1 Galletas Rizadas 200 g"],
    imagen: "/products/tesoro-rojo.jpg",
    alcohol: "6%",
    precioAntes: 23000, // 16.000 + 7.000
    precio: 22000,      // 15.000 + 7.000
  },
  {
    id: "noche-de-reyes",
    nombre: "Noche de Reyes",
    estrella: false,
    descripcion:
      "Vino Rojo de Uva Valdemoro (750 ml) + surtido Noel Caravana. Para brindar en las noches más especiales.",
    incluye: ["1 Valdemoro Vino Rojo de Uva 750 ml", "1 Noel Caravana 200 g"],
    imagen: "/products/noche-de-reyes.jpg",
    alcohol: "6%",
    precioAntes: 27500, // 16.000 + 11.500
    precio: 26000,      // 15.000 + 11.000
  },
  {
    id: "campanas-de-alegria",
    nombre: "Campanas de Alegría",
    estrella: false,
    descripcion:
      "Vino Moscatel Convier (750 ml) con el surtido Noel Caravana. Dulzura y alegría para regalar.",
    incluye: ["1 Convier Vino Moscatel 750 ml", "1 Noel Caravana 200 g"],
    imagen: "/products/campanas-de-alegria.jpg",
    alcohol: "7%",
    precioAntes: 33500, // 22.000 + 11.500
    precio: 32000,      // 21.000 + 11.000
  },
  {
    id: "encanto-de-manzana",
    nombre: "Encanto de Manzana",
    estrella: false,
    descripcion:
      "Vino de manzana Cariñoso (750 ml) + caja Galletas Rizadas Merry Christmas. Un encanto para la mesa navideña.",
    incluye: ["1 Cariñoso Vino de Manzana 750 ml", "1 Galletas Rizadas 200 g"],
    imagen: "/products/carinoso-galletas-rizadas.jpg",
    alcohol: "7%",
    precioAntes: 31000, // 24.000 + 7.000
    precio: 29000,      // 22.000 + 7.000
  },
  {
    id: "festin-navideno",
    nombre: "Festín Navideño",
    estrella: true,
    descripcion:
      "¡El más completo! Vino de manzana Cariñoso (750 ml) + Butter Cookies Danish Craft + Festival Malteada + Masmelos + Jumbo Mix. Para la fiesta en grande.",
    incluye: [
      "1 Cariñoso Vino de Manzana 750 ml",
      "3 Butter Cookies Danish Craft",
      "1 Festival Malteada",
      "1 Masmelos",
      "1 Jumbo Mix",
    ],
    imagen: "/products/festin-navideno.jpg",
    alcohol: "7%",
    // ⚠️ OJO: la parte fija (Cariñoso 22.000 + 3 Butter 15.000 = 37.000) está exacta.
    //    Festival + Masmelos + Jumbo Mix son un ESTIMADO (no me diste su precio).
    //    Ajusta estos dos números cuando tengas el valor real de esos 3 productos.
    precioAntes: 53000,
    precio: 47000,
  },
]

// ============================================================
//  🍷  PRODUCTOS INDIVIDUALES  (precios individuales)
// ============================================================
export const INDIVIDUALES = [
  { id: "dama-imperial", nombre: "Dama Imperial", descripcion: "Aperitivo de manzana 750 ml", imagen: "/products/dama-imperial.jpg", alcohol: "6%", precio: 15000 },
  { id: "carinoso", nombre: "Cariñoso Manzana", descripcion: "Vino de manzana 750 ml", imagen: "/products/carinoso.jpg", alcohol: "7%", precio: 24000 },
  { id: "convier", nombre: "Convier Moscatel", descripcion: "Vino Moscatel 750 ml", imagen: "/products/convier.jpg", alcohol: "7%", precio: 22000 },
  { id: "valdemoro", nombre: "Valdemoro Uva", descripcion: "Vino Rojo de Uva 750 ml", imagen: "/products/valdemoro.jpg", alcohol: "6%", precio: 16000 },
  { id: "butter-cookies", nombre: "Butter Cookies Danish", descripcion: "Galletas danesas de mantequilla 150 g", imagen: "/products/butter-cookies.jpg", alcohol: null, precio: 6000 },
  { id: "galletas-rizadas", nombre: "Galletas Rizadas", descripcion: "Merry Christmas · 200 g", imagen: "/products/galletas-rizadas.jpg", alcohol: null, precio: 7000 },
  { id: "noel-caravana", nombre: "Noel Caravana", descripcion: "Galletas surtidas 200 g", imagen: "/products/noel-caravana.jpg", alcohol: null, precio: 11500 },
  { id: "noel-sultana", nombre: "Noel Sultana", descripcion: "Galletas dulces 220 g", imagen: "/products/noel-sultana.jpg", alcohol: null, precio: 9500 },
]
