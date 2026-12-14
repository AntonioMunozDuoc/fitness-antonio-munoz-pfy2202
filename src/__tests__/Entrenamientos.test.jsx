// Pruebas del listado (REST mock): carga, búsqueda, filtro por categoría, sin resultados y error.
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server.js";
import Entrenamientos from "../pages/Entrenamientos.jsx";
import { renderConProveedores } from "../test-utils.jsx";

const tarjetas = () => screen.findAllByTestId("tarjeta-entrenamiento");

describe("Entrenamientos (REST)", () => {
  test("muestra el estado de carga y luego los 8 entrenamientos del REST mock", async () => {
    renderConProveedores(<Entrenamientos />);
    expect(screen.getByRole("status")).toBeInTheDocument();

    expect(await tarjetas()).toHaveLength(8);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  test("filtra por nombre sin distinguir mayúsculas", async () => {
    renderConProveedores(<Entrenamientos />);
    await tarjetas();

    await userEvent.type(screen.getByLabelText("Buscar"), "YOGA");
    const visibles = await tarjetas();
    expect(visibles).toHaveLength(1);
    expect(visibles[0]).toHaveTextContent("Yoga para despertar");
  });

  test("filtra por categoría", async () => {
    renderConProveedores(<Entrenamientos />);
    await tarjetas();

    await userEvent.selectOptions(screen.getByLabelText("Categoría"), "fuerza");
    expect(await tarjetas()).toHaveLength(3);
    expect(screen.getByRole("option", { name: "HIIT" })).toBeInTheDocument();
  });

  test("avisa cuando ningún entrenamiento coincide", async () => {
    renderConProveedores(<Entrenamientos />);
    await tarjetas();

    await userEvent.type(screen.getByLabelText("Buscar"), "natación");
    expect(screen.getByText(/Ningún entrenamiento coincide/)).toBeInTheDocument();
    expect(screen.queryAllByTestId("tarjeta-entrenamiento")).toHaveLength(0);
  });

  test("muestra un error si el servidor falla", async () => {
    server.use(http.get("/api/entrenamientos", () => HttpResponse.json({}, { status: 500 })));
    renderConProveedores(<Entrenamientos />);

    expect(await screen.findByRole("alert")).toHaveTextContent("Error del servidor (500).");
  });
});
