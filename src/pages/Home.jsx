import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <h1>Registra y sigue tus entrenamientos</h1>
      <p>Elige entre rutinas de cardio, fuerza, flexibilidad y HIIT, revisa cada ejercicio y arma tu plan.</p>
      <div className="acciones">
        <Link to="/entrenamientos" className="btn btn-claro">Ver entrenamientos</Link>
        <Link to="/mi-plan" className="btn btn-borde">Ir a mi plan</Link>
      </div>
    </section>
  );
}

export default Home;
