// postcss.config.js
export default module.exports = {
  plugins: {
    "@tailwindcss/postcss": {
      content: [
        "./pages/**/*.{js,jsx}",
        "./components/**/*.{js,jsx}",
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    },
    autoprefixer: {},
  },
};
