import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Entrenamientos from "./pages/Entrenamientos.jsx";
import EntrenamientoDetalle from "./pages/EntrenamientoDetalle.jsx";
import MiPlan from "./pages/MiPlan.jsx";
import NotFound from "./pages/NotFound.jsx";

// Todas las rutas se declaran aquí; Layout aporta el menú y renderiza la página hija en <Outlet />.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/entrenamientos" element={<Entrenamientos />} />
        <Route path="/entrenamientos/:id" element={<EntrenamientoDetalle />} />
        <Route path="/mi-plan" element={<MiPlan />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
