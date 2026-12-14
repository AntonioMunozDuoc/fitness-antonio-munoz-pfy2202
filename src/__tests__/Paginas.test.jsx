// Pruebas de las páginas simples: Inicio y 404.
import { screen } from "@testing-library/react";
import Home from "../pages/Home.jsx";
import NotFound from "../pages/NotFound.jsx";
import { renderConProveedores } from "../test-utils.jsx";

describe("Home", () => {
  test("presenta la app y enlaza al listado y al plan", () => {
    renderConProveedores(<Home />);
    expect(screen.getByRole("heading", { name: "Registra y sigue tus entrenamientos" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver entrenamientos" })).toHaveAttribute("href", "/entrenamientos");
    expect(screen.getByRole("link", { name: "Ir a mi plan" })).toHaveAttribute("href", "/mi-plan");
  });
});

describe("NotFound", () => {
  test("avisa que la página no existe y permite volver al inicio", () => {
    renderConProveedores(<NotFound />);
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/");
  });
});
