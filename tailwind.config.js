/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#050507',
        night: '#090d16',
        surface: '#11131a',
        muted: '#a1a1aa',
        accent: '#fbbf24',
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
