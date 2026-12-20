import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  build: {
    // `three` is a dependency-free package that only the lazily imported
    // GalaxyCanvas reaches, so isolating it into its own long-cache chunk is
    // safe and keeps it out of the initial entry graph. Do NOT also pin
    // @react-three/* or shared React internals to a manual chunk here: those
    // have circular edges with the app graph that would drag `three` back into
    // the entry's modulepreload list. Everything else is split automatically
    // at the dynamic import boundary.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three/")) return "three";
        },
      },
    },
    chunkSizeWarningLimit: 700,
  },
});
