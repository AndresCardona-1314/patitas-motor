# Diagrama de nodos y flechas

```text
cabeza
  │
  ▼
┌──────────────────────────────────────┐
│ nodo1                                │
│ dato:                                │
│   fecha: "02/02"                     │
│   motivo: "Vacunación"               │
│   veterinario: "Dra. Ríos"           │
│   costo: 85000                       │
├──────────────────────────────────────┤
│ siguiente ───────────────────────────┼─────┐
└──────────────────────────────────────┘     │
                                             ▼
┌──────────────────────────────────────┐
│ nodo2                                │
│ dato:                                │
│   fecha: "15/03"                     │
│   motivo: "control de peso"          │
│   veterinario: "Dr. Gómez"           │
│   costo: 40000                       │
├──────────────────────────────────────┤
│ siguiente ───────────────────────────┼─────┐
└──────────────────────────────────────┘     │
                                             ▼
┌──────────────────────────────────────┐
│ nodo3                                │
│ dato:                                │
│   fecha: "20/05"                     │
│   motivo: "limpieza dental"          │
│   veterinario: "Dra. Ríos"           │
│   costo: 150000                      │
├──────────────────────────────────────┤
│ siguiente: null                      │
└──────────────────────────────────────┘
```


## Explicación de la pérdida de enlace

Al asignar `nodo1.siguiente = null`, el recorrido desde `cabeza` **solo logra visitar el primer nodo (`Vacunación`) y se detiene prematuramente**, ignorando por completo `Control de peso` y `Limpieza dental`.

**Por qué sucede:** A diferencia de un arreglo donde los elementos están contiguos en memoria y se accede por índice (`arr[1]`, `arr[2]`), en una lista enlazada **la única forma de llegar al nodo $k$ es atravesando la referencia `.siguiente` del nodo $k-1$**. Al sobrescribir `nodo1.siguiente` con `null`, destruimos el único puente que conectaba la cabeza con el resto de la cadena. Si además no existieran variables externas apuntando a `nodo2` y `nodo3`, esos nodos quedarían **huérfanos en memoria** (*unreachable*) y el recolector de basura (*Garbage Collector*) de JavaScript los eliminaría definitivamente.



## Diagramas de referencias



### A. `agregarAlFinal(nuevo)`

- **Caso 1: Lista vacía (`cabeza === null`, `cola === null`, `tamanio === 0`)**

  - **Cambio:** Tanto `cabeza` como `cola` pasan a apuntar al `nuevo` nodo.

  ```text
  Antes:  cabeza ─► null     cola ─► null

  Después: cabeza ──┐
                    ▼
                 [ nuevo ] ──► null
                    ▲
           cola ────┘
  ```





- **Caso 2: Lista con 1 nodo (`cabeza === cola === [A]`)**

  - **Cambio:** `cola.siguiente` (que es `[A].siguiente`) apunta a `nuevo`, y luego `cola` se mueve a `nuevo`. `cabeza` no cambia.

  ```text
  Antes:   cabeza ─► [ A ] ◄─ cola

  Después: cabeza ─► [ A ] ───► [ nuevo ] ──► null
                                    ▲
                           cola ────┘
  ```

- **Caso 3: Lista con varios nodos (`cabeza ─► [A] ─► [B] ◄─ cola`)**

  - **Cambio:** `cola.siguiente` (`[B].siguiente`) se enlaza a `nuevo`, y `cola` avanza hacia `nuevo`. `cabeza` y `[A]` permanecen intactos.

  ```text
  Antes:   cabeza ─► [ A ] ───► [ B ] ◄─ cola

  Después: cabeza ─► [ A ] ───► [ B ] ───► [ nuevo ] ──► null
                                               ▲
                                      cola ────┘
  ```

### B. `agregarAlInicio(nuevo)`

- **Caso 4: Lista vacía (`cabeza === null`, `cola === null`, `tamanio === 0`)**

  - **Cambio:** Igual que al final: `cabeza` y `cola` pasan a apuntar a `nuevo`.

  ```text
  Antes:  cabeza ─► null     cola ─► null

  Después: cabeza ──┐
                    ▼
                 [ nuevo ] ──► null
                    ▲
           cola ────┘
  ```

