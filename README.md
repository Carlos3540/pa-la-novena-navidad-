# 🎄 Pa' la Novena — Catálogo de Anchetas Navideñas

Landing page / catálogo navideño hecho en **React + Vite + Tailwind CSS**.
Diseño responsivo (rojo navideño), animaciones (nieve, aparición al hacer scroll),
barra superior de anuncios, botón flotante de WhatsApp, precios tachados, nivel de
alcohol sobre la foto, visor de imágenes al tocar el producto (compatible con
celular), medios de pago (Bre-B, Daviplata, Nequi y contra entrega) y envío gratis.
Cada combo abre WhatsApp con un mensaje ya escrito.

Los iconos son de la librería **react-icons** (se instala solo con `npm install`).
El logo está en `public/logo.png` y la mascota (el buñuelo) en `public/mascota.png`.

---

## 🚀 Cómo verlo en tu computador (local)

Necesitas tener **Node.js 18 o superior** instalado (descárgalo en https://nodejs.org).

```bash
# 1. Entra a la carpeta
cd anchetas-navidad

# 2. Instala las dependencias (solo la primera vez)
npm install

# 3. Arranca el sitio
npm run dev
```

Abre el enlace que aparece (normalmente http://localhost:5173).

---

## ✏️ Lo que probablemente quieras cambiar

### 1) WhatsApp, nombre, pagos y envío
Archivo: **`src/data/site.js`**
- `whatsapp`: tu número con código de país, sin espacios. (Colombia = `57` + número)
- `nombre`, `eslogan`, `envioGratis`.
- `PAGOS`: aquí cambias la llave Bre-B, Daviplata, Nequi, etc.
  Los logos están en `public/pagos/`.

### 2) Precios de los combos  💲
Archivo: **`src/data/combos.js`**
Cada combo tiene:
```js
precioAntes: 69900,  // precio TACHADO
precio: 54900,       // precio REAL que paga el cliente
```
Escribe solo el número (sin `$` ni puntos). El sitio le da el formato bonito.
- Para ocultar el tachado: `precioAntes: null`
- Para "Consultar precio": `precio: null`
- `alcohol: "6%"` muestra el nivel de alcohol sobre la foto (null si no lleva licor).

### 3) Fotos
Están en **`public/products/`**. Si cambias una foto, deja el **mismo nombre**
o actualiza la ruta `imagen:` del combo.

### 4) Textos y colores
- Colores de marca: `tailwind.config.js` (sección `colors.navidad`).
- Textos del banner: `src/components/Hero.jsx`.

---

## 📦 Subir a GitHub + Vercel (GRATIS)

### Paso A — Subir a GitHub
```bash
cd anchetas-navidad
git init
git add .
git commit -m "Catálogo navideño Pa' la Novena"
git branch -M main
# Crea un repo vacío en github.com y copia su URL:
git remote add origin https://github.com/TU_USUARIO/anchetas-navidad.git
git push -u origin main
```

### Paso B — Publicar en Vercel
1. Entra a **https://vercel.com** e inicia sesión con tu cuenta de GitHub (gratis).
2. Clic en **Add New → Project**.
3. Elige el repositorio `anchetas-navidad`.
4. Vercel detecta **Vite** automáticamente. Deja todo por defecto:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Clic en **Deploy** y listo. En ~1 minuto tendrás tu enlace público
   (algo como `https://anchetas-navidad.vercel.app`).

Cada vez que hagas `git push`, Vercel actualiza el sitio solo. ✨

---

## 🗂️ Estructura del proyecto

```
anchetas-navidad/
├── public/
│   ├── favicon.svg
│   ├── logo.png             → logo de la marca
│   ├── mascota.png          → el buñuelo mascota
│   ├── pagos/               → logos Bre-B, Daviplata, Nequi, contra entrega
│   └── products/            → todas las fotos de productos/combos
├── src/
│   ├── components/          → Hero, Combos, Pagos, Footer, WhatsApp flotante, etc.
│   │   └── icons.js         → todos los iconos navideños (react-icons)
│   ├── data/
│   │   ├── site.js          → marca, WhatsApp, PAGOS, envío (EDITAR)
│   │   └── combos.js        → combos, PRECIOS y alcohol (EDITAR)
│   ├── hooks/useReveal.js   → animación al hacer scroll
│   ├── lib/helpers.js       → formato de precios y links de WhatsApp
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
├── vercel.json
└── package.json
```

---

¡Feliz Navidad y muchas ventas! 🎅🎁
