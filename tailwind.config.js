/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Montserrat en las dos: es la del sistema visual y la misma que llevan las
        // piezas. Un prospecto que llega de un reel tiene que reconocer el sitio.
        space: ['Montserrat', 'system-ui', 'sans-serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      colors: {
        solar: {
          negro: '#0E0E0E',
          amarillo: '#FCC254',
          tinta: '#3D2E05',
        },
      },
    },
  },
  plugins: [],
}