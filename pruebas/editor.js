const RegistroClinico = require('../src/RegistroClinico');
const Editor = require('../src/Editor');

const registro = new RegistroClinico();
const editor = new Editor(registro);


const atencionA = { fecha: "02/02", motivo: "A - Vacunación",      veterinario: "Dra. Ríos", costo: 85000 };
const atencionB = { fecha: "15/03", motivo: "B - Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const atencionC = { fecha: "20/05", motivo: "C - Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

const formatearPila = (pila) =>
    pila.aArreglo().map((cmd) => `${cmd.tipo}(${cmd.atencion.motivo[0]})`);


function registrarPaso(numero, descripcion, historialEsperado){
    const historialActual = registro.obtenerHistorial("Lola")
        ? registro.obtenerHistorial("Lola").Arreglo().map((a) => a.motivo[0])
        : [];

    console.log(`\nPaso ${numero}: ${descripcion}`);
    console.log(` Historial Lola: [${historialActual.join(", ")}]`);
    console.log(` pilaDeshacer: [${formatearPila(editor.pilaDeshacer).join(" -> ")}] (tope a la derecha)`);
    console.log(` pilaRehacer: [${formatearPila(editor.pilaRehacer).join(" -> ")}] (tope a la derecha)`);


    console.assert(
        JSON.stringify(historialActual) === JSON.stringify(historialEsperado),
        `Error en paso ${numero}: esperado [${historialEsperado}], obtenido [${historialActual}]`
    );

}


console.log("=== PRUEBA DE DESHACER / REHACER EN HISTORIAL CLÍNICO (LOLA) ===");

// 1. Agregar A

editor.agregar("Lola", atencionA);
registrarPaso(1, "agregar A", ["A"]);

// 2. Agregar B

editor.agregar("Lola", atencionB);
registrarPaso(2, "agregar B", ["A", "B"]);

// 3. Eliminar A

editor.eliminar("Lola", (a) => a.motivo.startsWith("A"));
registrarPaso(3, "eliminar A", ["B"]);

// 4. Deshacer (revierte 'eliminar A' -> vuelve a agregar A)

editor.deshacer();
registrarPaso(4, "deshacer (revierte eliminar A)", ["B", "A"]);

// 5. Deshacer (revierte 'agregar B' -> elimina B)

editor.deshacer();
registrarPaso(5, "deshacer (revierte agregar B)", ["A"]);

// 6. Rehacer (vuelve a aplicar 'agregar B' -> agrega B)

editor.rehacer();
registrarPaso(6, "rehacer (reaplica agregar B)", ["A", "B"]);

// 7. Agregar C (acción nueva -> vacía pilaRehacer que aún tenía 'eliminar A')

editor.agregar("Lola", atencionC);
registrarPaso(7, "agregar C (vacía pilaRehacer)", ["A", "B", "C"]);

// 8. Rehacer (pilaRehacer está vacía -> no debe de hacer nada y devuelve null)

const resUltimoRehacer = editor.rehacer();

console.assert(resUltimoRehacer === null, "Error: el último rehacer debió devolver null");
registrarPaso(8, "rehacer (pila vacía -> no hace nada)", ["A", "B", "C"]);




