
function Inventario() {
    return (
        <div className="inventario-container">

            <header>
                <h1>Gestión de inventario</h1>
                <p>Control de insumos y materiales hospitalarios.</p>
            </header>

            <section className="inventario-acciones">
                <button>Registrar insumo</button>
                <input type="text" placeholder="Buscar insumo..." />
            </section>

            <section className="inventario-tabla">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Cantidad</th>
                            <th>Stock mínimo</th>
                            <th>Unidad</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Aquí mostraremos los insumos */}
                    </tbody>
                </table>
            </section>

        </div>
    );
}

export default Inventario;
