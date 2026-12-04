const Cola = require('../estructuras/Cola');

class Recepcion {
    constructor(){
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno){
        const tipoNormalizado = turno.tipo.trim().toLowerCase();

        if (tipoNormalizado === "urgencia"){
            this.urgencias.encolar(turno);
        }
        else{
            this.generales.encolar(turno);
        }
    }

    llamarSiguiente(){
        if (!this.urgencias.estaVacia()){
            return this.urgencias.desencolar();
        }
        return this.generales.desencolar();
    }

    hayPacientesEsperando(){
        return !this.urgencias.estaVacia() || !this.generales.estaVacia();
    }

}

module.exports = Recepcion;