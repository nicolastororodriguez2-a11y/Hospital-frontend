
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../estilos.css/login.css"

function Login() {

    const [usuario, setUsuario] = useState("");
    const [contrasena, setContrasena] = useState("");

    const navegar = useNavigate();

    const iniciarSesion = (e) => {
        e.preventDefault();

        if (usuario === "" || contrasena === "") {
            alert("Por favor, complete todos los campos");
            return;
        }

        console.log("Usuario:", usuario);
        console.log("Contraseña:", contrasena);

        navegar("/inicio");
    };

    return (
        <div className="contenedor">

            <h1 className="titulo">HospitalSys</h1>
            <h2 className="subtitulo">Inicio de sesión</h2>

            <form onSubmit={iniciarSesion} className="formulrio">

                <label htmlFor="usuario">Usuario</label>
                <input
                    className="login"
                    type="text"
                    id="usuario"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                />

                <label htmlFor="contrasena">Contraseña</label>
                <input
                    className="login"
                    type="password"
                    id="contrasena"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                />

                <button className="boton" type="submit">
                    Ingresar
                </button>

                <Link to="/registrar" className="enlace">
                    ¿No tienes cuenta? Regístrate aquí
                </Link>

            </form>
        </div>
    );
}

export default Login;
