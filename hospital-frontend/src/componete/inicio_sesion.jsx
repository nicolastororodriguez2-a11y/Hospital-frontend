import { useState } from "react";

function Login() {

    const [usuario, setUsuario] = useState("");
    const [contrasena, setContrasena] = useState("");

    const iniciarSesion = (e) => {
        e.preventDefault();

        console.log("Usuario:", usuario);
        console.log("Contraseña:", contrasena);
    };

    return (
        <>
            <div>
                <h1>HospitalSys</h1>
                <h2>Inicio de sesión</h2>

                <form onSubmit={iniciarSesion}>

                    <label htmlFor="usuario">Usuario</label>
                    <input type="text" id="usuario" value={usuario}
                        onChange={(e) => setUsuario(e.target.value)}
                    />

                    <label htmlFor="contrasena">Contraseña</label>
                    <input type="password" id="contrasena" value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                    />

                    <button type="submit">Ingresar</button>

                </form>
            </div>
        </>
    );
}

export default Login;