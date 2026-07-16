import flowbitePlugin from 'flowbite/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite-react/dist/esm/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          cream: '#FDFBF7',
          terracotta: '#C05C46',
          sage: '#8F9779',
          sand: '#EADBC8',
          blue: '#1E3A8A',
          cyan: '#06B6D4',
          royal: '#3B82F6',
          navy: '#0F172A',
          charcoal: '#1E293B',
          black: '#000000',
          midnight: '#070B19',
          glass: 'rgba(255,255,255,0.70)',
          glassBorder: 'rgba(234, 219, 200, 0.4)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'aura-gradient': 'linear-gradient(to right, #06B6D4, #3B82F6, #1E3A8A)',
        'aura-gradient-135': 'linear-gradient(135deg, #06B6D4, #3B82F6, #1E3A8A)',
      },
    },
  },
  plugins: [
    flowbitePlugin,
  ],
}
