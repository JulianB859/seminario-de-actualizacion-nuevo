import './wc-modal-dialog.js';

class WCTableUsersExtend extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._render();
  }
  _render() {
    const btn = document.createElement('button');
    btn.textContent = "Efectuar solicitud";
    const card = document.createElement('div');
    card.className = "w3-card";
    const table = document.createElement('table');
    table.className = "w3-table-all";
    const modal = document.createElement("wc-modal-dialog");

    btn.addEventListener('click', () => this._load(table, modal));

    this.shadowRoot.append(btn, card, modal);
    card.appendChild(table);
    this._modal = modal;
  }

  _load(table, modal) {
    table.innerHTML = "";
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(r => r.json())
      .then(data => {
        const thead = document.createElement("thead");
        const tr = document.createElement("tr");
        ["ID","Usuario","Nombre","Correo","Web","Celular"].forEach(h => {
          const th = document.createElement("th");
          th.textContent = h;
          th.className = "w3-blue";
          tr.appendChild(th);
        });
        thead.appendChild(tr);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");
        data.forEach(u => {
          const row = document.createElement("tr");
          row.style.cursor = "pointer";
          [u.id, u.username, u.name, u.email, u.website, u.phone].forEach((val,i) => {
            const td = document.createElement("td");
            if(i===3) {
              const span = document.createElement("span");
              span.className = "w3-tag";
              span.textContent = val;
              td.appendChild(span);
            } else {
              td.textContent = val;
            }
            row.appendChild(td);
          });
          row.addEventListener("click", () => this._rowClick(u.id));
          tbody.appendChild(row);
        });
        table.appendChild(tbody);
      });
  }

  _rowClick(id) {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(r => r.json())
      .then(u => {
        const container = document.createElement("div");
        container.innerHTML = `
          <h3>Usuario ${u.id} - ${u.username}</h3>
          <h4>Address</h4><pre>${JSON.stringify(u.address,null,2)}</pre>
          <h4>Company</h4><pre>${JSON.stringify(u.company,null,2)}</pre>
        `;
        this._modal.show(container);
      });
  }
}
customElements.define("wc-table-users-extend", WCTableUsersExtend);
