class AdministraTareas {
  constructor() {
    //Elementos DOM
    this.txtTarea = document.getElementById("txtTarea");
    this.btnGuardar = document.getElementById("btnGuardar");
    this.lista = document.getElementById("lista");

    //Clase de API de almacenamiento local
    class StorageService {
    constructor(key) {
    this.key = key;
    }

    //Obtiene los datos de la API y los convierte a objeto/arreglo
    get() {
    return JSON.parse(localStorage.getItem(this.key)) || [];
    }

    //Convierte los datos a texto y los guarda en la API
    set(data) {
    localStorage.setItem(this.key, JSON.stringify(data));
    }
    }

    //Estado de la aplicación
    this.tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    this.indiceEditar = -1;

    //Inicializar eventos y render
    this.init();
  }

    //Configura los escuchadores de eventos e inicia la app
    init() {
    this.btnGuardar.addEventListener("click", () => this.guardarTarea());
    this.lista.addEventListener("click", (e) => this.manejarAccionesLista(e));
    this.mostrarTareas();
  }

    // Guarda el arreglo actual
    guardarLocalStorage() {
    localStorage.setItem("tareas", JSON.stringify(this.tareas));
  }

    // Renderiza bootstrap y la lista de tareas
    mostrarTareas() {
    this.lista.innerHTML = "";
    this.tareas.forEach((tarea, indice) => {
      this.lista.innerHTML += `
    <li class="list-group-item d-flex justify-content-between align-items-center">

    <span>${tarea}</span>

    <div>

    <!-- data-id almacena el índice de la tarea -->
    <button
    class="btn btn-warning btn-sm editar"
    data-id="${indice}">
    Editar
    </button>

    <button
    class="btn btn-danger btn-sm eliminar"
    data-id="${indice}">
    Eliminar
    </button>

    </div>

    </li>
      `;
    });
    }

  // Agrega una nueva tarea o actualiza una existente
  guardarTarea() {
    const texto = this.txtTarea.value.trim();

    if (this.indiceEditar === -1) {
      this.tareas.push(texto);
    } else {
      this.tareas[this.indiceEditar] = texto;
      this.indiceEditar = -1;
      this.btnGuardar.textContent = "Guardar";
    }

    this.guardarLocalStorage();
    this.txtTarea.value = "";
    this.mostrarTareas();
  }

    // Controla los clicks en los botones de editar y eliminar
    manejarAccionesLista(e) {
      
    // Destructuring anidado
    const { classList, dataset } = e.target;

    // Destructuring de 'dataset' para obtener el id
    const { id: indice } = dataset;
    
    // Destructuring de 'this'
    const { tareas, txtTarea, btnGuardar } = this;

    if (e.target.classList.contains("eliminar")) {
      this.tareas.splice(indice, 1);
      this.guardarLocalStorage();
      this.mostrarTareas();
    }

    if (e.target.classList.contains("editar")) {
      this.txtTarea.value = this.tareas[indice];
      this.indiceEditar = indice;
      this.btnGuardar.textContent = "Actualizar";
    }
  }
}

// Instanciar la clase para arrancar la aplicación
const app = new AdministraTareas();
