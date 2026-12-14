import { defineConfig } from "cypress";

// Las pruebas E2E corren contra la app levantada con `npm run dev` (MSW responde en el navegador).
export default defineConfig({
  e2e: { baseUrl: "http://localhost:5173", video: false, supportFile: "cypress/support/e2e.js" },
});
