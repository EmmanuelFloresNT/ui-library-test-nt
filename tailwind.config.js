/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./projects/web-app/src/**/*.{html,ts}",    // Tu aplicación
    "./projects/ui-components/src/**/*.{html,ts}" // Tu librería
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

