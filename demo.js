const Recepcion = require('./src/dominio/Recepcion');
const RegistroClinico = require('./src/dominio/RegistroClinico');
const Editor = require('./src/dominio/Editor');
const {agendaSabado} = require('./src/simulacion');



const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require('./src/dominio/catalogo');


const aMinutos = (horaStr) => {
    const [h, m] = horaStr.split(':').map(Number);
    return h * 60 + m;
};

const aHoraTexto = (min) => {
    const h = Math.floor(min / 60);
    const m = String(min % 60).padStart(2, '0');
    return `${h}:${m}`;
};

const formatearCOP = (valor) => `$${valor.toLocaleString("es-CO")}`;

console.log("==========================================================================");
console.log("        SISTEMA DE GESTIÓN CLÍNICA VETERINARIA — PATITAS MOTOR");
console.log("==========================================================================");

console.log("\n1. CATÁLOGO DE SERVICIOS Y JERARQUÍA");
console.log("--------------------------------------------------------------------------");
listarCatalogo(catalogo);
console.log(`\nResumen del catálogo: ${contarServicios(catalogo)} servicios en total, con una profundidad de ${profundidad(catalogo)} niveles.`);

console.log("\n2. SIMULACIÓN DE ATENCIÓN DE LA MAÑANA (POLÍTICA DE URGENCIAS)");
console.log("--------------------------------------------------------------------------");

const llegadas = agendaSabado.map((t) => ({...t, minutoLlegada: aMinutos(t.hora) }));
const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const duracionConsulta = 20;
let minutoActual = aMinutos("8:00");
let minutoConsultorioLibre = minutoActual;
let indiceLlegada = 0;
let mascotaEnConsulta = null;
const tablaTurnos = [];

while (indiceLlegada < llegadas.length || recepcion.hayPacientesEsperando() || mascotaEnConsulta !== null){
    
    if (mascotaEnConsulta !== null && minutoActual === minutoConsultorioLibre){
        editor.agregar(mascotaEnConsulta.mascota, {
            fecha: "Sábado",
            motivo: mascotaEnConsulta.motivo,
            veterinario: mascotaEnConsulta.veterinario,
            costo: mascotaEnConsulta.costo
        });
        mascotaEnConsulta = null;
    }

    while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].minutoLlegada === minutoActual){
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }

    if (mascotaEnConsulta === null && recepcion.hayPacientesEsperando()){
        const siguiente = recepcion.llamarSiguiente();
        mascotaEnConsulta = siguiente;
        tablaTurnos.push({
            Orden: tablaTurnos.length + 1,
            Mascota: siguiente.mascota,
            Tipo: siguiente.tipo,
            Llegada: siguiente.hora,
            Atención: aHoraTexto(minutoActual),
            "Espera (min)": minutoActual - siguiente.minutoLlegada
        });
        minutoConsultorioLibre = minutoActual + duracionConsulta;
    }
    
    minutoActual++;


}


console.table(tablaTurnos);


console.log("\n3. AUDITORÍA Y CORRECCIÓN EN HISTORIALES (DESHACER / REHACER)");
console.log("--------------------------------------------------------------------------");


const servicioExtra = {fecha: "Sábado", motivo: "Curación post-consulta", veterinario: "Dra. Ríos", costo: 45000};

editor.agregar("Toby", servicioExtra);
console.log(`- Registro erróneo en Toby -> Atenciones de Toby: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);

editor.deshacer();
console.log(`- Tras ejecutar deshacer() -> Atenciones de Toby: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);

editor.rehacer();
console.log(`- Tras ejecutar rehacer() -> Atenciones de Toby: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);
editor.deshacer();

editor.agregar("Kira", servicioExtra);
console.log(`- Registro corregido en Kira -> Atenciones de Kira: ${registro.obtenerHistorial("Kira").obtenerTamanio()}`);

console.log("\n4. HISTORIALES CLÍNICOS FINALES POR PACIENTE");
console.log("--------------------------------------------------------------------------");

for (const {nombre, historial} of registro.obtenerTodosLosPacientes()){
    console.log(`\nPaciente: ${nombre} (${historial.obtenerTamanio()} atenciones)`);
    historial.recorrer((atencion) => {
        console.log(` * [${atencion.fecha}] ${atencion.motivo} | Vet: ${atencion.veterinario} | ${formatearCOP(atencion.costo)}`);

    });
    console.log(` Total facturado: ${formatearCOP(historial.costoTotalRecursivo())}`);
}


console.log("\n5. CONSULTA DE SERVICIO, RUTA JERÁRQUICA Y COTIZACIÓN DE PAQUETE");
console.log("--------------------------------------------------------------------------");

const nombreBuscado = "Gata";
const servicioEncontrado = buscarServicio(catalogo, nombreBuscado);
const ruta = rutaDeServicio(catalogo, nombreBuscado);

console.log(`Búsqueda de servicio "${nombreBuscado}":`, servicioEncontrado ? `${servicioEncontrado.nombre} (${formatearCOP(servicioEncontrado.precio)})` : "No encontrado");
console.log(`Ruta en el árbol:`, ruta ? ruta.join(" -> ") : "Sin ruta");


const categoriaCirugias = catalogo.subcategorias.find((cat) => cat.nombre === "Cirugías");
const valorPaquete = precioPaquete(categoriaCirugias);
console.log(`Paquete completo "Cirugías" (10% descuento aplicado): ${formatearCOP(valorPaquete)}`);
console.log("\n==========================================================================");

