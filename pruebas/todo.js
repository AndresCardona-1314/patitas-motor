const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');

const {
    catalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require('../src/dominio/catalogo');

let totalPruebas = 0;
let totalFallidas = 0;

function probar(descripcion, condicion){
    totalPruebas++;
    if (condicion){
        console.log(`[OK] ${descripcion}`);
    }
    else{
        totalFallidas++;
        console.error(`[FALLA] ${descripcion}`);
    }
}


console.log("\n=== EJECUTANDO SUITE COMPLETA DE PRUEBAS — PATITAS MOTOR ===\n");


const n1 = new Nodo("A");
const n2 = new Nodo("B");
n1.siguiente = n2;
probar("Nodo (normal): almacena dato y enlaza referencia siguiente", n1.dato === "A" && n1.siguiente === n2);
probar("Nodo (Borde): siguiente inicia en null por defecto", n2.siguiente === null);

// 2. LISTA ENLAZADA
const lista = new ListaEnlazada();
probar("ListaEnlazada (Borde): eliminar en lista vacía devuelve null", lista.eliminar(() => true) === null);
lista.agregarAlFinal({ motivo: "Vacuna", costo: 50000 }).agregarAlInicio({ motivo: "Urgencia", costo: 90000 });
probar("ListaEnlazada (Normal): cabeza, cola y tamaño tras inserciones", lista.cabeza.dato.motivo === "Urgencia" && lista.cola.dato.motivo === "Vacuna" && lista.obtenerTamanio() === 2);
lista.eliminar((a) => a.motivo === "Vacuna");
probar("ListaEnlazada (Borde): eliminar cola actualiza puntero cola y siguiente a null", lista.cola.dato.motivo === "Urgencia" && lista.cola.siguiente === null);

// 3. COLA (FIFO)
const cola = new Cola();
probar("Cola (Borde): desencolar en cola vacía devuelve null", cola.desencolar() === null);
cola.encolar("Primero").encolar("Segundo");
const atendido = cola.desencolar();
probar("Cola (Normal): desencolar respeta orden FIFO", atendido === "Primero" && cola.verFrente() === "Segundo");
cola.desencolar();
probar("Cola (Borde): al vaciarse frente y final quedan en null", cola.frente === null && cola.final === null);

// 4. PILA (LIFO)
const pila = new Pila();
probar("Pila (Borde): desapilar y verTope en pila vacía devuelven null", pila.desapilar() === null && pila.verTope() === null);
pila.apilar("Paso 1").apilar("Paso 2");
probar("Pila (Normal): desapilar respeta orden LIFO", pila.desapilar() === "Paso 2" && pila.verTope() === "Paso 1");

// 5. REGISTRO CLÍNICO
const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { motivo: "Control", costo: 40000 });
registro.registrarAtencion("  lola ", { motivo: "Vacuna", costo: 80000 });
probar("RegistroClinico (Normal/Borde): normaliza nombres y acumula historial", registro.obtenerHistorial("Lola").obtenerTamanio() === 2);
probar("RegistroClinico (Borde): mascota inexistente devuelve null", registro.obtenerHistorial("Fantasma") === null);

// 6. RECEPCIÓN (Prioridad Urgencias > Generales)
const recepcion = new Recepcion();
probar("Recepción (Borde): llamarSiguiente con sala vacía devuelve null", recepcion.llamarSiguiente() === null);
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
probar("Recepción (Normal): atiende urgencia antes que general", recepcion.llamarSiguiente().mascota === "Luna" && recepcion.llamarSiguiente().mascota === "Toby");

// 7. EDITOR (Deshacer / Rehacer)
const regEditor = new RegistroClinico();
const editor = new Editor(regEditor);
const a1 = { motivo: "A", costo: 10000 };
const a2 = { motivo: "B", costo: 20000 };
editor.agregar("Max", a1);
editor.agregar("Max", a2);
editor.deshacer();
editor.agregar("Max", { motivo: "C", costo: 30000 });
probar("Editor (Normal): deshacer revierte última acción y agregar limpia rehacer", regEditor.obtenerHistorial("Max").obtenerTamanio() === 2 && editor.rehacer() === null);
while (editor.deshacer() !== null) {}
probar("Editor (Borde): deshacer extra sobre pila vacía devuelve null", editor.deshacer() === null);

// 8. CATÁLOGO (Árbol N-ario Recursivo)
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
probar("Catálogo (Normal): contarServicios, ruta y precioPaquete", contarServicios(catalogo) >= 9 && JSON.stringify(rutaDeServicio(catalogo, "Gata")) === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"]) && precioPaquete(cirugias) === 702000);
probar("Catálogo (Borde): buscar servicio inexistente y rango vacío", buscarServicio(catalogo, "Inexistente") === null && serviciosEnRango(catalogo, 900000, 1000000).length === 0 && profundidad(catalogo) >= 3);

console.log("\n----------------------------------------------------------");
console.log(`Resumen: ${totalPruebas - totalFallidas}/${totalPruebas} pruebas pasaron.`);
if (totalFallidas > 0) {
    process.exitCode = 1;
}





