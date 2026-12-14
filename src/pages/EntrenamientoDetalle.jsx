import { Link, useParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { DETALLE_ENTRENAMIENTO } from "../graphql/queries.js";
import { usePlan } from "../context/PlanContext.jsx";
import Estado from "../components/Estado.jsx";
import { formatoCalorias, formatoDuracion, nombreCategoria, totalCalorias } from "../utils.js";

function EntrenamientoDetalle() {
  const { id } = useParams();
  // GraphQL: detalle del entrenamiento (ejercicios, repeticiones y calorías).
  const { data, loading, error } = useQuery(DETALLE_ENTRENAMIENTO, { variables: { id } });
  const { agregar, estaEnPlan } = usePlan();

  const entrenamiento = data?.entrenamiento;
  const calorias = entrenamiento ? totalCalorias(entrenamiento.ejercicios) : 0;
  const enPlan = entrenamiento ? estaEnPlan(entrenamiento.id) : false;

  const agregarAlPlan = () =>
    agregar({ id: entrenamiento.id, titulo: entrenamiento.titulo, categoria: entrenamiento.categoria, duracion: entrenamiento.duracion, calorias });

  return (
    <Estado loading={loading} error={error?.message}>
      {entrenamiento && (
        <section>
          <Link to="/entrenamientos" className="volver">← Volver a entrenamientos</Link>
          <h1>{entrenamiento.titulo}</h1>
          <ul className="chips">
            <li>{nombreCategoria(entrenamiento.categoria)}</li>
            <li>{formatoDuracion(entrenamiento.duracion)}</li>
            <li>{entrenamiento.nivel}</li>
          </ul>
          <p>{entrenamiento.descripcion}</p>

          <h2>Ejercicios</h2>
          <div className="tabla-scroll">
            <table>
              <thead>
                <tr><th>Ejercicio</th><th>Series</th><th>Repeticiones</th><th>Calorías</th></tr>
              </thead>
              <tbody>
                {entrenamiento.ejercicios.map((ejercicio) => (
                  <tr key={ejercicio.id}>
                    <td>{ejercicio.nombre}</td>
                    <td>{ejercicio.series}</td>
                    <td>{ejercicio.repeticiones}</td>
                    <td>{formatoCalorias(ejercicio.calorias)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="tarjeta resumen" aria-live="polite">
            <p className="total">Calorías estimadas: {formatoCalorias(calorias)}</p>
            <button type="button" className="btn" disabled={enPlan} onClick={agregarAlPlan}>
              {enPlan ? "En tu plan ✓" : "Agregar a mi plan"}
            </button>
            {enPlan && <Link to="/mi-plan" className="volver">Ver mi plan</Link>}
          </aside>
        </section>
      )}
    </Estado>
  );
}

export default EntrenamientoDetalle;