- **Caso 5: Lista con 1 nodo (`cabeza === cola === [A]`)**

  - **Cambio:** `nuevo.siguiente` apunta a la actual `cabeza` (`[A]`), y luego `cabeza` retrocede hacia `nuevo`. `cola` se queda en `[A]`.

  ```text
  Antes:   cabeza ─► [ A ] ◄─ cola

  Después: cabeza ─► [ nuevo ] ───► [ A ] ──► null
                                       ▲
                              cola ────┘
  ```

- **Caso 6: Lista con varios nodos (`cabeza ─► [A] ─► [B] ◄─ cola`)**

  - **Cambio:** `nuevo.siguiente` apunta a `cabeza` (`[A]`), y `cabeza` se actualiza a `nuevo`. `cola` sigue apuntando a `[B]`.

  ```text
  Antes:   cabeza ─► [ A ] ───► [ B ] ◄─ cola

  Después: cabeza ─► [ nuevo ] ───► [ A ] ───► [ B ] ──► null
                                                  ▲
                                         cola ────┘
  ```


## Diagramas de `eliminar(condicion)`

### Caso 1: Eliminar la cabeza (`anterior === null`, `actual === this.cabeza`)

- **Lógica:** `this.cabeza` salta al segundo nodo (`this.cabeza.siguiente`). Si era el único nodo de la lista (`this.cabeza === null` tras moverla), también debemos poner `this.cola = null`.
Plaintext

```
Antes:   cabeza ─► [ A ] ───► [ B ] ───► [ C ] ◄─ cola

Después:           [ A ]      cabeza ─► [ B ] ───► [ C ] ◄─ cola
                 (eliminado)
```

### Caso 2: Eliminar un nodo intermedio (`anterior = [A]`, `actual = [B]`)

- **Lógica:** `anterior.siguiente` apunta directamente a `actual.siguiente` (`[C]`), saltándose `[B]`. Ni `cabeza` ni `cola` cambian.
Plaintext

```
Antes:   cabeza ─► [ A ] ───► [ B ] ───► [ C ] ◄─ cola
                  anterior   actual

                     ┌───────────────────┐
                     │                   ▼
Después: cabeza ─► [ A ]      [ B ]    [ C ] ◄─ cola
                            (eliminado)
```

### Caso 3: Eliminar la cola (`anterior = [B]`, `actual = [C] === this.cola`)

- **Lógica:** `anterior.siguiente` pasa a ser `null` (nuevo final de la lista) y `this.cola` retrocede hacia `anterior` (`[B]`).
Plaintext

```
Antes:   cabeza ─► [ A ] ───► [ B ] ───► [ C ] ◄─ cola
                             anterior   actual

Después: cabeza ─► [ A ] ───► [ B ] ──► null      [ C ]
                                ▲               (eliminado)
                       cola ────┘
```


## Complejidades y explicación

| **Operación** | **Complejidad Temporal** | **Complejidad Espacial** | **Justificación** |
|---|---|---|---|
| **`agregarAlInicio(dato)`** | **$O(1)$** | **$O(1)$** | Usa la referencia directa `this.cabeza` sin recorrer nodos. |
| **`agregarAlFinal(dato)`** | **$O(1)$** | **$O(1)$** | Usa la referencia directa `this.cola` sin recorrer nodos. |
| **`buscar(condicion)`** | **$O(n)$** | **$O(1)$** | En el peor caso (el elemento está al final o no existe) debe visitar los $n$ nodos secuencialmente. |
| **`insertarDespuesDe(condicion, dato)`** | **$O(n)$** | **$O(1)$** | El enlace de punteros toma $O(1)$, pero primero debe buscar el nodo objetivo recorriendo hasta $n$ elementos ($O(n)$). |
| **`eliminar(condicion)`** | **$O(n)$** | **$O(1)$** | Incluso si el objetivo es la cola conocida (`this.cola`), necesita recorrer desde `this.cabeza` para encontrar el nodo **anterior**. |

### ¿Por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla ($O(n)$)?

