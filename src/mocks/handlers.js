import { delay, graphql, http, HttpResponse } from "msw";
import { entrenamientos } from "./data.js";

export const handlers = [
  // REST: listado de entrenamientos (título, duración, categoría y nivel).
  http.get("/api/entrenamientos", async () => {
    await delay(400);
    return HttpResponse.json(entrenamientos.map(({ ejercicios, descripcion, ...resumen }) => resumen));
  }),

  // GraphQL: detalle de un entrenamiento con sus ejercicios, repeticiones y calorías.
  graphql.query("DetalleEntrenamiento", async ({ variables }) => {
    await delay(600);
    const encontrado = entrenamientos.find((e) => e.id === variables.id);
    if (!encontrado) return HttpResponse.json({ errors: [{ message: "Entrenamiento no encontrado" }] });
    // Apollo Client necesita __typename para normalizar la caché.
    const entrenamiento = { __typename: "Entrenamiento", ...encontrado, ejercicios: encontrado.ejercicios.map((e) => ({ __typename: "Ejercicio", ...e })) };
    return HttpResponse.json({ data: { entrenamiento } });
  }),
];
