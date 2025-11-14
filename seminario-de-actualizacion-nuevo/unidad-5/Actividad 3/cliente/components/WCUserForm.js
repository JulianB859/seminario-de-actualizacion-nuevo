export class WCUserForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.render();
  }

  connectedCallback() {
    const nombreGuardado = localStorage.getItem("nombreUsuario");
    if (nombreGuardado) {
      this.shadowRoot.querySelector("#nombre").value = nombreGuardado;
      this.mostrarSaludo(nombreGuardado);
    }

    this.shadowRoot
      .querySelector("form")
      .addEventListener("submit", (e) => this.guardarNombre(e));
  }

  guardarNombre(e) {
    e.preventDefault();
    const nombre = this.shadowRoot.querySelector("#nombre").value.trim();
    if (!nombre) return alert("Por favor, ingresá tu nombre.");
    localStorage.setItem("nombreUsuario", nombre);
    this.mostrarSaludo(nombre);
  }

  mostrarSaludo(nombre) {
    const saludo = this.shadowRoot.querySelector("#saludo");
    saludo.textContent = `👋 Hola, ${nombre}!`;
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        form { margin-bottom: 1em; display: flex; gap: 8px; }
        #saludo { font-weight: bold; margin-top: 0.5em; }
      </style>
      <form>
        <input id="nombre" type="text" placeholder="Ingresá tu nombre..." required />
        <button type="submit">Guardar</button>
      </form>
      <div id="saludo"></div>
    `;
  }
}

customElements.define("wc-user-form", WCUserForm);