> **Explicación:** Aunque tengamos un puntero directo `this.cola` apuntando al último nodo (`[C]`), al eliminarlo debemos actualizar `this.cola` para que apunte al **penúltimo nodo** (`[B]`) y cambiar `B.siguiente = null`.
>
> En una lista **simplemente enlazada**, cada nodo únicamente almacena una referencia hacia adelante (`.siguiente`), pero **no tiene ninguna referencia hacia atrás (`.anterior`)**. Desde `[C]` es imposible saber qué dirección de memoria ocupa `[B]`. Por lo tanto, la única manera de descubrir quién es el penúltimo nodo es comenzar desde `this.cabeza` y avanzar paso a paso con dos punteros (`anterior` y `actual`) hasta que `actual === this.cola`, lo que obliga a recorrer los $n$ nodos ($O(n)$). *(Nota: Este problema es precisamente la razón por la cual existen las **Listas Doblemente Enlazadas**, donde cada nodo guarda `.siguiente` y `.anterior`, logrando eliminar la cola en $O(1)$).*

### Tabla Comparativa

| **Operación** | **ListaEnlazada (con cabeza y cola)** | **Arreglo (Array en JS)** | **Explicación Técnica** |
|---|---|---|---|
| **Agregar al final** | **$O(1)$** | **$O(1)$** *(amortizado)* | La lista usa `this.cola.siguiente = nuevo` sin recorrer. El arreglo usa `.push()` al final de su bloque de memoria. |
| **Agregar al inicio** | **$O(1)$** | **$O(n)$** | La lista solo cambia `nuevo.siguiente = this.cabeza` en 2 pasos. El arreglo (`.unshift()`) debe desplazar todos los $n$ elementos una posición a la derecha. |
| **Acceder a la atención número $k$** | **$O(n)$** *(o $O(k)$)* | **$O(1)$** | El arreglo calcula la dirección exacta de memoria (`arr[k - 1]`) al instante. La lista debe caminar nodo por nodo desde `cabeza` contando hasta $k$. |
| **Buscar (por condición)** | **$O(n)$** | **$O(n)$** | Sin ordenamiento previo ni índice hash, ambas estructuras deben revisar elemento por elemento hasta encontrar coincidencia o llegar al final. |
| **Eliminar la primera** | **$O(1)$** | **$O(n)$** | La lista mueve `this.cabeza = this.cabeza.siguiente` en 1 paso. El arreglo (`.shift()`) debe mover los $n - 1$ elementos restantes hacia la izquierda para tapar el hueco. |







### Estados de una cola

1. **Estado inicial (cola vacía):**
   ```text
   frente ─► null     final ─► null
   ```

2. **encolar("Lola"):**
   ```text
   frente ──┐
            ▼
         [ Lola ] ──► null
            ▲
   final ───┘
   ```





3. **encolar("Toby"):**
   ```text
   frente ─► [ Lola ] ───► [ Toby ] ──► null
                              ▲
                     final ───┘
   ```

4. **encolar("Mía"):**
   ```text
   frente ─► [ Lola ] ───► [ Toby ] ───► [ Mía ] ──► null
                                            ▲
                                   final ───┘
   ```

5. **desencolar() -> Sale "Lola" (la primera que llegó):**
   ```text
   frente ─► [ Toby ] ───► [ Mía ] ──► null       (Lola sale de la cola)
                              ▲
                     final ───┘
   ```

### Tabla de Complejidades y Explicación

| **Operación** | **Cola Enlazada (`src/Cola.js`)** | **Arreglo (Array con `push`/`shift`)** | **Por qué ocurre la diferencia** |
|---|---|---|---|
| **`encolar(dato)`** | **$O(1)$** | **$O(1)$** *(amortizado)* | La cola enlaza `this.final.siguiente = nuevo` directamente; el arreglo agrega al final (`push`) sin mover elementos existentes. |
| **`desencolar()`** | **$O(1)$** | **$O(n)$** | La cola solo reasigna `this.frente = this.frente.siguiente` (1 operación). El arreglo (`shift`) elimina el índice `0` y **desplaza todos los $n-1$ elementos restantes** una posición a la izquierda. |
| **`verFrente()`** | **$O(1)$** | **$O(1)$** | Acceso directo a `this.frente.dato` o `arr[0]`. |
| **`estaVacia()` / `tamanio()`** | **$O(1)$** | **$O(1)$** | Lectura directa del contador `this._tamanio` o `arr.length`. |
| **Procesar $n$ turnos completos** | **$O(n)$** | **$O(n^2)$** | Hacer $n$ desencolados de costo $O(1)$ toma $n \times 1 = O(n)$. Hacer $n$ llamadas a `shift()` de costo $O(n)$ toma $\frac{n(n-1)}{2} = O(n^2)$. |

### Medición con 100.000 turnos

