class WCModalDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._render();
  }
  _render() {
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0"; overlay.style.left = "0";
    overlay.style.right = "0"; overlay.style.bottom = "0";
    overlay.style.display = "none";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.backgroundColor = "rgba(0,0,0,0.5)";

    const dialog = document.createElement("div");
    dialog.style.background = "white";
    dialog.style.padding = "1rem";
    dialog.style.borderRadius = "8px";

    const content = document.createElement("div");
    const closeBtn = document.createElement("button");
    closeBtn.textContent = "Cerrar";
    closeBtn.addEventListener("click", () => this.hide());

    dialog.append(content, closeBtn);
    overlay.appendChild(dialog);

    this.shadowRoot.append(overlay);
    this._overlay = overlay;
    this._content = content;
  }
  show(node) {
    this._content.innerHTML = "";
    this._content.append(node);
    this._overlay.style.display = "flex";
  }
  hide() {
    this._overlay.style.display = "none";
  }
}
customElements.define("wc-modal-dialog", WCModalDialog);
