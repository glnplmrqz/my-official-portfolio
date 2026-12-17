/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  // Bootstrap owns the base reset; disabling Preflight prevents CSS conflicts.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        accent: "#3298d4",
        ink: "#171b22",
        muted: "#777f89"
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
