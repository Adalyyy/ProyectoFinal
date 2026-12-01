import '../assets/css/login.css';
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Registro = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();
    const navegacion = useNavigate();

    const validacion = {
        nombre: {
            required: "El campo de nombre es necesario",
            pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                message: "El nombre debe contener solo letras"
            }
        },
        apellido: {
            required: "El apellido paterno es necesario",
            pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                message: "El apellido debe contener solo letras"
            }
        },
        apellidoM: {
            required: "El apellido materno es necesario",
            pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                message: "El apellido debe contener solo letras"
            }
        },
        correo: {
            required: "El campo de correo es necesario",
            pattern: {
                value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "El correo es inválido"
            }
        },
        password: {
            required: "El campo de contraseña es necesario",
            minLength: {
                value: 8,
                message: "La contraseña debe tener al menos 8 caracteres"
            },
            pattern: {
                value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/,
                message: "Debe contener mayúsculas, minúsculas y números"
            }
        },
        fecha: {
            required: "El campo de fecha es necesario"
        }
    };

    const API = import.meta.env.VITE_API_URL;

    const enviar = (datos) => {

        fetch(`${API}/registro`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: `${datos.nombre} ${datos.apellido} ${datos.apellidoM}`,
                email: datos.correo,
                password: datos.password
            })
        })
        .then(respuesta => respuesta.json().then(datos => ({
            status: respuesta.status,
            datos
        })))
        .then(respuestaJson => {

            if (respuestaJson.status === 201) {
                Swal.fire({
                    icon: "success",
                    title: "¡Registro exitoso!",
                    text: "Tu cuenta ha sido creada correctamente."
                });
                navegacion("/login", { replace: true });

            } else {

                const mensaje = respuestaJson.datos.errors
                    ? Object.values(respuestaJson.datos.errors).flat()[0]
                    : respuestaJson.datos.mensaje || "No fue posible completar el registro.";

                Swal.fire({
                    icon: "error",
                    title: "Error de registro",
                    text: mensaje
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
                <form className="row justify-content-center" onSubmit={handleSubmit(enviar)}>
                    <div className="col-11 col-sm-10 col-md-8 col-lg-6 login-ventana p-4 p-md-5">
                        <div className="d-flex gap-2 mb-3">
                            <span className="punto rojo"></span>
                            <span className="punto amarillo"></span>
                            <span className="punto verde"></span>
                        </div>

                        <h1 className="login-titulo text-center mb-2">Crear Cuenta</h1>
                        <p className="login-subtitulo text-center mb-4">Completa tus datos para registrarte</p>

                        <div className="mb-3">
                            <label htmlFor="nombre" className="login-label">Nombre</label>
                            <input type="text" id="nombre" className="form-control login-input" placeholder="Nombre" {...register("nombre", validacion.nombre)} />
                            {errors.nombre && (<p className="login-error">{errors.nombre.message}</p>)}
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="apellido" className="login-label"> Apellido Paterno</label>
                                <input type="text" id="apellido" className="form-control login-input" placeholder="Apellido paterno"{...register("apellido", validacion.apellido)} />
                                {errors.apellido && (<p className="login-error">{errors.apellido.message}</p>)}
                            </div>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="apellidoM" className="login-label"> Apellido Materno</label>
                                <input type="text" id="apellidoM" className="form-control login-input" placeholder="Apellido materno" {...register("apellidoM", validacion.apellidoM)}/>
                                {errors.apellidoM && ( <p className="login-error">{errors.apellidoM.message}</p> )}
                            </div>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="correo" className="login-label">Correo electrónico </label>
                            <input type="email" id="correo" className="form-control login-input" placeholder="ejemplo@gmail.com" {...register("correo", validacion.correo)}/>
                            {errors.correo && (<p className="login-error">{errors.correo.message}</p>)}
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="password" className="login-label"> Contraseña </label>
                                <input type="password" id="password" className="form-control login-input" placeholder="********" {...register("password", validacion.password)}/>
                                {errors.password && ( <p className="login-error">{errors.password.message}</p>)}
                            </div>

                            <div className="col-md-6 mb-3">
                                <label htmlFor="fecha" className="login-label"> Fecha de nacimiento</label>
                                <input type="date" id="fecha"  className="form-control login-input" {...register("fecha", validacion.fecha)}/>
                                {errors.fecha && (<p className="login-error">{errors.fecha.message}</p> )}
                            </div>
                        </div>

                        <div className="d-grid gap-2 mt-4">
                            <button type="submit" className="btn-login-primario"> Registrarse</button>
                            <NavLink to="/login" className="btn-login-secundario text-center"> Ya tengo cuenta (Iniciar Sesión)</NavLink>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Registro;