const Nodo = require('./Nodo');

class Cola {
    constructor(){
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    estaVacia(){
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }

    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }

    encolar(dato){
        const nuevo = new Nodo(dato);

        if (this.estaVacia()){
            this.frente = nuevo;
            this.final = nuevo;
        }
        else{
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }

        this.cantidad++;
        return this;
    }

    desencolar(){
        if (this.estaVacia()){
            return null;
        }

        const turnoAtentido = this.frente.dato;
        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.frente === null){
            this.final = null;
        }
        return turnoAtentido;
    }
}

module.exports = Cola;