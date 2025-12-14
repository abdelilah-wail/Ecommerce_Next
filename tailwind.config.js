/** @type {import('tailwindcss').Config} */
const config= {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'shop_light_pink': 'var(--color-shop_light_pink)',
        'shop_dark_green': 'var(--color-shop_dark_green)',
        'shop_btn_dark_green': 'var(--color-shop_btn_dark_green)',
        'shop_light_bg': 'var(--color-shop_light_bg)',
        'shop_light_green': 'var(--color-shop_light_green)',
        'shop_orange': 'var(--color-shop_orange)',
        'darkColor': 'var(--color-darkColor)',
        'lightColor': 'var(--color-lightColor)',
        'lightOrange': 'var(--color-lightOrange)',
      },
      fontFamily: {
        poppins: ['var(--font-poppins)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
