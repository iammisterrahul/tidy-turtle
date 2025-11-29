import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        objectivity: ["var(--font-objectivity)"],
        gothic: ["var(--font-gothic)"],
        times: ["var(--font-times)"],
      },
    },
  },
  plugins: [
    animate,
  ],
};

export default config;