| Implementación | Operaciones medidas | Tiempo |
|---|---|---:|
| Cola Enlazada | Encolar + desencolar | **31.218 ms** |
| Arreglo nativo | `push` + `shift` | **1.106 s** |

La cola enlazada procesa cada encolado y desencolado en **$O(1)$**, por lo que completar los 100.000 turnos toma tiempo **$O(n)$**. En cambio, cada `shift()` debe desplazar los elementos que quedan en el arreglo; repetirlo 100.000 veces acumula un costo **$O(n^2)$**. En esta medición, el arreglo nativo tardó aproximadamente **35 veces más**, lo que coincide con la diferencia esperada entre ambas complejidades.



## Cálculo Manual  (cada consulta dura **20 minutos**):

1. **8:00** — Llega **Toby** (General). Consultorio libre $\rightarrow$ **Entra Toby (8:00 – 8:20)**. Espera: **0 min**.
2. **8:05** — Llega **Max** (General) $\rightarrow$ entra a cola `generales`.
3. **8:10** — Llega **Luna** (Urgencia) $\rightarrow$ entra a cola `urgencias`.
4. **8:20** — Llega **Simón** (General) $\rightarrow$ entra a cola `generales`.

- *Consultorio queda libre a las 8:20.* En espera: `urgencias: [Luna]`, `generales: [Max, Simón]`.
- Prioridad a urgencias $\rightarrow$ **Entra Luna (8:20 – 8:40)**. Espera: $8:20 - 8:10 =$ **10 min**.
5. **8:25** — Llega **Kira** (Urgencia) $\rightarrow$ entra a cola `urgencias`.
6. **8:40** — Llega **Nala** (General) $\rightarrow$ entra a cola `generales`.

- *Consultorio queda libre a las 8:40.* En espera: `urgencias: [Kira]`, `generales: [Max, Simón, Nala]`.
- Prioridad a urgencias $\rightarrow$ **Entra Kira (8:40 – 9:00)**. Espera: $8:40 - 8:25 =$ **15 min**.
7. **9:00** — Llega **Rocky** (Urgencia) $\rightarrow$ entra a cola `urgencias`.

- *Consultorio queda libre a las 9:00.* En espera: `urgencias: [Rocky]`, `generales: [Max, Simón, Nala]`.
- Prioridad a urgencias $\rightarrow$ **Entra Rocky (9:00 – 9:20)**. Espera: $9:00 - 9:00 =$ **0 min**.
8. **9:20** — *Consultorio queda libre.* Ya no hay urgencias; empieza la cola `generales` en orden de llegada:

- **Entra Max (9:20 – 9:40)**. Espera: $9:20 - 8:05 =$ **75 min**.
9. **9:40** — *Consultorio queda libre:*

- **Entra Simón (9:40 – 10:00)**. Espera: $9:40 - 8:20 =$ **80 min**.
10. **10:00** — *Consultorio queda libre:*

- **Entra Nala (10:00 – 10:20)**. Espera: $10:00 - 8:40 =$ **80 min**.

#### Resumen esperado a mano:

- **Orden de atención:** Toby $\rightarrow$ Luna $\rightarrow$ Kira $\rightarrow$ Rocky $\rightarrow$ Max $\rightarrow$ Simón $\rightarrow$ Nala.
- **Promedio Urgencias:** $(10 + 15 + 0) / 3 = 25 / 3 =$ **8.33 minutos**.
- **Promedio Generales:** $(0 + 75 + 80 + 80) / 4 = 235 / 4 =$ **58.75 minutos**.




### Resultado de la simulación en consola

