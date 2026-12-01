import { useContext } from "react";
import Contexto from "../context/Contexto";
import Swal from "sweetalert2";
import Transpilador from "../transpilador/Transpilador";
import '../assets/css/home.css';

const Home = () => {
    const { usuario, cerrarSesion } = useContext(Contexto);

    const logout = async () => {
        await Swal.fire({
            icon: "success",
            title: "Cerrando sesión",
            text: "Estás siendo redirigido"
        });
        cerrarSesion();
    };

    return (
        <div className="fondo min-vh-100 flex-column py-4">
            <div className="container mb-4">
                <div className="d-flex justify-content-between align-items-center text-white">
                    <div>
                        <h2 className="m-0">Bienvenido</h2>
                        <p className="subtitulo m-0">{usuario?.usuario?.name}</p>
                    </div>
                    <button onClick={logout} className="btn btn-outline-danger">Cerrar sesión</button>
                </div>
            </div>
            <Transpilador />
        </div>
    );
};
export default Home;