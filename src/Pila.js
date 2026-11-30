class Pila {
    constructor() {
        this.items = [];
    }

    apilar(dato){
        this.items.push(dato);
        return this;
    }

    desapilar(){
        if (this.estaVacia()){
            return null;
        }
        return this.items.pop();
    }

    verTope(){
        if (this.estaVacia()){
            return null;
        }
        return this.items[this.items.length - 1];
    }

    estaVacia(){
        return this.items.length === 0;
    }

    tamanio(){
        return this.items.length;
    }

    vaciar(){
        this.items = [];
    }

    aArreglo(){
        return [...this.items];
    }
}

module.exports = Pila;