```text

┌─────────┬───────┬─────────┬────────────┬────────────────────────────┬─────────┬──────────┬─────────┬──────────────┐
│ (index) │ Orden │ Mascota │ Tipo       │ Motivo                     │ Llegada │ Atención │ Salida  │ Espera (min) │
├─────────┼───────┼─────────┼────────────┼────────────────────────────┼─────────┼──────────┼─────────┼──────────────┤
│ 0       │ 1     │ 'Toby'  │ 'General'  │ 'Control de vacunas'       │ '8:00'  │ '8:00'   │ '8:20'  │ 0            │
│ 1       │ 2     │ 'Luna'  │ 'Urgencia' │ 'Intoxicación'             │ '8:10'  │ '8:20'   │ '8:40'  │ 10           │
│ 2       │ 3     │ 'Kira'  │ 'Urgencia' │ 'Herida en pata'           │ '8:25'  │ '8:40'   │ '9:00'  │ 15           │
│ 3       │ 4     │ 'Rocky' │ 'Urgencia' │ 'Dificultad para respirar' │ '9:00'  │ '9:00'   │ '9:20'  │ 0            │
│ 4       │ 5     │ 'Max'   │ 'General'  │ 'Revisión de piel'         │ '8:05'  │ '9:20'   │ '9:40'  │ 75           │
│ 5       │ 6     │ 'Simón' │ 'General'  │ 'Corte de uñas'            │ '8:20'  │ '9:40'   │ '10:00' │ 80           │
│ 6       │ 7     │ 'Nala'  │ 'General'  │ 'Desparasitación'          │ '8:40'  │ '10:00'  │ '10:20' │ 80           │
└─────────┴───────┴─────────┴────────────┴────────────────────────────┴─────────┴──────────┴─────────┴──────────────┘
Tiempo de espera promedio (Urgencias): 8.33 minutos
Tiempo de espera promedio (Generales): 58.75 minutos
```




## Decisión de Diseño: ¿Nodos o Arreglo para `Pila.js`?

Para la `Cola` (FIFO) usamos `Nodo` porque en un arreglo sacar del frente (`.shift()`) costaba $O(n)$. En una **`Pila` (LIFO)**, tanto insertar (`push`) como extraer (`pop`) ocurren **por el mismo extremo (el tope/final)**:

- **Decisión:** Construir `Pila.js` usando un **Arreglo interno (`this.items = []`)** con `.push()` y `.pop()`.
- **Justificación técnica:**

1. **Complejidad $O(1)$ amortizada:** En JavaScript, `.push()` agrega al final con costo amortizado $O(1)$ y `.pop()` retira el último elemento en $O(1)$, sin desplazar los demás elementos en memoria. `verTope()` también es $O(1)$ (`this.items[this.items.length - 1]`).
2. **Eficiencia de memoria y caché:** Un arreglo contiguo no requiere reservar memoria extra para objetos `Nodo` ni punteros `.siguiente`, ofreciendo mejor localidad de caché y código más limpio.





### Tabla de Estados

| **Paso** | **Acción ejecutada** | **Historial de Lola** | **pilaDeshacer (Base → Tope)** | **pilaRehacer (Base → Tope)** |
|---|---|---|---|---|
| **1** | `agregar A` | `[A]` | `[AGREGAR(A)]` | `[]` |
| **2** | `agregar B` | `[A, B]` | `[AGREGAR(A) -> AGREGAR(B)]` | `[]` |
| **3** | `eliminar A` | `[B]` | `[AGREGAR(A) -> AGREGAR(B) -> ELIMINAR(A)]` | `[]` |
| **4** | `deshacer` | `[B, A]` | `[AGREGAR(A) -> AGREGAR(B)]` | `[ELIMINAR(A)]` |
| **5** | `deshacer` | `[A]` | `[AGREGAR(A)]` | `[ELIMINAR(A) -> AGREGAR(B)]` |
| **6** | `rehacer` | `[A, B]` | `[AGREGAR(A) -> AGREGAR(B)]` | `[ELIMINAR(A)]` |
| **7** | `agregar C` | `[A, B, C]` | `[AGREGAR(A) -> AGREGAR(B) -> AGREGAR(C)]` | `[]` *(vaciada por acción nueva)* |
| **8** | `rehacer` | `[A, B, C]` | `[AGREGAR(A) -> AGREGAR(B) -> AGREGAR(C)]` | `[]` *(sin efecto, retorna `null`)* |





## Tabla Maestra para la Bitácora (Inciso 5)

