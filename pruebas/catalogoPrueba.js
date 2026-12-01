const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad
} = require('../src/catalogo');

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



