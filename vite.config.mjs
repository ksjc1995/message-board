import { defineConfig } from "vite";

// Vite compiles JSX and TypeScript itself; no React plugin is needed.
export default defineConfig({
  envPrefix: "REACT_APP_",
  build: { outDir: "build" },
});
