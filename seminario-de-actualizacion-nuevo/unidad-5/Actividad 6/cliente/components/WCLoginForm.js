import { setToken, token } from "../main.js";

export class WCLoginForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.render();
  }

  connectedCallback() {
    // Si ya hay token, no mostrar login
    if (token) {
      this.style.display = "none";
      document.querySelector("wc-todo-list").style.display = "block";
      return;
    }

    this.shadowRoot
      .querySelector("form")
      .addEventListener("submit", (e) => this.login(e));
  }

  async login(e) {
    e.preventDefault();
    const username = this.shadowRoot.querySelector("#username").value;
    const password = this.shadowRoot.querySelector("#password").value;

    const res = await fetch("http://localhost:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include",
    });

    if (res.ok) {
      const data = await res.json();
      setToken(data.token);
      alert("Login exitoso");
      this.style.display = "none";
      document.querySelector("wc-todo-list").style.display = "block";
    } else {
      alert("Credenciales inválidas");
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        form { display: flex; gap: 8px; margin-bottom: 16px; }
      </style>
      <form>
        <input id="username" type="text" placeholder="Usuario" required />
        <input id="password" type="password" placeholder="Contraseña" required />
        <button type="submit">Login</button>
      </form>
    `;
  }
}

customElements.define("wc-login-form", WCLoginForm);
