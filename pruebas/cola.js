const Cola = require('../src/Cola');

console.log("\n=== PRUEBA DE SALA DE ESPERA PATITAS (5 TURNOS) ===");
const salaEspera =new Cola();

console.assert(salaEspera.desencolar() === null, "Error: desencolar vacía debe dar null");
console.assert(salaEspera.verFrente() === null, "Error: verFrente vacía debe dar null");



const turnos = [
    {mascota: "Lola", tutor: "Andrés", horaLlegada: "08:00", motivo: "Vacunación"},
    {mascota: "Toby", tutor: "Camila", horaLlegada: "08:10", motivo: "Control general"},
    {mascota: "Mía", tutor: "Julián", horaLlegada: "08:15", motivo: "Desparasitación"},
    {mascota: "Rocky", tutor: "Mariana", horaLlegada: "08:25", motivo: "Curación"},
    {mascota: "Simba", tutor: "Santiago", horaLlegada: "08:40", motivo: "Limpieza dental"}
];

for (const turno of turnos){
    salaEspera.encolar(turno);
    console.log(`Llegó: ${turno.mascota} (${turno.horaLlegada}) | En espera: ${salaEspera.tamanio()}`);
}


console.log("\nPróximo en pasar (verFrente): ", salaEspera.verFrente().mascota);
console.assert(salaEspera.verFrente().mascota === "Lola", "Error: Lola debe de estar al frente");

console.log("\n--- Atendiendo pacientes en orden FIFO ---");
while (!salaEspera.estaVacia()){
    const atendido = salaEspera.desencolar();
    console.log(`Atendido: ${atendido.mascota} (${atendido.motivo}) | Restantes: ${salaEspera.tamanio()}`);
}

console.assert(salaEspera.frente === null, "Error: frente debe ser null al vaciarse");
console.assert(salaEspera.final === null, "Error: final debe ser null al vaciarse");
console.assert(salaEspera.desencolar() === null, "Error: desencolar nuevamente debe dar null");
console.log("Estado tras vaciar -> frente:", salaEspera.frente, "| final:", salaEspera.final);


// ============================================================================
// Benchmark 100.000 turnos — Cola Enlazada vs. Array (push / shift)
// ============================================================================
console.log("\n=== BENCHMARK: 100.000 TURNOS (COLA ENLAZADA vs ARRAY) ===");
const N = 100000;

// 1. Medición con Cola enlazada
console.time("Cola Enlazada (encolar + desencolar)");
const colaRapida = new Cola();

for (let i = 0; i < N; i++){
    colaRapida.encolar({mascota: `Paciente_${i}`, tutor: "Tutor", horaLlegada: "09:00", motivo: "Consulta"});
}

while (!colaRapida.estaVacia()){
    colaRapida.desencolar();
}
console.timeEnd("Cola Enlazada (encolar + desencolar)");



// 2. Medición con arreglo nativo (push + shift)

console.time("Arreglo nativo (push + shift)");
const colaArray = [];

for (let i = 0; i < N; i++){
    colaArray.push({ mascota: `Paciente_${i}`, tutor: "Tutor", horaLlegada: "09:00", motivo: "Consulta" });
}

while (colaArray.length > 0){
    colaArray.shift();
}

console.timeEnd("Arreglo nativo (push + shift)");

