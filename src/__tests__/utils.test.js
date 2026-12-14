// Pruebas unitarias de las funciones de formato y cálculo de utils.js.
import { formatoCalorias, formatoDuracion, nombreCategoria, totalCalorias } from "../utils.js";

describe("utils", () => {
  test("nombreCategoria entrega el nombre legible y, si no la conoce, la devuelve igual", () => {
    expect(nombreCategoria("hiit")).toBe("HIIT");
    expect(nombreCategoria("fuerza")).toBe("Fuerza");
    expect(nombreCategoria("pilates")).toBe("pilates");
  });

  test("formatoDuracion muestra minutos y horas", () => {
    expect(formatoDuracion(45)).toBe("45 min");
    expect(formatoDuracion(120)).toBe("2 h");
    expect(formatoDuracion(75)).toBe("1 h 15 min");
  });

  test("formatoCalorias agrega la unidad", () => {
    expect(formatoCalorias(255)).toBe("255 kcal");
  });

  test("totalCalorias suma las calorías de los ejercicios", () => {
    expect(totalCalorias([{ calorias: 100 }, { calorias: 55 }])).toBe(155);
    expect(totalCalorias([])).toBe(0);
  });
});
