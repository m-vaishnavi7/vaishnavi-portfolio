// tailwind.config.cjs
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Winky Rough"', 'ui-sans-serif', 'system-ui'],

        // you can add a named family if you like:
        europa: ['Europa'],
        // "font-winky" will now map to "Winky Rough"
        winky: ['"Winky Rough"', 'cursive'],
      },
    },
  },
  plugins: [],
}
