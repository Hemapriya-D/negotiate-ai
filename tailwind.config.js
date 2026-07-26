/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#050510',
          900: '#050510',
          800: '#0A0B1E',
          700: '#0F1130',
          600: '#161A3D',
        },
        electric: {
          DEFAULT: '#4C7FFF',
          50: '#EAF0FF',
          100: '#D6E1FF',
          300: '#8FB0FF',
          400: '#6C97FF',
          500: '#4C7FFF',
          600: '#2F5FE0',
          700: '#2247B8',
        },
        violet: {
          DEFAULT: '#9B5CFF',
          400: '#B586FF',
          500: '#9B5CFF',
          600: '#7C3FE0',
          700: '#5F2CB3',
        },
        cyan_glow: {
          DEFAULT: '#5EEAD4',
          400: '#5EEAD4',
        },
        ink: {
          DEFAULT: '#F4F6FF',
          muted: '#9BA3C7',
          faint: '#6871A0',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(76,127,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(76,127,255,0.08) 1px, transparent 1px)',
        'aurora-blue': 'radial-gradient(circle, rgba(76,127,255,0.35) 0%, rgba(76,127,255,0) 70%)',
        'aurora-violet': 'radial-gradient(circle, rgba(155,92,255,0.35) 0%, rgba(155,92,255,0) 70%)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(76,127,255,0.45)',
        'glow-violet': '0 0 40px -8px rgba(155,92,255,0.45)',
        glass: '0 8px 32px 0 rgba(0,0,0,0.45)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(24px, -30px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        dash: {
          from: { strokeDashoffset: '24' },
          to: { strokeDashoffset: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        drift: 'drift 14s ease-in-out infinite',
        'drift-slow': 'drift 22s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        dash: 'dash 1.4s linear infinite',
        twinkle: 'twinkle 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
