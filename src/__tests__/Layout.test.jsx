// Pruebas de la plantilla común: menú, contenido de la ruta, pie y contador del plan.
import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { ITEM_CARDIO, ITEM_HIIT, renderConProveedores, sembrarPlan } from "../test-utils.jsx";

const renderLayout = () =>
  renderConProveedores(
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<p>Contenido de la ruta</p>} />
      </Route>
    </Routes>
  );

describe("Layout", () => {
  test("muestra el menú principal, el contenido de la ruta y el pie", () => {
    renderLayout();
    const menu = screen.getByRole("navigation", { name: "Menú principal" });
    expect(menu).toHaveTextContent("Inicio");
    expect(screen.getByRole("link", { name: "Entrenamientos" })).toHaveAttribute("href", "/entrenamientos");
    expect(screen.getByRole("link", { name: "Mi plan" })).toHaveAttribute("href", "/mi-plan");
    expect(screen.getByText("Contenido de la ruta")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveTextContent("PFY2202");
  });

  test("no muestra contador cuando el plan está vacío", () => {
    renderLayout();
    expect(screen.queryByTestId("contador-plan")).not.toBeInTheDocument();
  });

  test("muestra cuántos entrenamientos hay en el plan", () => {
    sembrarPlan([ITEM_CARDIO, ITEM_HIIT]);
    renderLayout();
    expect(screen.getByTestId("contador-plan")).toHaveTextContent("2");
  });
});
