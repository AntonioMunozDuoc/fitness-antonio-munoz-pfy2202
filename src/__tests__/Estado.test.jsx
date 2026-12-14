// Pruebas del componente Estado: carga, error y contenido.
import { render, screen } from "@testing-library/react";
import Estado from "../components/Estado.jsx";

describe("Estado", () => {
  test("muestra el mensaje de carga mientras los datos no están listos", () => {
    render(<Estado loading error="">Contenido</Estado>);
    expect(screen.getByRole("status")).toHaveTextContent("Cargando...");
    expect(screen.queryByText("Contenido")).not.toBeInTheDocument();
  });

  test("muestra el error como alerta", () => {
    render(<Estado loading={false} error="Algo salió mal">Contenido</Estado>);
    expect(screen.getByRole("alert")).toHaveTextContent("Algo salió mal");
    expect(screen.queryByText("Contenido")).not.toBeInTheDocument();
  });

  test("renderiza el contenido cuando no hay carga ni error", () => {
    render(<Estado loading={false} error="">Contenido</Estado>);
    expect(screen.getByText("Contenido")).toBeInTheDocument();
  });
});
