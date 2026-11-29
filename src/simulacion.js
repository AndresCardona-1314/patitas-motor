const Recepcion = require('./Recepcion');

function aMinutos(horaStr){
    const [horas, minutos] = horaStr.split(':').map(Number);
    return horas * 60 + minutos;
}

function aHoraTexto(totalMinutos){
    const horas = Math.floor(totalMinutos/60);
    const minutos = String(totalMinutos % 60).padStart(2, '0');
    return `${horas}:${minutos}`;
}

const agendaSabado = [
    { hora: "8:00", mascota: "Toby",  tipo: "General",  motivo: "Control de vacunas" },
    { hora: "8:05", mascota: "Max",   tipo: "General",  motivo: "Revisión de piel" },
    { hora: "8:10", mascota: "Luna",  tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "8:20", mascota: "Simón", tipo: "General",  motivo: "Corte de uñas" },
    { hora: "8:25", mascota: "Kira",  tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: "8:40", mascota: "Nala",  tipo: "General",  motivo: "Desparasitación" },
    { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];


const llegadas = agendaSabado.map((t) => ({
    ...t,
    minutoLlegada: aMinutos(t.hora)
}));

const recepcion = new Recepcion();
const duracionConsulta = 20;

let minutoActual = aMinutos("8:00");
let minutoConsultorioLibre = minutoActual;
let indiceLlegada = 0;

const historialAtenciones = [];

while (indiceLlegada < llegadas.length || recepcion.hayPacientesEsperando()){
    
    while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].minutoLlegada === minutoActual){
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }

    if (minutoActual >= minutoConsultorioLibre && recepcion.hayPacientesEsperando()){
        const paciente = recepcion.llamarSiguiente();
        const espera = minutoActual - paciente.minutoLlegada;

        historialAtenciones.push({
            Orden: historialAtenciones.length + 1,
            Mascota: paciente.mascota,
            Tipo: paciente.tipo,
            Motivo: paciente.motivo,
            Llegada: paciente.hora,
            Atención: aHoraTexto(minutoActual),
            Salida: aHoraTexto(minutoActual + duracionConsulta),
            "Espera (min)": espera
        });

        minutoConsultorioLibre = minutoActual + duracionConsulta;
    }

    minutoActual++;
}


console.log("\n==========================================================================");
console.log("   SIMULACIÓN DE ATENCIÓN VETERINARIA — SÁBADO EN LA MAÑANA");
console.log("==========================================================================");
console.table(historialAtenciones);


const urgenciasAtendidas = historialAtenciones.filter((a) => a.Tipo === "Urgencia");
const generalesAtendidas = historialAtenciones.filter((a) => a.Tipo === "General");

const promedioUrgencias = urgenciasAtendidas.reduce((acc, a) => acc + a["Espera (min)"], 0) / urgenciasAtendidas.length;
const promedioGenerales = generalesAtendidas.reduce((acc, a) => acc + a["Espera (min)"], 0) / generalesAtendidas.length;


console.log(`Tiempo de espera promedio (Urgencias): ${promedioUrgencias.toFixed(2)} minutos`);
console.log(`Tiempo de espera promedio (Generales): ${promedioGenerales.toFixed(2)} minutos`);