/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E85D3F',
          hover: '#D54C2F',
          container: '#FDE5DF',
          'container-dark': '#3D211B',
          'on-container': '#6B1D0C',
          'on-container-dark': '#FFB4A2',
        },
        basil: {
          DEFAULT: '#3A8F5D',
          hover: '#2F784D',
          container: '#E7F4EC',
          'container-dark': '#1A3124',
          'on-container': '#1E5B37',
          'on-container-dark': '#8CE0AD',
        },
        surface: {
          DEFAULT: '#FAF8F5',
          dark: '#141210',
          card: '#FFFFFF',
          'card-dark': '#201D1A',
          low: '#F5F1EA',
          'low-dark': '#1B1815',
          high: '#EAE3D8',
          'high-dark': '#2B2622',
          border: '#EDE7DE',
          'border-dark': '#322C27',
        },
        ink: {
          DEFAULT: '#2C2623',
          dark: '#F5F0EB',
          muted: '#6E655F',
          'muted-dark': '#A89F96',
          subtle: '#9C9189',
          'subtle-dark': '#787068',
        },
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Noto Sans SC"', '"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
      },
      boxShadow: {
        kitchen: '0 4px 20px rgba(44, 38, 35, 0.05)',
        'kitchen-hover': '0 12px 28px rgba(44, 38, 35, 0.09)',
        'kitchen-dark': '0 4px 20px rgba(0, 0, 0, 0.35)',
        'tomato-glow': '0 8px 24px rgba(232, 93, 63, 0.25)',
      },
    },
  },
  plugins: [],
};
