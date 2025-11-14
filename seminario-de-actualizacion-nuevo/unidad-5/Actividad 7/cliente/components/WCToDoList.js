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

    this.btnAgregar.addEventListener("click", () => this.agregarTarea());
    this.obtenerTareas();
  }

  async obtenerTareas() {
    const token = localStorage.getItem("token");
    if (!token) {
      this.style.display = "none";
      return;
    }

    const res = await fetch("http://localhost:3000/api/tareas", {
      headers: { Authorization: token },
    });

    if (res.ok) {
      const tareas = await res.json();
      this.renderLista(tareas);
    }
  }

  async agregarTarea() {
    const texto = this.txtTarea.value.trim();
    const token = localStorage.getItem("token");
    if (!texto) return alert("Escribí una tarea.");

    const res = await fetch("http://localhost:3000/api/tareas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ texto }),
    });

    if (res.ok) {
      this.txtTarea.value = "";
      this.obtenerTareas();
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
          margin-top: 20px;
        }
        #panel {
          display: flex;
          gap: 8px;
          margin-bottom: 12px;
        }
      </style>
      <div id="panel">
        <input id="txtTarea" type="text" placeholder="Nueva tarea..." />
        <button id="btnAgregar">Agregar</button>
      </div>
      <ul id="lista"></ul>
    `;
  }
}

customElements.define("wc-todo-list", WCToDoList);
