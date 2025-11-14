class WCFetchPost extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._render();
  }
  _render() {
    const btn = document.createElement('button');
    btn.textContent = 'Efectuar Solicitud';
    const ta = document.createElement('textarea');
    ta.rows = 10; ta.cols = 60; ta.readOnly = true;

    btn.addEventListener('click', () => {
      ta.value = "Cargando...";
      fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(r => { if(!r.ok) throw new Error(r.status); return r.text(); })
        .then(text => ta.value = text)
        .catch(err => ta.value = `Error: ${err}`);
    });

    this.shadowRoot.append(btn, document.createElement('br'), ta);
  }
}
customElements.define('wc-fetch-post', WCFetchPost);
