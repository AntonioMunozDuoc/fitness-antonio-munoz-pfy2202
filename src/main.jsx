import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import App from "./App.jsx";
import { crearCliente } from "./apollo.js";
import { PlanProvider } from "./context/PlanContext.jsx";
import "./index.css";

const client = crearCliente();

// El backend es un mock, así que MSW se activa siempre.
async function enableMocking() {
  const { worker } = await import("./mocks/browser.js");
  return worker.start({
    onUnhandledRequest: "bypass",
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  });
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ApolloProvider client={client}>
          <PlanProvider>
            <App />
          </PlanProvider>
        </ApolloProvider>
      </HashRouter>
    </StrictMode>
  );
});
