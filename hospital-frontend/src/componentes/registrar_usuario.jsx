
import { useState } from "react";
import { Link } from "react-router-dom";

function RegistrarUsuario() {

    const [usuario, setUsuario] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [rol, setRol] = useState("");

    const registrar = (e) => {
        e.preventDefault();

        console.log("Usuario:", usuario);
        console.log("Contraseña:", contrasena);
        console.log("Rol:", rol);
    };

    return (
        <div className="contenedor">
            <h1 className="titulo">HospitalSys</h1>
            <h2 className="subtitulo">Registrar usuario</h2>

            <form onSubmit={registrar} className="formulrio">

                <label>Usuario</label>
                <input
                    className="login"
                    type="text"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    required
                />

                <label>Contraseña</label>
                <input
                    className="login"
                    type="password"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                    required
                />

                <label>Rol</label>
                <select
                    className="login"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                    required
                >
                    <option value="">Seleccione un rol</option>
                    <option value="ADMINISTRADOR">Administrador</option>
                    <option value="MEDICO">Médico</option>
                    <option value="AUXILIAR">Auxiliar</option>
                    <option value="SECRETARIA">Secretaria</option>
                </select>

                <button className="boton" type="submit">
                    Registrar
                </button>

                <Link to="/" className="enlace">
                    Volver al inicio de sesión
                </Link>

            </form>
        </div>
    );
}

export default RegistrarUsuario;
