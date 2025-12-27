/** @type {import('tailwindcss').Config} */
module.exports = {
  // Include all files containing NativeWind or Tailwind classes
  content: [
    "./App.tsx",
    "./app/**/*.{js,jsx,ts,tsx}", // Expo Router directory
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};
