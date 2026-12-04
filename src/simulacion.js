const Recepcion = require('./dominio/Recepcion');
const RegistroClinico = require('./dominio/RegistroClinico');
const Editor = require('./dominio/Editor');

function aMinutos(horaStr){
    const [horas, minutos] = horaStr.split(':').map(Number);
    return horas * 60 + minutos;
}

function aHoraTexto(totalMinutos){
    const horas = Math.floor(totalMinutos/60);
    const minutos = String(totalMinutos % 60).padStart(2, '0');
    return `${horas}:${minutos}`;
}

function llamarSiguienteSeguro(recepcion, horaTexto){
    const siguiente = recepcion.llamarSiguiente();
    if (siguiente === null){
        console.log(`[${horaTexto}] Aviso de recepción: No hay mascotas esperando en sala.`);
        return null;
    }
    return siguiente;
}





const agendaSabado = [
    { hora: "8:00", mascota: "Toby",  tipo: "General",  motivo: "Control de vacunas",       veterinario: "Dra. Ríos", costo: 85000 },
    { hora: "8:05", mascota: "Max",   tipo: "General",  motivo: "Revisión de piel",         veterinario: "Dr. Gómez", costo: 50000 },
    { hora: "8:10", mascota: "Luna",  tipo: "Urgencia", motivo: "Intoxicación",             veterinario: "Dra. Ríos", costo: 140000 },
    { hora: "8:20", mascota: "Simón", tipo: "General",  motivo: "Corte de uñas",            veterinario: "Dr. Gómez", costo: 25000 },
    { hora: "8:25", mascota: "Kira",  tipo: "Urgencia", motivo: "Herida en pata",           veterinario: "Dra. Ríos", costo: 110000 },
    { hora: "8:40", mascota: "Nala",  tipo: "General",  motivo: "Desparasitación",          veterinario: "Dr. Gómez", costo: 35000 },
    { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", veterinario: "Dra. Ríos", costo: 160000 }
];


const llegadas = agendaSabado.map((t) => ({
    ...t,
    minutoLlegada: aMinutos(t.hora)
}));

const recepcion = new Recepcion();
const registroClinico = new RegistroClinico();
const editor = new Editor(registroClinico);

const duracionConsulta = 20;

let minutoActual = aMinutos("8:00");
let minutoConsultorioLibre = minutoActual;
let indiceLlegada = 0;
let mascotaEnConsulta = null;

const reporteAtenciones = [];
console.log("\n=== INICIO DE JORNADA — CLÍNICA VETERINARIA PATITAS ===");

llamarSiguienteSeguro(recepcion, "7:55");

while (indiceLlegada < llegadas.length || recepcion.hayPacientesEsperando() || mascotaEnConsulta !== null){
    
    if (mascotaEnConsulta !== null && minutoActual === minutoConsultorioLibre){
        const atencionFinalizada = {
            fecha: "Sábado",
            motivo: mascotaEnConsulta.motivo,
            veterinario: mascotaEnConsulta.veterinario,
            costo: mascotaEnConsulta.costo
        };

        editor.agregar(mascotaEnConsulta.mascota, atencionFinalizada);
        mascotaEnConsulta = null;
    }
    
    
    while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].minutoLlegada === minutoActual){
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }

    if (mascotaEnConsulta === null && recepcion.hayPacientesEsperando()){
        const siguiente = llamarSiguienteSeguro(recepcion, aHoraTexto(minutoActual));

        if(siguiente !== null){
            mascotaEnConsulta = siguiente;
            const espera = minutoActual - siguiente.minutoLlegada;

            reporteAtenciones.push({
                Orden: reporteAtenciones.length + 1,
                Mascota: siguiente.mascota,
                Tipo: siguiente.tipo,
                Motivo: siguiente.motivo,
                Llegada: siguiente.hora,
                Atención: aHoraTexto(minutoActual),
                Salida: aHoraTexto(minutoActual + duracionConsulta),
                "Espera (min)": espera
            });
            minutoConsultorioLibre = minutoActual + duracionConsulta;
        }

    }
    
    

    minutoActual++;
}


llamarSiguienteSeguro(recepcion, aHoraTexto(minutoActual));

// ============================================================================
// Simular error de la recepcionista y corregirlo con deshacer()
// ============================================================================
console.log("\n=== SIMULACIÓN DE ERROR DE RECEPCIÓN Y CORRECCIÓN CON DESHACER ===");
const atencionExtra = {
    fecha: "Sábado",
    motivo: "Curación post-consulta",
    veterinario: "Dra. Ríos",
    costo: 45000
};


// Error: la recepcionista registra la curación en "Toby" en lugar de "Kira"
console.log("Error: Registrando 'Curación post-consulta' en el historial de Toby...");
editor.agregar("Toby", atencionExtra);
console.log("   Atenciones actuales de Toby:", registroClinico.obtenerHistorial("Toby").obtenerTamanio());


// Detección y corrección mediante deshacer()
console.log("Corrección: Ejecutando editor.deshacer()...");
editor.deshacer();
console.log("   Atenciones de Toby tras deshacer:", registroClinico.obtenerHistorial("Toby").obtenerTamanio());

// Registro correcto en "Kira"
console.log("Registro correcto: Agregando 'Curación post-consulta' a Kira...");
editor.agregar("Kira", atencionExtra);

// ============================================================================
// Reporte final de atención y historiales clínicos actualizados
// ============================================================================
console.log("\n==========================================================================");
console.log("    REPORTE DE ATENCIÓN DE LA MAÑANA (ORDEN, HORAS Y ESPERAS)");
console.log("==========================================================================");
console.table(reporteAtenciones);

const urgencias = reporteAtenciones.filter((a) => a.Tipo === "Urgencia");
const generales = reporteAtenciones.filter((a) => a.Tipo === "General");
const promUrg = urgencias.reduce((acc, a) => acc + a["Espera (min)"], 0) / urgencias.length;
const promGen = generales.reduce((acc, a) => acc + a["Espera (min)"], 0) / generales.length;
console.log(`Espera promedio Urgencias: ${promUrg.toFixed(2)} min | Generales: ${promGen.toFixed(2)} min`);

console.log("\n==========================================================================");
console.log("    HISTORIALES CLÍNICOS ACTUALIZADOS DE LAS MASCOTAS ATENDIDAS");
console.log("==========================================================================");
for (const { nombre, historial } of registroClinico.obtenerTodosLosPacientes()) {
    let totalPaciente = 0;
    console.log(`\nPaciente: ${nombre} (${historial.obtenerTamanio()} atenciones)`);

    historial.recorrer((atencion) => {
        totalPaciente += atencion.costo;
        console.log(`  - [${atencion.fecha}] ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`);
    });

    console.log(`  Costo total acumulado: $${totalPaciente.toLocaleString("es-CO")}`);
}

module.exports = {agendaSabado};