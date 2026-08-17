- Una lista de tareas básica, incluye botones de guardado, edición y eliminación de tareas. Los datos que se añaden a esta lista se guardan 
persistentemente en el almacenamiento local del navegador gracias a la API.

Métodos que utiliza:

clase AdministraTareas:

- constructor(): configura el estado inicial, el DOM y sus elementos y arranca la aplicación
- init(): vincula eventos de click a los botones y renderiza la lista.
- guardarLocalStorage(): almacena y convierte el arreglo de tareas a texto.
- mostrarTareas (): limpia el contenedor HTML y muestra las tareas.
- guardaTareas (): lee el texto al decidir si añade o edita y limpia el formulario.
- manejarAccionesListas(e): detecta que botón hizo click el usuario entre "editar" y "eliminar".

- clase AdministraTareas (internamente):
- this.txtTarea/this.btnGuardar/this.lista: Referencias a los elementos del DOM.
- this.tareas: Arreglo que almacena los textos de las tareas activas.
- this.indiceEditar: Número que indica qué tarea se está editando (-1 significa ninguna).

JavaScript y Web APIs:

- document.getElementById(): Selecciona los elementos del HTML por su ID.
- EventTarget.addEventListener(): Escucha los clicks en el botón de guardar y en la lista, esto inicia la app.
- JSON.parse(): Convierte un texto JSON en un arreglo de JavaScript.
- JSON.stringify(): Convierte un arreglo de JavaScript en un texto.
- JSON.localStorage.getItem(): Recupera los datos guardados en el navegador.
- localStorage.setItem(): Guarda los datos en el navegador.
- Array.prototype.forEach(): Recorre cada tarea para renderizarla en el HTML.
- Array.prototype.push(): Añade una nueva tarea al final del arreglo.
- Array.prototype.splice(): Elimina una tarea del arreglo usando su índice.
- String.prototype.trim(): Elimina los espacios en blanco al inicio y final del texto.

Propiadades del DOM:

- Element.innerHTML: Cambia o inserta el contenido de la lista HTML.
- HTMLInputElement.value: Obtiene o modifica el texto escrito en el campo de entrada.
- Element.textContent: Cambia el texto del botón "Guardar" a "Actualizar".
- Event.target: Identifica qué elemento exacto recibió el click dentro de la lista.
- Element.classList: Accede a las clases CSS del elemento para saber si es un botón de eliminar.
- HTMLElement.dataset: Lee los atributos personalizados de HTML (data-id) para identificar la tarea.
