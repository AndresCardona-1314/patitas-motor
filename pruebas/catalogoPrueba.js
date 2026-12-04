const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require('../src/dominio/catalogo');

console.log("\n=== 1. CATÁLOGO ORIGINAL ===");
listarCatalogo(catalogo);

const totalOriginal = contarServicios(catalogo);
const profOriginal = profundidad(catalogo);

console.log(`\nTotal de servicios (original): ${totalOriginal}`);
console.log(`Profundidad del catálogo (original): ${profOriginal} niveles`);

console.assert(totalOriginal === 9, `Error: se esperaba 9 servicios, se obtuvieron ${totalOriginal} `);
console.assert(profOriginal === 3, `Error: Se esperaba 3 niveles, se obtuvieron ${profOriginal}`);


// Al agregar subcategoria "oftamología" dentro de especializada

console.log("\n=== 2. AGREGANDO 'Oftalmología' DENTRO DE 'Especializada' ===");

const consultas = catalogo.subcategorias.find((c) => c.nombre === "Consultas");
const especializada = consultas.subcategorias.find((c) => c.nombre === "Especializada");

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [
        {nombre: "Examen ocular completo", precio: 95000}
    ],
    subcategorias: []
});


listarCatalogo(catalogo);

const totalNuevo = contarServicios(catalogo);
const profNueva = profundidad(catalogo);

console.log(`\nTotal de servicios (actualizado): ${totalNuevo}`);
console.log(`Profundidad del catálogo (actualizada): ${profNueva} niveles`);


console.assert(totalNuevo === 10, `Error: se esperaban 10 servicios, se obtuvieron ${totalNuevo}`);
console.assert(profNueva === 4, `Error: se esperaba 4 niveles, se obtuvieron ${profNueva}`);



console.log("\n=== 3. PRUEBAS DE CONSULTA Y PAQUETES EN EL ÁRBOL ===");

const servNivel1 = buscarServicio(catalogo, "Rabia");
const servProfundo = buscarServicio(catalogo, "Gata");
const servInexistente = buscarServicio(catalogo, "Rayos X");

console.log(`Buscar 'Rabia' (nivel superficial):`, servNivel1);
console.log(`Buscar 'Gata' (nivel profundo):`, servProfundo);
console.log(`Buscar 'Rayos X' (inexistente):`, servInexistente);

console.assert(servNivel1?.precio === 45000, "Error buscando servicio nivel 1");
console.assert(servProfundo?.precio === 28000, "Error buscando servicio profundo");
console.assert(servInexistente === null, "Error: debería devolver null al buscar servicio inexistente");


// Prueba de ruta de servicio
const ruta1 = rutaDeServicio(catalogo, "Rabia");
const rutaProfunda = rutaDeServicio(catalogo, "Gata");
const rutaInexistente = rutaDeServicio(catalogo, "Rayos X");

console.log(`\nRuta de 'Rabia':`, ruta1);
console.log(`Ruta de 'Gata':`, rutaProfunda);
console.log(`Ruta de 'Rayos X' (inexistente):`, rutaInexistente);

console.assert(JSON.stringify(ruta1) === JSON.stringify(["Patitas", "Vacunas", "Rabia"]), "Error en ruta nivel 1");
console.assert(JSON.stringify(rutaProfunda) === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"]), "Error en ruta profunda");
console.assert(rutaInexistente === null, "Error: debería devolver null al buscar ruta inexistente");


// Prueba de precio de paquete
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const paqueteCirugias = precioPaquete(cirugias);
console.log(`\nPrecio total de paquete 'Cirugías' (10% dcto): $${paqueteCirugias.toLocaleString("es-CO")}`);
console.assert(paqueteCirugias === 702000, `Error en precioPaquete Cirugías: esperado 702000, obtenido ${paqueteCirugias}`);

// Prueba de servicios en rango
const enRango = serviciosEnRango(catalogo, 80000, 150000);

console.log(`\nServicios entre $80.000 y $150.000:`);
console.table(enRango);