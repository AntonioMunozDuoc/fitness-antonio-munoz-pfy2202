// Pruebas de la tarjeta de un entrenamiento: datos visibles y enlace al detalle.
import { screen } from "@testing-library/react";
import EntrenamientoCard from "../components/EntrenamientoCard.jsx";
import { renderConProveedores } from "../test-utils.jsx";

const entrenamiento = { id: "4", titulo: "HIIT quema grasa", duracion: 20, categoria: "hiit", nivel: "Avanzado" };

describe("EntrenamientoCard", () => {
  test("muestra título, categoría, duración y nivel", () => {
    renderConProveedores(<EntrenamientoCard entrenamiento={entrenamiento} />);
    expect(screen.getByRole("heading", { name: "HIIT quema grasa" })).toBeInTheDocument();
    expect(screen.getByText("HIIT")).toBeInTheDocument();
    expect(screen.getByText("20 min")).toBeInTheDocument();
    expect(screen.getByText("Avanzado")).toBeInTheDocument();
  });

  test("el enlace lleva al detalle del entrenamiento", () => {
    renderConProveedores(<EntrenamientoCard entrenamiento={entrenamiento} />);
    expect(screen.getByRole("link", { name: "Ver detalle" })).toHaveAttribute("href", "/entrenamientos/4");
  });
});
