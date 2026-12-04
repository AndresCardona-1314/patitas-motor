# Patitas Motor

Patitas Motor es una aplicación de consola para gestionar la operación diaria de una clínica veterinaria. Permite organizar los turnos de urgencia y atención general, registrar el historial clínico de cada mascota y generar informes sobre tiempos de espera y costos acumulados.

No requiere paquetes externos. Ejecuta el proyecto con Node.js desde la raíz del repositorio.

## Funcionalidades

- **Recepción con prioridad**: administra dos colas FIFO, una para urgencias y otra para pacientes generales. Las urgencias se atienden primero.
- **Historial clínico**: guarda cada atención en una lista simplemente enlazada. El historial conserva el orden cronológico de las atenciones.
- **Registro de pacientes**: usa un `Map` con nombres normalizados para localizar rápidamente el historial de cada mascota.
- **Deshacer y rehacer**: permite revertir y repetir agregados o eliminaciones mediante dos pilas LIFO.
- **Reporte de jornada**: calcula el orden de atención, los tiempos de espera y los promedios por tipo de turno.
- **Catálogo de servicios**: representa servicios y subcategorías como un árbol N-ario y ofrece recorridos y búsquedas recursivas.
- **Resumen clínico**: muestra las atenciones, la última vacunación y el costo total acumulado de cada paciente.

## Estructuras implementadas

- **Nodo**: contiene un dato y la referencia al siguiente nodo. Es la unidad usada por la lista enlazada y la cola.
- **Lista simplemente enlazada**: guarda el historial de atenciones de cada mascota y permite agregar, recorrer, buscar, insertar y eliminar elementos.
- **Cola**: clasifica las llegadas en turnos generales y urgencias. Las operaciones mantienen el principio FIFO.
- **Pila**: conserva las acciones de deshacer y rehacer. Las operaciones siguen el principio LIFO.
- **Map**: relaciona nombres normalizados de mascotas con su información clínica e historial.
- **Árbol N-ario**: organiza el catálogo de servicios mediante categorías y subcategorías.
- **Objetos de JavaScript**: representan turnos, atenciones, pacientes y servicios.

## Cómo ejecutar la demostración y las pruebas

Requisito: tener Node.js instalado.

Desde la raíz del proyecto:

### Demostración completa

```bash
node demo.js
```

Ejecuta una jornada integrada con catálogo de servicios, atención por prioridad, deshacer y rehacer, historiales clínicos, costos y consultas sobre el árbol de servicios.

### Reporte básico

```bash
node src/reporte.js
```

Carga datos de ejemplo y muestra los historiales, la última vacunación y el costo acumulado.

### Simulación completa

```bash
node src/simulacion.js
```

Ejecuta la jornada completa: recepción, atención por prioridad, reporte de tiempos, registro clínico y operaciones de deshacer y rehacer.

### Demostraciones de estructuras

```bash
node pruebas/nodos.js
node pruebas/listas.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/catalogoPrueba.js
```

### Suite completa de pruebas

```bash
node pruebas/todo.js
```

Esta suite verifica las estructuras principales, la recepción, el registro clínico, el editor y las operaciones del catálogo.

## Organización del proyecto

```text
patitas-motor/
├── demo.js
├── README.md
├── bitacora.md
├── src/
│   ├── dominio/
│   │   ├── catalogo.js          # Árbol N-ario de servicios
│   │   ├── Editor.js            # Operaciones de deshacer y rehacer
│   │   ├── Recepcion.js         # Colas de urgencias y generales
│   │   └── RegistroClinico.js   # Índice de pacientes e historiales
│   ├── estructuras/
│   │   ├── Nodo.js              # Nodo enlazado
│   │   ├── ListaEnlazada.js     # Historial clínico
│   │   ├── Cola.js              # Cola FIFO
│   │   └── Pila.js              # Pila LIFO
│   ├── reporte.js               # Reporte básico de historiales
│   └── simulacion.js            # Simulación completa
└── pruebas/
    ├── nodos.js                 # Demostración de nodos enlazados
    ├── listas.js                # Demostración de listas enlazadas
    ├── cola.js                  # Demostración de colas
    ├── editor.js                # Demostración de deshacer y rehacer
    ├── catalogoPrueba.js        # Pruebas del catálogo recursivo
    └── todo.js                  # Suite completa de pruebas
```

## Complejidad de las estructuras

En la tabla, $n$ representa el número de nodos, elementos o servicios de la estructura.

| Estructura | Operaciones principales | Mejor / promedio | Peor caso | Uso en Patitas |
|---|---|---|---|---|
| Nodo | Crear nodo y asignar `dato` o `siguiente` | $O(1)$ | $O(1)$ | Almacena una atención o turno enlazado |
| Lista enlazada | Agregar al inicio o al final, obtener tamaño y insertar después de una condición | $O(1)$ | $O(n)$ al recorrer o buscar; $O(n)$ al eliminar | Historial clínico de cada mascota |
| Lista enlazada | Recorrer, buscar, eliminar e insertar recorriendo enlaces | $O(n)$ | $O(n)$ | Consulta y modificación de atenciones |
| Cola | `encolar`, `desencolar`, `verFrente`, `estaVacia` y `tamanio` | $O(1)$ | $O(1)$ | Turnos generales y turnos de urgencia |
| Pila | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio` y `vaciar` | $O(1)$ | $O(1)$ | Acciones disponibles para deshacer y rehacer |
| `Map` | Registrar, buscar y comprobar paciente | $O(1)$ promedio | $O(n)$ teórico por colisiones internas | Asociación de nombres normalizados con historiales |
| Árbol N-ario | Contar, listar, calcular profundidad, buscar ruta y filtrar servicios | $O(n)$ | $O(n)$ | Catálogo de servicios y subcategorías |
| Objetos de JavaScript | Leer o escribir propiedades | $O(1)$ | $O(1)$ | Turnos, atenciones, pacientes y servicios |
