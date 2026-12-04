
function Reportes() {
    return (
        <div className="reportes-container">

            <header>
                <h1>Reportes</h1>
                <p>Información y estadísticas del hospital.</p>
            </header>

            <section className="reportes-opciones">
                <div className="reporte-card">
                    <h2>Pacientes</h2>
                    <p>Reporte de pacientes registrados.</p>
                    <button>Consultar</button>
                </div>

                <div className="reporte-card">
                    <h2>Citas médicas</h2>
                    <p>Reporte de citas programadas.</p>
                    <button>Consultar</button>
                </div>

                <div className="reporte-card">
                    <h2>Inventario</h2>
                    <p>Reporte de existencias.</p>
                    <button>Consultar</button>
                </div>
            </section>

        </div>
    );
}

export default Reportes;
