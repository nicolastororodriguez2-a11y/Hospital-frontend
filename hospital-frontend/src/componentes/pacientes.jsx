
function Pacientes() {
    return (
        <div className="pacientes-container">

            <header>
                <h1>Gestión de pacientes</h1>
                <p>Administración de información de pacientes.</p>
            </header>

            <section className="pacientes-acciones">
                <button>Registrar paciente</button>
                <input type="text" placeholder="Buscar paciente..." />
            </section>

            <section className="pacientes-tabla">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Documento</th>
                            <th>Teléfono</th>
                            <th>EPS</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Aquí mostraremos los pacientes */}
                    </tbody>
                </table>
            </section>

        </div>
    );
}

export default Pacientes;
