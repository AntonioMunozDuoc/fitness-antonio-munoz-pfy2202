// Pruebas del hook useFetch contra el REST mock (MSW): éxito, 404, error 500, falla de red y cancelación.
import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server.js";
import useFetch from "../hooks/useFetch.js";

describe("useFetch", () => {
  test("parte cargando y luego entrega los datos del REST mock", async () => {
    const { result } = renderHook(() => useFetch("/api/entrenamientos"));
    expect(result.current.loading).toBe(true);

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toHaveLength(8);
    expect(result.current.error).toBe("");
  });

  test("traduce un 404 a un mensaje para el usuario", async () => {
    server.use(http.get("/api/entrenamientos", () => HttpResponse.json({}, { status: 404 })));
    const { result } = renderHook(() => useFetch("/api/entrenamientos"));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe("No encontramos lo que buscas.");
    expect(result.current.data).toBeNull();
  });

  test("informa el código cuando el servidor falla", async () => {
    server.use(http.get("/api/entrenamientos", () => HttpResponse.json({}, { status: 500 })));
    const { result } = renderHook(() => useFetch("/api/entrenamientos"));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe("Error del servidor (500).");
  });

  test("informa un error cuando falla la red", async () => {
    server.use(http.get("/api/entrenamientos", () => HttpResponse.error()));
    const { result } = renderHook(() => useFetch("/api/entrenamientos"));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).not.toBe("");
  });

  test("cancela la petición al desmontar y no deja errores pendientes", async () => {
    const abortar = jest.spyOn(AbortController.prototype, "abort");
    const { unmount } = renderHook(() => useFetch("/api/entrenamientos"));
    unmount();

    expect(abortar).toHaveBeenCalled();
    await new Promise((resolver) => setTimeout(resolver, 50));
    abortar.mockRestore();
  });
});