| **Estructura (archivo)** | **Principio de acceso** | **Uso en Clínica Veterinaria Patitas** | **Complejidad de operaciones principales** |
|---|---|---|---|
| **`Nodo`** (`src/Nodo.js`) | Enlace unidireccional: contiene `dato` y referencia `siguiente`. | Unidad atómica que representa turnos en espera y atenciones clínicas dentro de las listas y colas. | Crear, leer o enlazar un nodo: **$O(1)$**. |
| **`ListaEnlazada`** (`src/ListaEnlazada.js`) | **Secuencial**: los nodos se recorren desde `cabeza` hasta `cola`. | Almacena el historial clínico cronológico individual de cada mascota y permite agregar, recorrer, buscar, insertar y eliminar atenciones. | `agregarAlInicio` / `agregarAlFinal`: **$O(1)$**.<br>`recorrer` / `buscar` / `insertarDespuesDe` / `eliminar`: **$O(n)$** en el peor caso. |
| **`RegistroClinico`** (`src/RegistroClinico.js`) | Acceso asociativo por clave mediante `Map`. | Normaliza el nombre de cada paciente y lo usa como clave para ubicar su `ListaEnlazada` con todas sus atenciones. | `registrarAtencion` / `obtenerHistorial`: **$O(1)$** promedio para búsquedas por clave y agregado al final del historial. `obtenerTodosLosPacientes`: **$O(n)$**, porque convierte a arreglo todos los pacientes almacenados. |
| **`Cola`** (`src/Cola.js`) | **FIFO** (*First In, First Out*): el primer elemento en entrar es el primero en salir. | Gestiona por separado la fila de urgencias y la fila de atenciones generales, usando `frente` para atender y `final` para agregar turnos. | `encolar` / `desencolar` / `verFrente` / `estaVacia` / `tamanio`: **$O(1)$**. |
| **`Recepcion`** (`src/Recepcion.js`) | **FIFO por niveles de prioridad**: mantiene dos colas FIFO independientes. | Clasifica las llegadas en urgencias o generales. Mientras existan urgencias, `llamarSiguiente()` atiende primero esa cola; después atiende las generales. | `registrarLlegada` / `llamarSiguiente` / `hayPacientesEsperando`: **$O(1)$**. |
| **`Pila`** (`src/Pila.js`) | **LIFO** (*Last In, First Out*): el último elemento agregado es el primero que sale. | Guarda con `pilaDeshacer` las acciones ejecutadas y con `pilaRehacer` las acciones que pueden volver a aplicarse. | `apilar` / `desapilar` / `verTope` / `estaVacia` / `tamanio` / `vaciar`: **$O(1)$**. `Arreglo`: **$O(n)$** al copiar los elementos. |
| **`Editor`** (`src/Editor.js`) | **LIFO dual**: usa una pila para deshacer y otra para rehacer. | Permite agregar o eliminar atenciones y revertir o repetir esos cambios sin conservarlos fuera del historial del editor. | `agregar` / `desapilar` / `rehacer` pueden ser **$O(1)$** cuando solo usan las pilas y agregan al final de la lista. `eliminar`, deshacer una eliminación o rehacer una eliminación puede requerir **$O(n)$** al recorrer o buscar el nodo en `ListaEnlazada`. |






## Diseño Recursivo

### A. `contarServicios(categoria)`

- **Caso base:** Cuando `categoria.subcategorias` está vacío (`length === 0`), el ciclo sobre hijos no ejecuta ninguna llamada recursiva y devuelve directamente `categoria.servicios.length`.
- **Reducción:** Para cada `sub` dentro de `categoria.subcategorias`, invocamos `contarServicios(sub)` sobre un subárbol estrictamente más pequeño.
- **Combinación:** Sumamos los servicios propios (`categoria.servicios.length`) más el total devuelto por cada llamada recursiva de sus subcategorías.

### B. `listarCatalogo(categoria, nivel = 0)`

- **Caso base:** Cuando `categoria.subcategorias` está vacío, imprime únicamente el encabezado de la categoría y sus servicios propios con la sangría de `nivel`, y termina sin más llamadas.
- **Reducción:** Para cada `sub` en `categoria.subcategorias`, llamamos a `listarCatalogo(sub, nivel + 1)`, descendiendo un nivel en el árbol.
- **Combinación:** Imprime primero la categoría actual y sus servicios en `nivel`, seguidos secuencialmente por la impresión de cada subrama en `nivel + 1`.

### C. `profundidad(categoria)`

- **Caso base:** Si `categoria.subcategorias.length === 0` (es un nodo hoja), su profundidad es **`1`** (ella misma cuenta como 1 nivel).
- **Reducción:** Calculamos `profundidad(sub)` para cada subcategoría hija.
- **Combinación:** Tomamos la profundidad **máxima** entre todas sus subcategorías (`Math.max(...)`) y le sumamos **`1`** por el nivel actual.

## Traza de la Pila de Llamadas de contarServicios

