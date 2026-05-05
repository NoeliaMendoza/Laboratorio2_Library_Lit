import { LitElement, html, css } from "lit";

class Footer extends LitElement {
  static styles = css`
    footer {
      background: #011e05;
      color: white;
      padding: 15px;
      text-align: center;
      margin-top: 15px;
    }
  `;

  render() {
    return html`
      <footer>
            <p>ExploraEC - Todos los derechos reservados</p>
            <p>Desarrollado por Noelia Mendoza · ESPE</p>
      </footer>
    `;
  }
}

customElements.define("mi-footer", Footer);
