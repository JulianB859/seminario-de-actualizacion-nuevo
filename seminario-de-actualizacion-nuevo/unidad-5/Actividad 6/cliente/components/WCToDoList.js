import { token, setToken } from "../main.js";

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
    this.btnLogout = this.shadowRoot.querySelector("#btnLogout");

    this.btnAgregar.addEventListener("click", () => this.agregarTarea());
    this.btnLogout.addEventListener("click", () => this.logout());

    this.obtenerTareas();
  }

  async obtenerTareas() {
    const res = await fetch("http://localhost:3000/api/tareas", {
      headers: { Authorization: token },
      credentials: "include",
    });

    if (res.ok) {
      const tareas = await res.json();
      this.renderLista(tareas);
    } else {
      alert("⚠️ Token inválido o expirado.");
      setToken(null);
      this.style.display = "none";
      document.querySelector("wc-login-form").style.display = "block";
    }
  }

  async agregarTarea() {
    const texto = this.txtTarea.value.trim();
    if (!texto) return alert("Ingresá una tarea");

    const res = await fetch("http://localhost:3000/api/tareas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ texto }),
      credentials: "include",
    });

    if (res.ok) {
      this.txtTarea.value = "";
      this.obtenerTareas();
    } else {
      alert("Error al agregar. Token inválido.");
    }
  }

  async logout() {
    await fetch("http://localhost:3000/api/logout", {
      method: "POST",
      headers: { Authorization: token },
      credentials: "include",
    });
    alert("Sesión cerrada.");
    setToken(null);
    this.style.display = "none";
    document.querySelector("wc-login-form").style.display = "block";
  }

  renderLista(tareas) {
    this.lista.innerHTML = "";
    tareas.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = `${t.texto} (por ${t.usuario})`;
      this.lista.appendChild(li);
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        #panel { display: flex; gap: 8px; margin-bottom: 12px; }
        ul { list-style: none; padding: 0; }
        li { background: #f3f3f3; padding: 8px; margin-bottom: 6px; border-radius: 6px; }
      </style>
      <div id="panel">
        <input id="txtTarea" type="text" placeholder="Nueva tarea..." />
        <button id="btnAgregar">Agregar</button>
        <button id="btnLogout">Logout</button>
      </div>
      <ul id="lista"></ul>
    `;
  }
}

customElements.define("wc-todo-list", WCToDoList);
