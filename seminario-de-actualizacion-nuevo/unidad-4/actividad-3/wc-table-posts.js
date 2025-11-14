class WCTablePosts extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._render();
  }
  _render() {
    const btn = document.createElement('button');
    btn.textContent = "Efectuar solicitud";
    const table = document.createElement('table');
    table.border = "1";
    table.style.borderCollapse = "collapse";

    btn.addEventListener('click', () => this._load(table));

    this.shadowRoot.append(btn, document.createElement('br'), table);
  }

  _load(table) {
    table.innerHTML = "";
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(r => r.json())
      .then(data => {
        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");
        ["ID","UserID","Title","Body"].forEach(h => {
          const th = document.createElement("th");
          th.textContent = h;
          headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");
        data.forEach(p => {
          const tr = document.createElement("tr");
          [p.id, p.userId, p.title, p.body].forEach(val => {
            const td = document.createElement("td");
            td.textContent = val;
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
      });
  }
}
customElements.define("wc-table-posts", WCTablePosts);
