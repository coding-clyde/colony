# Reglas del Proyecto

## 1. Contexto (Graphify primero al explorar)
- Si necesitas explorar el proyecto o planificar cambios y existe un grafo de **Graphify** (`graphify-out/`), **consúltalo primero** antes de abrir archivos sueltos.
- Si ya recibes un plan con archivos concretos a editar, ve directo a esos archivos sin leer el grafo.

#### 1.5. REGLA OBLIGATORIA DE BÚSQUEDA (AHORRO DE CONTEXTO)
- Antes de usar `grep`, `glob` o `read` para explorar el código o entender cómo funciona algo, DEBES consultar primero `graphify-out/GRAPH_REPORT.md` o usar las herramientas MCP de `graphify` (`query` / `path`).
- Solo lee archivos individuales con `read` cuando el grafo te haya indicado exactamente qué archivo y función necesitas modificar.

## 2. Límite estricto de carpeta
- **ESTRICTAMENTE PROHIBIDO** leer, listar, buscar o ejecutar comandos fuera de la carpeta raíz actual (`./`). Nunca accedas a `../`, `~/` ni rutas del sistema.

## 3. Formato obligatorio en modo Plan y `PLAN.md`
- Redacta planes **directos, breves y atómicos** (pensados para ejecutarse paso a paso por un modelo local pequeño).
- **Sin rodeos ni teoría:** Ve al grano.
- **Todo mascado por paso:** Indica exactamente:
  1. **Archivo** a crear/editar (`ruta/archivo.ext`).
  2. **Ubicación** exacta (función, clase o bloque).
  3. **Cambio concreto** a aplicar (qué añadir, modificar o quitar).
- Divide las tareas grandes en **pasos independientes de 1 solo archivo** por paso.
- **Último paso obligatorio:** Al finalizar el último paso del plan, ejecuta siempre el comando `graphify update` dentro de la carpeta del proyecto (`./`) para mantener el grafo sincronizado.
- **Entrega:** Muestra el plan listo para guardar/ejecutar en `PLAN.md` (o escríbelo en `./PLAN.md` si tienes permiso de escritura).
