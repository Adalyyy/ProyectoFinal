import Swal from "sweetalert2";
import imgBienvenida from "../assets/css/img/f1.png";

//Bienveida
const msjBienvenida=()=>{
    Swal.fire({
        imageUrl: imgBienvenida,
        background: "none",
        showConfirmButton: false,
        timer: 3000  
    });
}
export {msjBienvenida}

//Exito
const msjExito=()=>{
    Swal.fire({
    title: "Transpilacíon Exitosa",
    icon: "success",
    draggable: true
    });
}
export {msjExito}

//Error
const msjError=(mensaje = "Sintaxis inválida")=>{
    Swal.fire({
    icon: "error",
    title: "Error",
    text: mensaje
    });
}
export {msjError}

//Entrada vacia
const msjVacio=()=>{
    Swal.fire({
    title: "¿Se te olvido escribir?",
    text: "Ingresa tu código",
    icon: "question"
    });
}
export {msjVacio}
