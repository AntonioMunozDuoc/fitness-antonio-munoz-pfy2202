// Pruebas de Mi plan: plan vacío, resumen, completar, deshacer y quitar.
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MiPlan from "../pages/MiPlan.jsx";
import { ITEM_CARDIO, ITEM_HIIT, renderConProveedores, sembrarPlan } from "../test-utils.jsx";

describe("MiPlan", () => {
  test("invita a elegir un entrenamiento cuando el plan está vacío", () => {
    renderConProveedores(<MiPlan />);
    expect(screen.getByText(/Tu plan está vacío/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver entrenamientos" })).toHaveAttribute("href", "/entrenamientos");
    expect(screen.queryByTestId("item-plan")).not.toBeInTheDocument();
  });

  test("lista los entrenamientos del plan con un resumen en cero", () => {
    sembrarPlan([ITEM_CARDIO, ITEM_HIIT]);
    renderConProveedores(<MiPlan />);

    expect(screen.getAllByTestId("item-plan")).toHaveLength(2);
    expect(screen.getByText("Completados: 0 de 2")).toBeInTheDocument();
    expect(screen.getByText("Minutos entrenados: 0 min")).toBeInTheDocument();
    expect(screen.getByText("Calorías quemadas: 0 kcal")).toBeInTheDocument();
  });

  test("marcar un entrenamiento como completado actualiza el resumen y se puede deshacer", async () => {
    sembrarPlan([ITEM_CARDIO, ITEM_HIIT]);
    renderConProveedores(<MiPlan />);
    const [primero] = screen.getAllByTestId("item-plan");

    await userEvent.click(within(primero).getByRole("button", { name: "Marcar completado" }));
    expect(within(primero).getByRole("button", { name: "Completado ✓" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Completados: 1 de 2")).toBeInTheDocument();
    expect(screen.getByText("Minutos entrenados: 30 min")).toBeInTheDocument();
    expect(screen.getByText("Calorías quemadas: 255 kcal")).toBeInTheDocument();

    await userEvent.click(within(primero).getByRole("button", { name: "Completado ✓" }));
    expect(screen.getByText("Completados: 0 de 2")).toBeInTheDocument();
  });

  test("suma los minutos de varios entrenamientos completados en horas", async () => {
    sembrarPlan([ITEM_CARDIO, { ...ITEM_HIIT, duracion: 90 }]);
    renderConProveedores(<MiPlan />);

    for (const boton of screen.getAllByRole("button", { name: "Marcar completado" })) await userEvent.click(boton);
    expect(screen.getByText("Minutos entrenados: 2 h")).toBeInTheDocument();
  });

  test("quitar elimina el entrenamiento y deja el plan vacío al final", async () => {
    sembrarPlan([ITEM_CARDIO, ITEM_HIIT]);
    renderConProveedores(<MiPlan />);

    await userEvent.click(within(screen.getAllByTestId("item-plan")[0]).getByRole("button", { name: "Quitar" }));
    expect(screen.getAllByTestId("item-plan")).toHaveLength(1);
    expect(screen.queryByText("Cardio matutino")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Quitar" }));
    expect(screen.getByText(/Tu plan está vacío/)).toBeInTheDocument();
  });
});