```
1. [PUSH] contarServicios("Cirugías")
   ├── servicios propios = 0
   ├── llama a contarServicios("Esterilización") ──┐
   │                                                 ▼
   │   2. [PUSH] contarServicios("Esterilización")
   │      ├── servicios propios = 2 ("Gata", "Perra")
   │      ├── subcategorias = [] (Caso base: no entra al ciclo)
   │      └── [POP] retorna 2 ◄──────────────────────┘
   │
   ├── total acumulado en "Cirugías" = 0 + 2 = 2
   ├── llama a contarServicios("Limpieza dental") ─┐
   │                                                 ▼
   │   3. [PUSH] contarServicios("Limpieza dental")
   │      ├── servicios propios = 1 ("Con anestesia")
   │      ├── subcategorias = [] (Caso base: no entra al ciclo)
   │      └── [POP] retorna 1 ◄──────────────────────┘
   │
   ├── total acumulado en "Cirugías" = 2 + 1 = 3
   └── [POP] contarServicios("Cirugías") retorna 3
```




## Documentación del Error Común

> **Error común:** Aplicar `* 0.9` (el 10 % de descuento) directamente en el `return` de la función recursiva en lugar de hacerlo una sola vez al final.
>
> **Demostración numérica sobre la categoría `"Cirugías"`:**
>
> - **Estructura de `"Cirugías"`:**
>   - Nivel 1 (`"Cirugías"`): $0 propios + subcategorías.
>   - Nivel 2 (`"Esterilización"`): Gata ($280.000) + Perra ($350.000) = **$630.000**.
>   - Nivel 2 (`"Limpieza dental"`): Con anestesia = **$150.000**.
>
> - **Cálculo correcto (descuento aplicado UNA sola vez al final):**
>
>   $$\text{Total} = (\$630.000 + \$150.000) \times 0.9 = \$780.000 \times 0.9 = \mathbf{\$702.000}$$
>
> - **Cálculo erróneo (si se multiplica por `0.9` en cada retorno recursivo):**
>   - `"Esterilización"` aplica su primer 10 %:

     $$\$630.000 \times 0.9 = \$567.000$$

>   - `"Limpieza dental"` aplica su primer 10 %:

     $$\$150.000 \times 0.9 = \$135.000$$

>   - `"Cirugías"` suma ambos resultados ya descontados y vuelve a aplicar otro 10 %:

     $$(\$567.000 + \$135.000) \times 0.9 = \$702.000 \times 0.9 = \mathbf{\$631.800}$$
>
> - **Por qué es incorrecto:** El descuento se aplica de forma **compuesta** por cada nivel de profundidad ($0.9^k$), otorgando en este caso un descuento real del **19 %** ($1 - 0.9^2 = 0.19$) sobre las subcategorías de nivel 2 — y del **27.1 %** en categorías de nivel 3 como `"Especializada"` — en lugar del **10 %** pactado.





## A. Explicación de `imprimirAlReves()` y el desbordamiento con 100.000 nodos

- **¿Por qué `imprimirAlReves()` funciona sin pilas explícitas?**

  Porque el motor de JavaScript administra internamente la **pila de llamadas (*Call Stack*)**, que sigue disciplina **LIFO**. Cada llamada `imprimirDesde(nodo.siguiente)` apila un marco con la referencia al `nodo` actual y suspende la ejecución antes del `console.log`. Cuando la recursión alcanza el caso base (`nodo === null`), los marcos empiezan a resolverse desde el último hacia el primero, ejecutando los `console.log` pendientes en orden inverso (cola $\rightarrow$ cabeza).

- **¿Qué ocurrió con 100.000 nodos?**

  El programa lanzó **`RangeError: Maximum call stack size exceeded`**. Como la recursión sobre listas enlazadas no tiene ramas que dividan el problema a la mitad (a diferencia de un árbol balanceado de altura $\log_2 n$), apila **$n = 100.000$ marcos simultáneos** en memoria ($O(n)$ espacial), superando el límite de tamaño de la pila de llamadas de V8 (~10.000–15.000 marcos).

## Tabla Comparativa: Iterativo vs. Recursivo

