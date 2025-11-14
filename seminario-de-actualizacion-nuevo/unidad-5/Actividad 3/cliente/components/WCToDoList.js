export class WCToDoList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.render();
  }

  connectedCallback() {
    this.btnAgregar = this.shadowRoot.querySelector("#btnAgregar");
    this.txtTarea = this.shadowRoot.querySelector("#txtTarea");
    this.lista = this.shadowRoot.querySelector("#lista");
    this.usuarioSpan = this.shadowRoot.querySelector("#usuario");

    this.btnAgregar.addEventListener("click", () => this.agregarTarea());
    this.actualizarUsuario();
    this.obtenerTareas();
  }

  actualizarUsuario() {
    const usuario = localStorage.getItem("nombreUsuario");
    this.usuarioSpan.textContent = usuario ? usuario : "Invitado";
  }

  async obtenerTareas() {
    const res = await fetch("http://localhost:3000/api/tareas");
    const tareas = await res.json();
    this.renderLista(tareas);
  }

  async agregarTarea() {
    const texto = this.txtTarea.value.trim();
    if (!texto) return alert("Escribí una tarea antes de agregar.");

    const res = await fetch("http://localhost:3000/api/tareas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texto }),
    });

    if (res.ok) {
      this.txtTarea.value = "";
      this.obtenerTareas();
    } else {
      alert("Error al agregar la tarea.");
    }
  }

  renderLista(tareas) {
    this.lista.innerHTML = "";
    tareas.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t.texto;
      this.lista.appendChild(li);
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: sans-serif;
          margin-top: 1em;
        }
        #panel {
          display: flex;
          gap: 8px;
          margin-bottom: 12px;
        }
        ul {
          list-style: none;
          padding: 0;
        }
        li {
          background: #f3f3f3;
          padding: 8px;
          margin-bottom: 6px;
          border-radius: 6px;
        }
      </style>

      <div id="info">
        Usuario actual: <span id="usuario">Invitado</span>
      </div>

      <div id="panel">
        <input id="txtTarea" type="text" placeholder="Nueva tarea..." />
        <button id="btnAgregar">Agregar</button>
      </div>

      <ul id="lista"></ul>
    `;
  }
}

customElements.define("wc-todo-list", WCToDoList);
