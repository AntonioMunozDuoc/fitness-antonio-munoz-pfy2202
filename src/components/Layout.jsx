import { NavLink, Outlet } from "react-router-dom";
import { usePlan } from "../context/PlanContext.jsx";

// Plantilla común: menú superior (con el contador del plan) + contenido de la ruta (Outlet) + pie.
function Layout() {
  const { plan } = usePlan();

  return (
    <>
      <header className="navbar">
        <nav className="contenedor navbar-interno" aria-label="Menú principal">
          <NavLink to="/" className="logo">Fitness</NavLink>
          <div className="enlaces">
            <NavLink to="/" end>Inicio</NavLink>
            <NavLink to="/entrenamientos">Entrenamientos</NavLink>
            <NavLink to="/mi-plan">
              Mi plan
              {plan.length > 0 && <span className="contador" data-testid="contador-plan">{plan.length}</span>}
            </NavLink>
          </div>
        </nav>
      </header>
      <main className="contenedor">
        <Outlet />
      </main>
      <footer className="pie">Seguimiento de entrenamientos · Desarrollo Frontend II (PFY2202)</footer>
    </>
  );
}

export default Layout;
