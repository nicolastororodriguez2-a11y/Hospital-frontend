
function Medicos() {
    return (
        <div className="medicos-container">

            <header>
                <h1>Gestión de médicos</h1>
                <p>Administración del personal médico.</p>
            </header>

            <section className="medicos-acciones">
                <button>Registrar médico</button>
                <input type="text" placeholder="Buscar médico..." />
            </section>

            <section className="medicos-tabla">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Especialidad</th>
                            <th>Teléfono</th>
                            <th>Correo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Aquí mostraremos los médicos */}
                    </tbody>
                </table>
            </section>

        </div>
    );
}

export default Medicos;
