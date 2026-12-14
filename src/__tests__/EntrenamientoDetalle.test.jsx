// Pruebas del detalle (GraphQL mock): ejercicios, calorías, agregar al plan y errores.
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { graphql, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { server } from "../mocks/server.js";
import EntrenamientoDetalle from "../pages/EntrenamientoDetalle.jsx";
import { renderConProveedores } from "../test-utils.jsx";

const renderDetalle = (id) =>
  renderConProveedores(
    <Routes>
      <Route path="/entrenamientos/:id" element={<EntrenamientoDetalle />} />
    </Routes>,
    { ruta: `/entrenamientos/${id}` }
  );

describe("EntrenamientoDetalle (GraphQL)", () => {
  test("muestra el estado de carga y luego el detalle con sus ejercicios", async () => {
    renderDetalle("1");
    expect(screen.getByRole("status")).toBeInTheDocument();

    expect(await screen.findByRole("heading", { name: "Cardio matutino" })).toBeInTheDocument();
    expect(screen.getByText("Principiante")).toBeInTheDocument();
    const filas = within(screen.getByRole("table")).getAllByRole("row");
    expect(filas).toHaveLength(4); // Encabezado + 3 ejercicios.
    expect(within(filas[1]).getByText("Trote suave")).toBeInTheDocument();
    expect(within(filas[2]).getByText("30")).toBeInTheDocument(); // Repeticiones de Saltos de tijera.
  });

  test("suma las calorías de todos los ejercicios", async () => {
    renderDetalle("1");
    expect(await screen.findByText("Calorías estimadas: 255 kcal")).toBeInTheDocument();
  });

  test("permite agregar el entrenamiento al plan una sola vez", async () => {
    renderDetalle("2");
    const agregar = await screen.findByRole("button", { name: "Agregar a mi plan" });
    expect(screen.queryByRole("link", { name: "Ver mi plan" })).not.toBeInTheDocument();

    await userEvent.click(agregar);

    expect(screen.getByRole("button", { name: "En tu plan ✓" })).toBeDisabled();
    expect(screen.getByRole("link", { name: "Ver mi plan" })).toHaveAttribute("href", "/mi-plan");
    expect(JSON.parse(localStorage.getItem("plan-entrenamientos"))).toEqual([
      { id: "2", titulo: "Fuerza tren superior", categoria: "fuerza", duracion: 45, calorias: 265, completado: false },
    ]);
  });

  test("muestra el error de GraphQL cuando el entrenamiento no existe", async () => {
    renderDetalle("999");
    expect(await screen.findByRole("alert")).toHaveTextContent("Entrenamiento no encontrado");
  });

  test("muestra un error cuando falla la conexión", async () => {
    server.use(graphql.query("DetalleEntrenamiento", () => HttpResponse.error()));
    renderDetalle("1");
    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });
});
