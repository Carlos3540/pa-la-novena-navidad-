/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🎄 Paleta navideña de la marca — cámbiala si quieres otro estilo
        navidad: {
          verde: "#0f5132",      // verde pino (ahora solo detalle/acento)
          "verde-osc": "#0b3d26",
          rojo: "#c81d25",       // rojo navideño
          "rojo-osc": "#8f121a", // rojo oscuro
          "rojo-vino": "#5e0d13",// rojo vino (fondos oscuros)
          "rojo-brillante": "#d6202a",
          dorado: "#e0b64b",     // dorado / estrella
          "dorado-claro": "#f5d98b",
          crema: "#fff8ec",      // fondo crema
          nieve: "#f7fbff",
        },
      },
      fontFamily: {
        display: ['"Mountains of Christmas"', 'cursive'],
        titulo: ['"Playfair Display"', 'serif'],
        cuerpo: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shine: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseSoft: {
          '0%,100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(37,211,102,0.55)' },
          '50%': { transform: 'scale(1.06)', boxShadow: '0 0 0 14px rgba(37,211,102,0)' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out forwards',
        float: 'float 4s ease-in-out infinite',
        shine: 'shine 3s linear infinite',
        pulseSoft: 'pulseSoft 2.2s ease-in-out infinite',
        wiggle: 'wiggle 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
