import { createContext, useContext, useEffect, useState } from "react";

const CLAVE = "plan-entrenamientos";
const PlanContext = createContext(null);

// Lee el plan guardado en el navegador; si no existe o está dañado, parte vacío.
function leerPlan() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

// Guarda los entrenamientos que el usuario registra en su plan y si ya los completó.
export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(leerPlan);

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(plan));
  }, [plan]);

  const estaEnPlan = (id) => plan.some((item) => item.id === id);
  const agregar = (entrenamiento) =>
    setPlan((actual) => (actual.some((item) => item.id === entrenamiento.id) ? actual : [...actual, { ...entrenamiento, completado: false }]));
  const quitar = (id) => setPlan((actual) => actual.filter((item) => item.id !== id));
  const alternarCompletado = (id) =>
    setPlan((actual) => actual.map((item) => (item.id === id ? { ...item, completado: !item.completado } : item)));

  return <PlanContext.Provider value={{ plan, estaEnPlan, agregar, quitar, alternarCompletado }}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const contexto = useContext(PlanContext);
  if (!contexto) throw new Error("usePlan debe usarse dentro de PlanProvider");
  return contexto;
}
