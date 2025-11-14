class WCTableUsers extends HTMLElement {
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

    btn.addEventListener('click', () => this._load(table));

    this.shadowRoot.append(btn, card);
    card.appendChild(table);
  }

  _load(table) {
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
          [u.id, u.username, u.name, u.email, u.website, u.phone].forEach((val,i) => {
            const td = document.createElement("td");
            if(i===3) { // email con tag
              const span = document.createElement("span");
              span.className = "w3-tag";
              span.textContent = val;
              td.appendChild(span);
            } else {
              td.textContent = val;
            }
            row.appendChild(td);
          });
          tbody.appendChild(row);
        });
        table.appendChild(tbody);
      });
  }
}
customElements.define("wc-table-users", WCTableUsers);
