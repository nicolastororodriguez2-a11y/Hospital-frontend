
function Inicio() {
    return (
        <div className="inicio-container">

            <header className="inicio-header">
                <h1>HospitalSys</h1>
                <p>Sistema de Gestión Hospitalaria</p>
            </header>

            <aside className="menu-lateral">
                <h2>Menú principal</h2>

                <nav>
                    <a href="#">Inicio</a>
                    <a href="#">Usuarios</a>
                    <a href="#">Pacientes</a>
                    <a href="#">Médicos</a>
                    <a href="#">Citas</a>
                    <a href="#">Historias clínicas</a>
                    <a href="#">Inventario</a>
                    <a href="#">Reportes</a>
                </nav>
            </aside>

            <main className="inicio-contenido">
                <h2>Bienvenido a HospitalSys</h2>
                <p>Panel principal del sistema hospitalario.</p>
            </main>

        </div>
    );
}

export default Inicio;
