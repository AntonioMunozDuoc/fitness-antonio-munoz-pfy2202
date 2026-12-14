import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// En desarrollo la app vive en "/" (Cypress apunta a http://localhost:5173).
// Al compilar (y al probar la compilación con `npm run preview`) usa la ruta del repositorio como base, como en GitHub Pages.
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/fitness-antonio-munoz-pfy2202/" : "/",
  plugins: [react()],
  server: { port: 5173, strictPort: true },
}));
