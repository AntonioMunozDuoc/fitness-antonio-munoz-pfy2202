import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch.js";
import Estado from "../components/Estado.jsx";
import EntrenamientoCard from "../components/EntrenamientoCard.jsx";
import { nombreCategoria } from "../utils.js";

function Entrenamientos() {
  // REST: listado de entrenamientos.
  const { data: entrenamientos, loading, error } = useFetch("/api/entrenamientos");
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");

  // Lista derivada: el arreglo original nunca se modifica.
  const filtrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return (entrenamientos ?? []).filter(
      (e) => (categoria === "todas" || e.categoria === categoria) && (termino === "" || e.titulo.toLowerCase().includes(termino))
    );
  }, [entrenamientos, busqueda, categoria]);

  const categorias = [...new Set((entrenamientos ?? []).map((e) => e.categoria))];

  return (
    <section>
      <h1>Entrenamientos</h1>
      <Estado loading={loading} error={error}>
        <div className="filtros">
          <label>
            Buscar
            <input type="search" placeholder="Nombre del entrenamiento" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
          </label>
          <label>
            Categoría
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="todas">Todas</option>
              {categorias.map((c) => (
                <option key={c} value={c}>{nombreCategoria(c)}</option>
              ))}
            </select>
          </label>
        </div>

        {filtrados.length === 0 ? (
          <p className="tarjeta">Ningún entrenamiento coincide con tu búsqueda. Prueba con otra palabra o cambia la categoría.</p>
        ) : (
          <div className="grilla">
            {filtrados.map((entrenamiento) => (
              <EntrenamientoCard key={entrenamiento.id} entrenamiento={entrenamiento} />
            ))}
          </div>
        )}
      </Estado>
    </section>
  );
}

export default Entrenamientos;
