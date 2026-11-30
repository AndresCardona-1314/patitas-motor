# Patitas Motor

Proyecto de ejemplo para gestionar historiales clínicos de pacientes de una clínica veterinaria. Registra las atenciones de cada mascota y genera un reporte en consola con su historial, la última vacunación registrada y el costo total acumulado.

## Requisitos

- Node.js instalado.
- No se requieren dependencias externas.

## Cómo ejecutarlo

Desde la raíz del proyecto, ejecuta los siguientes comandos:

### Reporte de historiales clínicos

```bash
node src/reporte.js
```

Carga datos de ejemplo y muestra por paciente sus atenciones, última vacunación registrada y costo acumulado.

### Simulación completa de la clínica

```bash
node src/simulacion.js
```

Ejecuta la jornada de Patitas con:

- Registro de llegadas en colas de urgencias y generales.
- Atención con prioridad para urgencias.
- Generación del reporte de turnos, esperas y promedios.
- Registro automático de atenciones en los historiales clínicos.
- Simulación de un registro incorrecto y su corrección mediante `deshacer()` y `rehacer()`.
- Visualización de los historiales y costos finales de cada mascota.

Para ejecutar los scripts de demostración de las estructuras:

```bash
node pruebas/listas.js
node pruebas/nodos.js
node pruebas/cola.js
node pruebas/editor.js
```

## Funcionalidades

- **Recepción con prioridad**: separa las llegadas en colas FIFO de urgencias y generales. Las urgencias se atienden antes que las generales.
- **Historial clínico**: registra las atenciones de cada mascota en una lista simplemente enlazada conservando el orden cronológico.
- **Búsqueda de pacientes**: utiliza un `Map` para encontrar rápidamente un paciente por su nombre normalizado y acceder a su historial.
- **Editor con deshacer y rehacer**: permite revertir o repetir cambios sobre los historiales clínicos mediante pilas LIFO.
- **Reporte de jornada**: calcula el orden de atención, horas de llegada y atención, tiempo de espera y promedios por tipo de paciente.
- **Resumen clínico**: muestra las atenciones, costos individuales y costo total acumulado de cada mascota.

## Estructuras de datos

- **Lista simplemente enlazada (`ListaEnlazada`)**: guarda las atenciones de cada paciente en orden y permite agregar al inicio o al final, recorrer, buscar, insertar y eliminar por condición.
- **Nodo (`Nodo`)**: contiene un dato, como una atención clínica, y una referencia al siguiente nodo.
- **Cola (`Cola`)**: aplica el principio FIFO para administrar turnos de urgencias y generales.
- **Pila (`Pila`)**: aplica el principio LIFO para guardar las operaciones disponibles de deshacer y rehacer.
- **Mapa (`Map`)**: `RegistroClinico` almacena los pacientes usando su nombre normalizado como clave.
- **Objetos de JavaScript**: representan turnos y atenciones con datos como fecha, motivo, veterinario y costo.

## Archivos principales

```text
src/
  Nodo.js              # Nodo de la lista enlazada
  ListaEnlazada.js     # Historial clínico y operaciones secuenciales
  RegistroClinico.js   # Índice de pacientes e historiales
  Cola.js              # Implementación FIFO
  Pila.js              # Implementación LIFO
  Recepcion.js         # Clasificación y atención por prioridad
  Editor.js            # Operaciones de deshacer y rehacer
  reporte.js           # Reporte básico de historiales clínicos
  simulacion.js        # Simulación completa de la jornada de Patitas
pruebas/
  nodos.js             # Demostración de enlaces entre nodos
  listas.js            # Ejercicios de la lista enlazada
  cola.js              # Pruebas de la recepción con colas
  editor.js            # Pruebas de deshacer y rehacer
bitacora.md            # Documentación técnica y complejidades
```
