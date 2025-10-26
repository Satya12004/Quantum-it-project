/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"], // Apni files ka path ensure karein
    theme: {
      extend: {},
    },
    plugins: [require("tailwindcss"), require("autoprefixer"), require("daisyui")], // Saare plugins ek sath likhein
    daisyui: {
      themes: ["light", "dark", "cupcake"], // Apni themes define karein
    },
  };
  
  