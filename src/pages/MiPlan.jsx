import { Link } from "react-router-dom";
import { usePlan } from "../context/PlanContext.jsx";
import { formatoCalorias, formatoDuracion, nombreCategoria } from "../utils.js";

function MiPlan() {
  const { plan, quitar, alternarCompletado } = usePlan();

  // Resumen: solo cuentan los entrenamientos marcados como completados.
  const completados = plan.filter((item) => item.completado);
  const minutos = completados.reduce((suma, item) => suma + item.duracion, 0);
  const calorias = completados.reduce((suma, item) => suma + item.calorias, 0);

  return (
    <section>
      <h1>Mi plan</h1>
      {plan.length === 0 ? (
        <div className="tarjeta">
          <p>Tu plan está vacío. Elige un entrenamiento y agrégalo desde su detalle.</p>
          <Link to="/entrenamientos" className="btn">Ver entrenamientos</Link>
        </div>
      ) : (
        <>
          <aside className="tarjeta resumen" aria-live="polite">
            <p className="total">Completados: {completados.length} de {plan.length}</p>
            <p>Minutos entrenados: {formatoDuracion(minutos)}</p>
            <p>Calorías quemadas: {formatoCalorias(calorias)}</p>
          </aside>
          <ul className="lista">
            {plan.map((item) => (
              <li key={item.id} className={`tarjeta opcion cat-${item.categoria} ${item.completado ? "completado" : ""}`} data-testid="item-plan">
                <div>
                  <p className="categoria">{nombreCategoria(item.categoria)}</p>
                  <h2>{item.titulo}</h2>
                  <p className="meta">
                    <span>{formatoDuracion(item.duracion)}</span>
                    <span>{formatoCalorias(item.calorias)}</span>
                  </p>
                </div>
                <div className="opcion-accion">
                  <button type="button" className="btn" aria-pressed={item.completado} onClick={() => alternarCompletado(item.id)}>
                    {item.completado ? "Completado ✓" : "Marcar completado"}
                  </button>
                  <button type="button" className="btn btn-borde-oscuro" onClick={() => quitar(item.id)}>Quitar</button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default MiPlan;
