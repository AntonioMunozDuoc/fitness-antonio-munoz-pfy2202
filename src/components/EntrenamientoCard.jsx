import { Link } from "react-router-dom";
import { formatoDuracion, nombreCategoria } from "../utils.js";

// Tarjeta de un entrenamiento del listado; lleva a la página de detalle.
function EntrenamientoCard({ entrenamiento }) {
  return (
    <article className={`tarjeta entrenamiento cat-${entrenamiento.categoria}`} data-testid="tarjeta-entrenamiento">
      <p className="categoria">{nombreCategoria(entrenamiento.categoria)}</p>
      <h2>{entrenamiento.titulo}</h2>
      <p className="meta">
        <span>{formatoDuracion(entrenamiento.duracion)}</span>
        <span>{entrenamiento.nivel}</span>
      </p>
      <Link to={`/entrenamientos/${entrenamiento.id}`} className="btn">Ver detalle</Link>
    </article>
  );
}

export default EntrenamientoCard;
