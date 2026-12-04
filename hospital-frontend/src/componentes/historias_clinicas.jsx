
function HistoriasClinicas() {
    return (
        <div className="historias-container">

            <header>
                <h1>Historias clínicas</h1>
                <p>Consulta de información clínica de pacientes.</p>
            </header>

            <section className="historias-busqueda">
                <input type="text" placeholder="Buscar por documento..." />
                <button>Buscar</button>
            </section>

            <section className="historias-contenido">
                <h2>Información del paciente</h2>

                <div className="historia-datos">
                    <p>Nombre del paciente:</p>
                    <p>Documento:</p>
                    <p>Fecha de nacimiento:</p>
                </div>

                <h2>Historial médico</h2>
                <div className="historia-registros">
                    {/* Aquí mostraremos los registros clínicos */}
                </div>
            </section>

        </div>
    );
}

export default HistoriasClinicas;
