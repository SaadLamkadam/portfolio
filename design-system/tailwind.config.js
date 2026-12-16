/** DesignLens Pro — Tailwind config for High-Contrast Monochrome. Tokens only; no default shadcn/zinc values. */
module.exports = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}", "./app/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#fbfbf9",
        ink: "#0a0a0a",
        accent: "#0057ff",
        muted: "#5c5c5c",
      },
      fontFamily: {
        display: ["Archivo", ..."system-ui, sans-serif".split(",")],
        body: ["Archivo", ..."system-ui, sans-serif".split(",")],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xs: "0px", sm: "0px", md: "2px", pill: "999px",
      },
      maxWidth: { prose: "65ch", page: "1360px" },
    },
  },
  plugins: [],
};
