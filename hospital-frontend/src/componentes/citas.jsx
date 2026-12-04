
function Citas() {
    return (
        <div className="citas-container">

            <header>
                <h1>Gestión de citas</h1>
                <p>Administración de citas médicas.</p>
            </header>

            <section className="citas-acciones">
                <button>Agendar cita</button>
                <input type="date" />
            </section>

            <section className="citas-tabla">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Paciente</th>
                            <th>Médico</th>
                            <th>Fecha</th>
                            <th>Hora</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Aquí mostraremos las citas */}
                    </tbody>
                </table>
            </section>

        </div>
    );
}

export default Citas;
