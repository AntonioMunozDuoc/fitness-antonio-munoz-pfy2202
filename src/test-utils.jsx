import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import { crearCliente } from "./apollo.js";
import { PlanProvider } from "./context/PlanContext.jsx";

// Activa desde ya los cambios de React Router v7 (evita los avisos de deprecación en consola).
export const FUTURO_ROUTER = { v7_startTransition: true, v7_relativeSplatPath: true };

// Renderiza con los mismos proveedores que la app: router en memoria, Apollo Client y plan.
export function renderConProveedores(ui, { ruta = "/" } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]} future={FUTURO_ROUTER}>
      <ApolloProvider client={crearCliente()}>
        <PlanProvider>{ui}</PlanProvider>
      </ApolloProvider>
    </MemoryRouter>
  );
}

// Guarda un plan en el navegador antes de renderizar (misma clave que PlanContext).
export const sembrarPlan = (items) => localStorage.setItem("plan-entrenamientos", JSON.stringify(items));

export const ITEM_CARDIO = { id: "1", titulo: "Cardio matutino", categoria: "cardio", duracion: 30, calorias: 255, completado: false };
export const ITEM_HIIT = { id: "4", titulo: "HIIT quema grasa", categoria: "hiit", duracion: 20, calorias: 310, completado: false };
