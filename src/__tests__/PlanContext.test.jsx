// Pruebas del contexto del plan: agregar, completar, quitar y persistencia en el navegador.
import { act, renderHook } from "@testing-library/react";
import { PlanProvider, usePlan } from "../context/PlanContext.jsx";
import { ITEM_CARDIO, ITEM_HIIT, sembrarPlan } from "../test-utils.jsx";

const { completado, ...entrenamiento } = ITEM_CARDIO;
const renderPlan = () => renderHook(() => usePlan(), { wrapper: PlanProvider });

describe("PlanContext", () => {
  test("agrega un entrenamiento y evita duplicados", () => {
    const { result } = renderPlan();
    act(() => result.current.agregar(entrenamiento));
    act(() => result.current.agregar(entrenamiento));

    expect(result.current.plan).toHaveLength(1);
    expect(result.current.plan[0]).toMatchObject({ id: "1", completado: false });
    expect(result.current.estaEnPlan("1")).toBe(true);
    expect(result.current.estaEnPlan("2")).toBe(false);
  });

  test("alterna el estado completado", () => {
    const { result } = renderPlan();
    act(() => result.current.agregar(entrenamiento));
    act(() => result.current.alternarCompletado("1"));
    expect(result.current.plan[0].completado).toBe(true);
    act(() => result.current.alternarCompletado("1"));
    expect(result.current.plan[0].completado).toBe(false);
  });

  test("quita un entrenamiento sin afectar a los demás", () => {
    sembrarPlan([ITEM_CARDIO, ITEM_HIIT]);
    const { result } = renderPlan();
    act(() => result.current.quitar("1"));
    expect(result.current.plan.map((item) => item.id)).toEqual(["4"]);
  });

  test("guarda el plan en el navegador", () => {
    const { result } = renderPlan();
    act(() => result.current.agregar(entrenamiento));
    expect(JSON.parse(localStorage.getItem("plan-entrenamientos"))).toHaveLength(1);
  });

  test("recupera el plan guardado al iniciar", () => {
    sembrarPlan([ITEM_HIIT]);
    const { result } = renderPlan();
    expect(result.current.plan).toEqual([ITEM_HIIT]);
  });

  test("parte vacío si lo guardado está dañado o no es una lista", () => {
    localStorage.setItem("plan-entrenamientos", "{no es json");
    expect(renderPlan().result.current.plan).toEqual([]);

    localStorage.setItem("plan-entrenamientos", JSON.stringify({ id: "1" }));
    expect(renderPlan().result.current.plan).toEqual([]);
  });

  test("usePlan falla si se usa fuera de PlanProvider", () => {
    const consola = jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => usePlan())).toThrow("usePlan debe usarse dentro de PlanProvider");
    consola.mockRestore();
  });
});
