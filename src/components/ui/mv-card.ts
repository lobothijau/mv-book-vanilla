import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { theme } from '@/styles/theme';

@customElement('mv-card')
export class MvCard extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .card {
        background: var(--mv-surface);
        border: 1px solid var(--mv-border-light);
        border-radius: var(--mv-radius-xl);
        padding: 16px;
        transition: border-color 200ms ease, box-shadow 200ms ease;
      }

      :host([selected]) .card {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      :host([clickable]) .card {
        cursor: pointer;
      }

      :host([clickable]) .card:hover {
        border-color: var(--mv-primary-placeholder);
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) selected = false;
  @property({ type: Boolean, reflect: true }) clickable = false;

  render() {
    return html`<div class="card" @click=${this._onClick}><slot></slot></div>`;
  }

  private _onClick() {
    if (this.clickable) {
      this.dispatchEvent(new CustomEvent('card-click'));
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-card': MvCard;
  }
}
