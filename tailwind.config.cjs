/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx,js,jsx,mdx}",
    "./src/components/**/*.{ts,tsx,js,jsx,mdx}",
    "./src/**/*.{ts,tsx,js,jsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'oswald': ['Oswald', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'orbitron': ['Orbitron', 'monospace'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: "#FF0808",
          dark: "#0B0E13",
          gray: "#f3f7fb",
          darkGray: "#1C1D20",
          card: "#141922",
          line: "#242B36",
          glow: "#FF4040",
          inputBorder:"rgba(255, 255, 255, 0.05)",
          input:"rgba(255, 255, 255, 0.05)"
        },
      },
      boxShadow: {
        glow: "0 0 24px rgba(255,8,8,0.40)"
      },
      backgroundImage: {
        'solar-main': 'linear-gradient(#FF0808 0%, #7A0202 50%, #FF0808 100%)',
        'solar-right': 'linear-gradient(to right, #FF0808 0%, #7A0202 50%, #FF0808 100%)',
      },
    },
  },
  plugins: [],
};
