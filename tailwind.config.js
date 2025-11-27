/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",       // <-- recursive **
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',
        secondary: '#F59E0B',
        accent: '#000000ff',
        accentWhite: '#ffffffff',
        LightText: '#6f6f6fff',
        DarkBlue: '#023e8a',
        DarkerBlue: '#03045e',
        orange:'#fb8500',
        darkOrange:'#9b2226',
        bgLight:'#e9ecef',
        lightBlue:'#023e8a',
        lighterBlue:'#2563eb',
        lightGreen:'#38b000',
        lightRed:'#e63946',
      },
    },
  },
  plugins: [],
}
