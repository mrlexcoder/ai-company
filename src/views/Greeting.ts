import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('greeting-component')
export class Greeting extends LitElement {
  @property({ type: String })
  name = 'World';

  static styles = css`
    :host {
      display: block;
      padding: 16px;
      color: var(--text-color, #333);
      background-color: var(--bg-color, #f0f0f0);
      border-radius: 8px;
      font-family: var(--font-family, sans-serif);
    }
    h1 {
      margin: 0;
      font-size: 2rem;
    }
  `;

  render() {
    return html`<h1>Hello, ${this.name}!</h1>`;
  }
}
