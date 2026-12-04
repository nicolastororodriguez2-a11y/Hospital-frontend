import axios from "axios";
import { useEffect, useState } from "react";

function Usuarios() {

    const [usuarios, setUsuarios] = useState([]); //creamos una lista vacia

    useEffect(() => {

        axios.get("http://localhost:8080/api/usuarios/ver") //solicita info del backend
            .then((response) => { //ejecuta si recibe respuesta correcta
                setUsuarios(response.data); // set guarda los datods enviados y response.data contiene los datos enviados por spring boot
            })
            .catch((error) => { //captara errores
                console.error("Error al conectar:", error);
            });

    }, []); //hace que la consulta se ejecute al montar el componente

    return (
        <div>
            <h1>Lista de usuarios</h1>

            {usuarios.map((usu) => ( //el map recorre la lista
                <div key={usu.idUsuario}>
                    <p>Usuario: {usu.usuario}</p>
                    <p>Rol: {usu.rol}</p>
                </div>
            ))}

        </div>
    );
}

export default Usuarios;