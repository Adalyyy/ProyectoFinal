import Contexto from "./Contexto";
import MiReducer from "./MiReducer";
import type from "./type";
import { useReducer } from "react";

const inicio = () => {
    const user = localStorage.getItem("usuario");

    return {
        logged: !!user,
        usuario: user ? JSON.parse(user) : null
    };
};

const Provider = ({ children }) => {

    const [logeado, dispatch] = useReducer(MiReducer, {}, inicio);

    const login = (sesion) => {
        const action = {
            type: type.login,
            payload: sesion
        };

        localStorage.setItem("usuario", JSON.stringify(sesion));
        dispatch(action);
    };

    const cerrarSesion = () => {
        const action = {
            type: type.logout,
            payload: null
        };

        localStorage.removeItem("usuario");
        dispatch(action);
    };

    return (
        <Contexto.Provider value={{ ...logeado, login, cerrarSesion }}>
            {children}
        </Contexto.Provider>
    );
};

export default Provider;