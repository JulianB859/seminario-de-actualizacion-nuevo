class WCXHRPost extends HTMLElement {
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

    btn.addEventListener('click', () => this._doXHR(ta));

    this.shadowRoot.append(btn, document.createElement('br'), ta);
  }
  _doXHR(ta) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/1');
    xhr.onload = () => ta.value = xhr.status === 200 ? xhr.responseText : `Error: ${xhr.status}`;
    xhr.send();
  }
}
customElements.define('wc-xhr-post', WCXHRPost);
