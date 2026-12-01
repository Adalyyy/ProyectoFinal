// Variables y propiedades de clase (public/private/protected opcionales)
const esVariable = (linea) =>/^(?:(public|private|protected)\s+)?\$[a-zA-Z_]\w*\s*(\.=|\+=|-=|\*=|\/=|=)\s*.+;$/.test(linea);

// Incrementos y decrementos
const esIncremento = (linea) => /^\$[a-zA-Z_]\w*\s*(\+\+|--);$/.test(linea);

// Impresiones
const esImpresion = (linea) => /^(echo|print)\s+.+;$/.test(linea);

// Constantes
const esConstante = (linea) =>/^define\s*\(\s*["'][a-zA-Z_]\w*["']\s*,\s*.+\);$/.test(linea) ||/^const\s+[a-zA-Z_]\w*\s*=\s*.+;$/.test(linea);

// Funciones y métodos
const esFuncion = (linea) =>/^(?:(public|private|protected)\s+)?function\s+[a-zA-Z_]\w*\s*\([^)]*\)\s*\{?$/.test(linea);

// Llamadas a funciones
const esLlamadaFuncion = (linea) => /^[a-zA-Z_]\w*\s*\([^)]*\);$/.test(linea);

// Retornos
const esRetorno = (linea) => /^return(?:\s+.+)?;?$/.test(linea);

// Clases
const esClase = (linea) => /^class\s+[a-zA-Z_]\w*\s*\{?$/.test(linea);

// Condicionales 
const esCondicional = (linea) =>/^(?:\}\s*)?(if|elseif|else\s+if)\s*\(.+\)\s*\{?$/.test(linea) || /^(?:\}\s*)?else\s*\{?$/.test(linea);

// Switch
const esSwitch = (linea) =>/^switch\s*\(.+\)\s*\{?$/.test(linea) ||/^case\s+.+:$/.test(linea) ||/^default\s*:$/.test(linea);

// Ciclos
const esFor = (linea) => /^for\s*\(.+;.+;.+\)\s*\{?$/.test(linea);
const esWhile = (linea) => /^while\s*\(.+\)\s*\{?$/.test(linea);

// Arreglos 
const esArreglo = (linea) =>
  /^\$[a-zA-Z_]\w*\s*=\s*(array\s*\(.*\)|\[.*\]);$/.test(linea) || 
  /^\$[a-zA-Z_]\w*\s*=\s*(array\s*\(|\[)$/.test(linea) ||         
  /^["']?[\w-]+["']?\s*=>\s*.+,?$/.test(linea) ||                  
  /^(\)|\]),?;?$/.test(linea) ||                                   
  /^\$[a-zA-Z_]\w*\[.+\]\s*=\s*.+;$/.test(linea);                 

// Objetos
const esObjeto = (linea) =>/^\$[a-zA-Z_]\w*\s*=\s*new\s+[a-zA-Z_]\w*\s*\(.*\);$/.test(linea) || /^\$[a-zA-Z_]\w*->[a-zA-Z_]\w*(\s*=\s*.+|\s*\(.*\));$/.test(linea);

// Control de errores 
const esControlError = (linea) => /^(?:\}\s*)?(try|catch|finally)\s*(\([^)]*\))?\s*\{?$/.test(linea);

// Otras instrucciones
const esInstruccion = (linea) => /^[{}]$/.test(linea) || /^break;$/.test(linea);

const verificarBalanceo = (codigo) => {
  const pila = [];
  const pares = { ")": "(", "}": "{", "]": "[" };
  const sinStrings = codigo.replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, "");

  for (const char of sinStrings) {
    if ("({[".includes(char)) {
      pila.push(char);
    } else if (")}]".includes(char)) {
      if (pila.length === 0 || pila.pop() !== pares[char]) {
        return {
          valido: false,
          mensaje: `Error de sintaxis: Símbolo '${char}' sin apertura correspondiente.`
        };
      }
    }
  }

  if (pila.length > 0) {
    return {
      valido: false,
      mensaje: `Error de sintaxis: Falta cerrar '${pila.pop()}'.`
    };
  }
  return { valido: true };
};

const limpiarLinea = (linea) => {
  return linea
    .replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\/\/.*|#.*)/g, (match, str) => str || "")
    .trim();
};

const validarEstructura = (linea) => {
  const reglas = [
    esVariable,
    esIncremento,
    esImpresion,
    esConstante,
    esFuncion,
    esLlamadaFuncion,
    esRetorno,
    esClase,
    esCondicional,
    esSwitch,
    esFor,
    esWhile,
    esArreglo,
    esObjeto,
    esControlError,
    esInstruccion
  ];
  return reglas.some((regla) => regla(linea));
};

// VALIDAR PHP
export const validarPHP = (codigo) => {
  const codigoLimpio = codigo.trim();

  if (!codigoLimpio.startsWith("<?php")) {
    return {
      valido: false,
      mensaje: "Falta la etiqueta de apertura <?php"
    };
  }

  const balance = verificarBalanceo(codigoLimpio);
  if (!balance.valido) {
    return balance;
  }

  const lineas = codigoLimpio.split("\n");

  for (let i = 0; i < lineas.length; i++) {
    const linea = limpiarLinea(lineas[i]);

    if (linea === "" || linea === "<?php" || linea === "?>") {
      continue;
    }

    if (!validarEstructura(linea)) {
      return {
        valido: false,
        mensaje: `Error de sintaxis o estructura no soportada en la línea ${i + 1}: "${linea}"`
      };
    }
  }

  return {
    valido: true,
    mensaje: "Sintaxis válida"
  };
};
