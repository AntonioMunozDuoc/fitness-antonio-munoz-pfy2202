// Pruebas de integración: flujo completo entre páginas con las rutas reales y MSW.
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App.jsx";
import { renderConProveedores } from "../test-utils.jsx";

describe("App (flujo completo con MSW)", () => {
  test("elegir un entrenamiento, agregarlo al plan y completarlo", async () => {
    renderConProveedores(<App />);

    await userEvent.click(screen.getByRole("link", { name: "Ver entrenamientos" }));
    const tarjetas = await screen.findAllByTestId("tarjeta-entrenamiento");
    await userEvent.click(tarjetas[0].querySelector("a"));

    expect(await screen.findByRole("heading", { name: "Cardio matutino" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Agregar a mi plan" }));
    expect(screen.getByTestId("contador-plan")).toHaveTextContent("1");

    await userEvent.click(screen.getByRole("link", { name: /^Mi plan/ }));
    expect(screen.getByRole("heading", { name: "Mi plan" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Marcar completado" }));
    expect(screen.getByText("Completados: 1 de 1")).toBeInTheDocument();
  });

  test("una ruta inexistente muestra la página 404", () => {
    renderConProveedores(<App />, { ruta: "/ruta-que-no-existe" });
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
  });

  test("el detalle de un entrenamiento inexistente muestra el error", async () => {
    renderConProveedores(<App />, { ruta: "/entrenamientos/999" });
    expect(await screen.findByRole("alert")).toHaveTextContent("Entrenamiento no encontrado");
  });
});
