# Flujo de datos de DevTask

La aplicación separa la interfaz en componentes standalone y centraliza el estado de las tareas en `TaskManagerService`.

## Crear una tarea

1. `TaskFormComponent` recibe el texto del formulario y lo limpia al enviarlo.
2. Emite el título mediante el evento `tareaCreada`.
3. `AppComponent` escucha el evento y llama a `TaskManagerService.agregarTarea()`.
4. El servicio crea una nueva tarea y actualiza la lista de forma inmutable.
5. `AppComponent` obtiene la lista actualizada con `getTareas()` y la plantilla la renderiza.

## Filtrar tareas

1. `TaskFilterComponent` emite el filtro seleccionado mediante `filtroCambiado`.
2. `AppComponent` llama a `TaskManagerService.cambiarFiltro()`.
3. La plantilla vuelve a consultar `getTareas()`, que devuelve una copia de las tareas que corresponden al filtro.

## Cambiar el estado de una tarea

1. `AppComponent` pasa cada tarea a `TaskItemComponent` mediante `[tarea]` (`@Input()`).
2. `TaskItemComponent` muestra el título y el estado. `[class.completada]` aplica el estilo correspondiente.
3. Al pulsar el botón, el componente emite el identificador mediante `estadoCambiado` (`@Output()`).
4. `AppComponent` llama a `TaskManagerService.cambiarEstado(id)`, que actualiza la tarea de forma inmutable.

## Renderizado

La plantilla de `AppComponent` usa `@if` para mostrar el mensaje cuando no hay tareas y `@for` con `track tarea.id` para renderizar la lista. La interfaz se actualiza mediante los bindings de Angular, sin manipulación manual del DOM.
