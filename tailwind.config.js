/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/tw-elements-react/dist/js/**/*.js",
  ],
  theme: {
    clipPath: {
      mypolygon: "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 1rem))",
    },
    extend: {
      colors: {
        gotrip: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#172554',
          950: '#0f172a',
        },
        ink: '#0b1220',
        muted: '#64748b',
        surface: '#f8fafc',
        line: '#e2e8f0',
        coral: '#ff6b4a',
        amber: '#f59e0b',
      },
      backgroundImage: {
        'food-pattern': "url('/media/images/bg1.jpg')",
        'red_paint': "url('/media/images/paint.png')",
        'red_paint_n': "url('/media/images/paint_n.png')",
        'black-wood': "url('/media/images/black-wood.jpg')",
        'brown-wood': "url('/media/images/brown-wood.jpg')",
        'order': "url('/media/images/order.png')",
        'hero-glow': 'radial-gradient(circle at top left, rgba(59,130,246,0.24), transparent 32%), radial-gradient(circle at 80% 20%, rgba(245,158,11,0.18), transparent 28%)',
      },
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.08)',
        card: '0 18px 45px rgba(15, 23, 42, 0.08)',
        glow: '0 18px 45px rgba(37, 99, 235, 0.18)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant('child', '&>*');
      addVariant('child-hover', '&>*:hover');
    },
    require('tailwind-clip-path'),
    require("tw-elements-react/dist/plugin.cjs")
  ],
}
