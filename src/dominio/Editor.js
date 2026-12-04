const Pila = require('../estructuras/Pila');

class Editor {
    constructor(registroClinico){
        this.registro = registroClinico;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion){
        this.registro.registrarAtencion(mascota, atencion);

        this.pilaDeshacer.apilar({
            tipo: "AGREGAR",
            mascota,
            atencion
        });

        this.pilaRehacer.vaciar();
        return true;
    }

    eliminar(mascota, condicion){
        const historial = this.registro.obtenerHistorial(mascota);

        if (!historial) return null;

        const atencionEliminada = historial.eliminar(condicion);

        if (atencionEliminada !== null){
            this.pilaDeshacer.apilar({
                tipo: "ELIMINAR",
                mascota,
                atencion: atencionEliminada
            });
            this.pilaRehacer.vaciar();
        }
        return atencionEliminada;
    }

    deshacer(){
        if(this.pilaDeshacer.estaVacia()){
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();
        const historial = this.registro.obtenerHistorial(accion.mascota);

        if(accion.tipo === "AGREGAR"){
            historial.eliminar((a) => a === accion.atencion);
        }
        else if (accion.tipo === "ELIMINAR"){
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        }

        this.pilaRehacer.apilar(accion);
        return accion;
    }

    rehacer(){
        if(this.pilaRehacer.estaVacia()){
            return null;
        }

        const accion = this.pilaRehacer.desapilar();
        const historial = this.registro.obtenerHistorial(accion.mascota);


        if (accion.tipo === "AGREGAR"){
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        }
        else if (accion.tipo === "ELIMINAR"){
            historial.eliminar((a) => a === accion.atencion);
        }

        this.pilaDeshacer.apilar(accion);
        return accion;
    }
}


module.exports = Editor;