| Operación | Tiempo (Iterativo) | Memoria (Iterativo) | Tiempo (Recursivo) | Memoria (Recursivo) |
|---|---|---|---|---|
| **`obtenerTamanio` / `tamanioRecursivo`** | **$O(1)$** *(con contador)* $O(n)$ *(recorriendo)* | **$O(1)$** | **$O(n)$** | **$O(n)$** *(pila de llamadas)* |
| Costo total del historial | **$O(n)$** | **$O(1)$** | **$O(n)$** | **$O(n)$** *(pila de llamadas)* |
| **`buscar` / `buscarRecursivo`** | **$O(n)$** | **$O(1)$** | **$O(n)$** | **$O(n)$** *(pila de llamadas)* |
| Imprimir al revés | **$O(n)$** | **$O(n)$** *(requiere pila/arreglo aux.)* | **$O(n)$** | **$O(n)$** *(usa la Call Stack)* |

## Decisión Oficial para el Motor de Patitas

- **Operaciones oficiales de producción (`obtenerTamanio`, `recorrer`/`costoTotal`, `buscar`):** Se mantienen las **versiones iterativas** en `ListaEnlazada`.

- **Justificación:** Tienen complejidad espacial **$O(1)$**, no sufren riesgo de `RangeError: Maximum call stack size exceeded` sin importar cuántos años de historial acumule una mascota, evitan el costo extra de creación de marcos de función y `obtenerTamanio()` ya está optimizado a **$O(1)$** gracias al atributo `this.tamanio`.

- **¿Cuándo sí justificar recursión en Patitas?** Exclusivamente sobre estructuras jerárquicas ramificadas como **`catalogo.js`** (árbol n-ario de categorías), donde la profundidad real es pequeña (3–5 niveles, $O(h)$ espacial) y la recursión evita ciclos anidados rígidos.

## Resumen de los 12 MiniRetos

| MiniReto | Qué se construyó | Estructura / Técnica elegida | Por qué se eligió |
| :---: | :--- | :--- | :--- |
| **1** | Eslabones básicos de atenciones médicas | **`Nodo`** (`dato` + `siguiente`) | Permite enlazar memoria dinámica sin reservar bloques contiguos de tamaño fijo. |
| **2** | Lista enlazada con inserción en extremos y recorrido | **`ListaEnlazada`** (`cabeza` y `cola`) | Logra inserciones al inicio y al final en **$O(1)$** manteniendo el orden cronológico. |
| **3** | Búsqueda por predicado, inserción intermedia y eliminación | Punteros viajeros (`anterior` y `actual`) | Permite puentear y eliminar nodos en una lista simplemente enlazada sin perder referencias. |
| **4** | Gestor multi-paciente y reporte de facturación/vacunas | **`Map` + `ListaEnlazada`** | El `Map` ubica cada mascota en **$O(1)$** y cada paciente conserva su historial independiente. |
| **5** | Cola de turnos de sala de espera y benchmark de 100.000 | **`Cola` (FIFO)** basada en `Nodo` | Evita el costo **$O(n)$** de `Array.shift()`, logrando `desencolar()` en **$O(1)$**. |
| **6** | Simulación de atención con prioridad de urgencias | **Doble `Cola`** (`urgencias` + `generales`) | Garantiza atención inmediata a urgencias en **$O(1)$** sin reordenar arreglos ($O(n \log n)$). |
| **7** | Sistema de `deshacer` y `rehacer` para la recepcionista | **Doble `Pila` (LIFO)** + Patrón *Command* | Tanto `apilar` (`push`) como `desapilar` (`pop`) ocurren en el tope en **$O(1)$**. |
| **8** | Integración de recepción, simulación, auditoría e historiales | **Composición de clases** | Conecta el flujo completo de atención clínica sin acoplar las estructuras puras al dominio. |
| **9** | Recorrido, conteo y medición de profundidad del catálogo | **Árbol N-ario + Recursión** | Resuelve jerarquías de profundidad arbitraria sin ciclos `for` anidados rígidos. |
| **10** | Búsqueda con corte temprano, rutas, rangos y paquetes | **Recursión + *Backtracking* + *Helper*** | Reconstruye rutas al desapilar y separa la suma del descuento para evitar descuentos compuestos. |
| **11** | Operaciones recursivas sobre listas y prueba de estrés | **Recursión lineal vs. Iteración** | Demostró que la recursión lineal consume **$O(n)$** de *Call Stack* y falla con 100.000 nodos. |
| **12** | Arquitectura modular, `demo.js`, suite `todo.js` y `README.md` | **Separación `estructuras/` y `dominio/`** | Desacopla las estructuras genéricas del negocio y deja el proyecto listo para producción. |


