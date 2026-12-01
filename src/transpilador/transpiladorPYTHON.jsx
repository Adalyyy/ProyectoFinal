// Concatenaciones y operadores
const convertirOperadores = (codigo) => {
    return codigo
        .replace(/!==/g, "!=")
        .replace(/===/g, "==")
        .replace(/&&/g, "and")
        .replace(/\|\|/g, "or")
        .replace(/\s+\.\s+/g, " + ");
};

const convertirVariables = (codigo) => {
    return codigo
        .replace(/\$([a-zA-Z_]\w*)/g, "$1")
        .replace(/->/g, ".");
};

const convertirFor = (codigo) => {
    const datos = codigo.match( /^for\s*\(\s*\$(\w+)\s*=\s*(\d+);\s*\$\1\s*<\s*(\d+);\s*\$\1\+\+\s*\)/);

    if (!datos) return "# For no compatible";
    return `for ${datos[1]} in range(${datos[2]}, ${datos[3]}):`;
};

const convertirArray = (linea) => {
    let anterior;
    do {
        anterior = linea;
        linea = linea.replace(/\barray\s*\(([^()]*)\)/g, "[$1]");
    } while (linea !== anterior);
    return linea;
};

const saltarString = (texto, i) => {
    const comilla = texto[i];
    let j = i + 1;
    while (j < texto.length && texto[j] !== comilla) {
        if (texto[j] === "\\") j++;
        j++;
    }
    return j + 1;
};

const convertirArreglos = (texto) => {
    const salida = texto.split("");  
    const pila = [];                 
    let i = 0;

    while (i < texto.length) {
        const c = texto[i];

        if (c === '"' || c === "'") {
            i = saltarString(texto, i);
            continue;
        }

        if (c === "[") {
            pila.push({ inicio: i, esDiccionario: false });
        }

        else if (c === "=" && texto[i + 1] === ">" && pila.length > 0) {
            pila[pila.length - 1].esDiccionario = true;
            for (let k = i - 1; salida[k] === " "; k--) salida[k] = "";
            salida[i] = ":";
            salida[i + 1] = "";
            i++;
        }

        else if (c === "]" && pila.length > 0) {
            const arreglo = pila.pop();
            if (arreglo.esDiccionario) {
                salida[arreglo.inicio] = "{";
                salida[i] = "}";
            }
        }
        i++;
    }
    return salida.join("");
};

// FUNCIÓN PRINCIPAL
export const transpiladorPY = (codigo) => {

    const lineas = codigo.split("\n");
    const resultado = [];
    let indentacion = 0;
    let profundidadArreglo = 0;

    for (let linea of lineas) {
        linea = linea.trim();

        if (
            !linea ||
            linea.startsWith("<?php") ||
            linea.startsWith("?>") ||
            linea.startsWith("//") ||
            linea.startsWith("#") ||
            linea.startsWith("/*") ||
            linea.startsWith("*")
        ) continue;

        if (linea === "}") {
            indentacion = Math.max(0, indentacion - 1);
            continue;
        }

        if (linea.startsWith("}")) {
            indentacion = Math.max(0, indentacion - 1);
            linea = linea.slice(1).trim();
        }

        linea = linea.replace(/^else\s+if\b/, "elseif");

        linea = linea.replace(/;$/, "");

        if (/^(echo|print)\b/.test(linea)) {
            linea = linea.replace(/^(echo|print)\s+/, "");
            linea = `print(${linea})`;
        }

        else if (/^const\s+/.test(linea)) {
            linea = linea.replace(/^const\s+/, "");
        }

        else if (/^define\s*\(/.test(linea)) {
            linea = linea.replace(/^define\s*\(\s*["'](\w+)["']\s*,\s*(.*)\)$/, "$1 = $2");
        }

        else if (/^(public\s+|private\s+|protected\s+)?function\s+/.test(linea)) {
            linea = linea.replace(/^(public\s+|private\s+|protected\s+)?function\s+/, "def ");
            linea = linea.replace(/\)\s*\{$/, "):");
        }

        else if (/^class\s+/.test(linea)) {
            linea = linea.replace(/\s*\{$/, ":");
        }

        else if (/^(if|elseif|while)\s*\(/.test(linea)) {
            linea = linea.replace(/^elseif/, "elif");
            linea = linea.replace(/^if\s*\((.*)\)\s*\{?$/, "if $1:");
            linea = linea.replace(/^elif\s*\((.*)\)\s*\{?$/, "elif $1:");
            linea = linea.replace(/^while\s*\((.*)\)\s*\{?$/, "while $1:");
        }

        else if (/^else\s*\{?$/.test(linea)) {
            linea = "else:";
        }

        else if (/^for\s*\(/.test(linea)) {
            linea = convertirFor(linea);
        }

        else if (/^switch\s*\(/.test(linea)) {
            linea = linea.replace(/^switch\s*\((.*)\)\s*\{?$/, "match $1:");
        }

        else if (/^default\s*:/.test(linea)) {
            linea = "case _:";
        }

        else if (/^break$/.test(linea)) {
            continue;
        }

        linea = convertirArray(linea);
        linea = linea.replace(/\bnew\s+/g, "");

        linea = convertirVariables(linea);
        linea = convertirOperadores(linea);

        const sinTextos = linea.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, "");
        const abre = (sinTextos.match(/\[/g) || []).length;
        const cierra = (sinTextos.match(/\]/g) || []).length;
        const extra = Math.max(0, profundidadArreglo - (linea.startsWith("]") ? 1 : 0));
        profundidadArreglo = Math.max(0, profundidadArreglo + abre - cierra);

        resultado.push("    ".repeat(indentacion + extra) + linea);

        // Aumentar indentación
        if (linea.endsWith(":")) {
            indentacion++;
        }
    }
    return convertirArreglos(resultado.join("\n"));
};