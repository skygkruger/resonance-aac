/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // RESONANCE Color Palette
        bg: {
          DEFAULT: '#16141a',
          light: '#1f1c25',
          card: '#1a1720',
        },
        text: {
          DEFAULT: '#e8e3db',
          muted: '#7a7267',
        },
        primary: {
          DEFAULT: '#c4a7e7',
          light: '#d4bff0',
          dark: '#a48ac7',
        },
        secondary: '#a8d8b9',
        mint: '#a8d8b9',
        coral: '#eb6f92',
        border: {
          DEFAULT: '#3d3847',
          light: '#2d2935',
        },
      },
      fontFamily: {
        mono: ['JetBrainsMono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
