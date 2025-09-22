module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.{js,vue,ts}",
    "./pages/**/*.{js,vue,ts}",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1D2A3A', // Dark sidebar/nav
        secondary: '#F5F7FA', // Light background
        accent: '#007BFF', // Blue for buttons/links
        text: '#2D3748', // Dark text
        muted: '#718096', // Subtle text
      },
      fontFamily: {
        sans: ['"Inter", sans-serif'],
      },
      spacing: {
        '72': '18rem',
        '84': '21rem',
      },
    },
  
  },
  plugins: [],
}