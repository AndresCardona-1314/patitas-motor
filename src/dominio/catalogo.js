const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios:[
                {nombre: "Consulta general", precio: 60000},
                {nombre: "Consulta a domicilio", precio: 90000}
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        {nombre: "Dermatología", precio: 110000},
                        {nombre: "Cardiología", precio: 130000}
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        {nombre: "Gata", precio: 280000},
                        {nombre: "Perra", precio: 350000}
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        {nombre: "Con anestesia", precio: 150000}
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                {nombre: "Rabia", precio: 45000},
                {nombre: "Triple felina", precio: 85000}
            ],
            subcategorias: []
        }
    ]
};


function contarServicios(categoria){
    let total = categoria.servicios.length;

    for (const sub of categoria.subcategorias) {
        total += contarServicios(sub);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0){
    const sangria = "  ".repeat(nivel);
    console.log(`${sangria}[${categoria.nombre}]`);

    const sangriaServicio = "  ".repeat(nivel + 1);
    for (const servicio of categoria.servicios){
        console.log(`${sangriaServicio} - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`);
    }

    for (const sub of categoria.subcategorias){
        listarCatalogo(sub, nivel + 1);
    }
}

function profundidad(categoria){
    if (categoria.subcategorias.length === 0){
        return 1;
    }

    let maxSubprofundidad = 0;

    for (const sub of categoria.subcategorias){
        const profSub = profundidad(sub);
        if(profSub > maxSubprofundidad){
            maxSubprofundidad = profSub;
        }
    }
    return 1 + maxSubprofundidad;
}

function buscarServicio(categoria, nombre){
    const objetivo = nombre.trim().toLowerCase();

    for (const servicio of categoria.servicios){
        if (servicio.nombre.trim().toLowerCase() === objetivo){
            return servicio;
        }
    }

    for (const sub of categoria.subcategorias){
        const encontrado = buscarServicio(sub, nombre);
        if (encontrado !== null){
            return encontrado;
        }
    }

    return null;
}


function rutaDeServicio(categoria, nombre){
    const objetivo = nombre.trim().toLowerCase();

    for (const servicio of categoria.servicios){
        if (servicio.nombre.trim().toLowerCase() === objetivo){
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const sub of categoria.subcategorias){
        const rutaHija = rutaDeServicio(sub, nombre);
        if (rutaHija !== null){
            return [categoria.nombre, ...rutaHija];
        }
    }

    return null;
}

function sumarPrecios(categoria){
    let suma = 0;
    
    for (const servicio of categoria.servicios){
        suma += servicio.precio;
    }
    for (const sub of categoria.subcategorias){
        suma += sumarPrecios(sub);
    }

    return suma;
}

function precioPaquete(categoria){
    const totalSinDescuento = sumarPrecios(categoria);
    return totalSinDescuento * 0.9; // Aplicar un descuento del 10%                                                                 
}


function serviciosEnRango(categoria, min, max){
    let resultados = [];

    for (const servicio of categoria.servicios){
        if (servicio.precio >= min && servicio.precio <= max){
            resultados.push(servicio);
        }
    }

    for (const sub of categoria.subcategorias){
        const enSub = serviciosEnRango(sub, min, max);
        resultados = resultados.concat(enSub);
    }
        
    

    return resultados;

}



module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};