import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./componentes/login";
import RegistrarUsuario from "./componentes/registrar_usuario";
import Inicio from "./componentes/inicio";
import Usuarios from "./componentes/usuarios";
import Pacientes from "./componentes/pacientes";
import Medicos from "./componentes/medicos";
import Citas from "./componentes/citas";
import HistoriasClinicas from "./componentes/historias_clinicas";
import Inventario from "./componentes/inventario";
import Reportes from "./componentes/reportes";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/registrar" element={<RegistrarUsuario />} />

                <Route path="/inicio" element={<Inicio />} />

                <Route path="/usuarios" element={<Usuarios />} />

                <Route path="/pacientes" element={<Pacientes />} />

                <Route path="/medicos" element={<Medicos />} />

                <Route path="/citas" element={<Citas />} />

                <Route path="/historias" element={<HistoriasClinicas />} />

                <Route path="/inventario" element={<Inventario />} />

                <Route path="/reportes" element={<Reportes />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
