export class WCLogin extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.render();
  }

  connectedCallback() {
    this.form = this.shadowRoot.querySelector("form");
    this.usuario = this.shadowRoot.querySelector("#usuario");
    this.clave = this.shadowRoot.querySelector("#clave");
    this.mensaje = this.shadowRoot.querySelector("#mensaje");

    this.form.addEventListener("submit", (e) => this.login(e));
  }

  async login(e) {
    e.preventDefault();

    const datos = {
      usuario: this.usuario.value.trim(),
      clave: this.clave.value.trim(),
    };

    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("token", data.token);
        this.mensaje.textContent = "✅ Login correcto.";
        document.querySelector("wc-todo-list").style.display = "block";
      } else {
        this.mensaje.textContent = "❌ Credenciales incorrectas.";
      }
    } catch {
      this.mensaje.textContent = "Error de conexión con el servidor.";
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        form {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-width: 240px;
          padding: 1em;
          background: #f4f4f4;
          border-radius: 8px;
        }
        input, button {
          padding: 6px;
        }
      </style>
      <form>
        <input id="usuario" type="text" placeholder="Usuario" required />
        <input id="clave" type="password" placeholder="Contraseña" required />
        <button type="submit">Ingresar</button>
        <p id="mensaje"></p>
      </form>
    `;
  }
}

customElements.define("wc-login", WCLogin);
