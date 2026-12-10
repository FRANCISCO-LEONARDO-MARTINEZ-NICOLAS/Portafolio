/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        night: '#0a0714',
        surface: '#14111f',
        muted: '#a1a1aa',
        accent: '#facc15',
        ok: '#10b981',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '820px' },
    },
  },
  plugins: [],
}
