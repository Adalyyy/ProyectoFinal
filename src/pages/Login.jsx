import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import Contexto from "../context/Contexto";
import { useContext } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import '../assets/css/login.css';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { login } = useContext(Contexto);
    const navegacion = useNavigate();

    const validacion = {
        usuario: {
            required: "El campo usuario es necesario"
        },
        password: {
            required: "El campo contraseña es necesario"
        }
    };

    const API = import.meta.env.VITE_API_URL;
    const onSubmit = (data) => {
    fetch(`${API}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            email: data.usuario,
            password: data.password
        })
    })
    .then(respuesta => respuesta.json().then(datos => ({
        status: respuesta.status,
        datos
    })))
    .then(respuestaJson => {

        if (respuestaJson.status === 200) {

            login(respuestaJson.datos);

            Swal.fire({
                icon: "success",
                title: "Acceso correcto",
                text: "Estás siendo redirigido..."
            });

            navegacion("/", { replace: true });

        } else {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: respuestaJson.datos.mensaje || "Credenciales incorrectas"
            });

        }

        })
        .catch(error => {
            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error de conexión",
                text: "No fue posible conectar con el servidor."
            });
        });
    };



    return (
        <div className="login-fondo">
            <div className="container">
                <form className="row justify-content-center" onSubmit={handleSubmit(onSubmit)}>
                    <div className="col-11 col-sm-8 col-md-6 col-lg-5 login-ventana p-4 p-md-5">
                        
                        <div className="d-flex gap-2 mb-3">
                            <span className="punto rojo"></span>
                            <span className="punto amarillo"></span>
                            <span className="punto verde"></span>
                        </div>

                        <h1 className="login-titulo text-center mb-2">Iniciar Sesión</h1>
                        <p className="login-subtitulo text-center mb-4">Ingresa tus credenciales para continuar</p>

                        <div className="mb-3">
                            <label htmlFor="usuario" className="login-label">Usuario</label>
                            <input id="usuario" type="email" className="form-control login-input" placeholder="test@test.com" {...register("usuario", validacion.usuario)}/>
                            {errors.usuario && (<p className="login-error">{errors.usuario.message}</p>)}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="login-label">Contraseña</label>
                            <input id="password" type="password" className="form-control login-input" placeholder="*****" {...register("password", validacion.password)}/>
                            {errors.password && (<p className="login-error">{errors.password.message}</p>)}
                        </div>

                        <div className="d-grid gap-2 mt-4">
                            <button type="submit" className="btn-login-primario"> Iniciar Sesión</button>
                            <NavLink to="/registro" className="btn-login-secundario text-center"> Registrarse </NavLink>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;