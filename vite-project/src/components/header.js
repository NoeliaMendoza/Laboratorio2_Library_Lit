import { LitElement, html, css } from "lit";

class Header extends LitElement {
  static styles = css`
    header {
      background: #011e05;
      color: white;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 15px;
      flex-wrap: wrap;
    }

    nav {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      margin: 10px;
    }

    nav a {
      color: white;
      margin: 5px;
      text-decoration: none;
      font-weight: bold;
      border: 1px solid white;
      border-radius: 25px;
      padding: 10px 15px;
      font-size: small;
    }

    nav a:hover {
      text-decoration: underline;
      background-color: white;
      color: #011e05;
    }

    h1 {
      font-size: 25px;
    }
  `;

  render() {
    return html`
      <header>
            <h1>ExploraEC</h1>
            <nav>
                <a href="/">Inicio</a>
                <a href="/gallery">Galería</a>
                <a href="/direction">Lugares</a>
                <a href="/contact">Contacto</a>
                <a href="/blog">Blog</a>
            </nav>
        </header>
    `;
  }
}

customElements.define("mi-header", Header);
