import { useState, useEffect } from "react";
// Funciones del transpilador
import { validarPHP } from "./validacionPHP";
import { transpiladorPY } from "./transpiladorPYTHON";
import '../assets/css/home.css';
import {msjBienvenida, msjError, msjExito, msjVacio} from "./alertas";

const Transpilador = () => {

    useEffect(() => {msjBienvenida();},[]);
    const [codigoPHP, setCodigoPHP] = useState("");
    const [codigoPython, setCodigoPython] = useState("");
    
    // TRANSPILAR PHP A PYTHON
    const ejecutarTranspilador = () => {
        const codigo = codigoPHP.trim();

        if (codigo === "") {
            msjVacio();
            return;
        }

        // Validar sintaxis PHP
        const validacion = validarPHP(codigo);
        if (!validacion.valido) {
            msjError(validacion.mensaje);
            setCodigoPython("");
            return;
        }

        try {
            // Transpilar PHP a Python
            const resultado = transpiladorPY(codigo);
            setCodigoPython(resultado);
            msjExito();
        } catch (error) {
            msjError("Ocurrió un error al convertir el código PHP.");
        }
    };

    // BORRAR CONTENIDO
    const borrar = () => {
        setCodigoPHP("");
        setCodigoPython("");
    };

    return (
        <div className="container">
            <div className="ventana p-4">

                <div className="d-flex justify-content-between align-items-center mb-2">
                    <div className="d-flex gap-2">
                        <span className="punto rojo"></span>
                        <span className="punto amarillo"></span>
                        <span className="punto verde"></span>
                    </div>
                </div>

                <div className="row text-center">

                    <h1 className="titulo">
                        Transpilador PHP a Python
                    </h1>

                    <p className="subtitulo mb-4">
                        Convierte tu código PHP en Python de forma rápida y sencilla.
                    </p>

                    <div className="col-md-6 mb-3">
                        <div className="Terminal">
                            <div className="T-HEAD d-flex justify-content-between align-items-center">
                                <h2 className="T-Titulo m-0">
                                    Terminal PHP
                                </h2>
                            </div>

                            <div className="T-BODY">
                                <textarea id="terminalPHP" className="w-100 border-0" value={codigoPHP} onChange={(e) => setCodigoPHP(e.target.value)} placeholder="Escribe tu código PHP aquí..." spellCheck="false" />
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6 mb-3">
                        <div className="Terminal">
                            <div className="T-HEAD d-flex justify-content-between align-items-center">
                                <p className="T-Titulo m-0"> Terminal Python</p>
                            </div>

                            <div className="T-BODY">
                                <pre id="terminalPYTHON" className="w-100 border-0 m-0">{codigoPython }</pre>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 my-3 d-flex justify-content-center gap-3 flex-wrap">
                        <button onClick={ejecutarTranspilador} className="btn-transpilar" >Transpilar </button>
                        <button onClick={borrar} className="btn-transpilar">Borrar</button>
                    </div>

                </div>
            </div>
        </div>
    );
};
export default Transpilador;