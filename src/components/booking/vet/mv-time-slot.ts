import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { theme } from '@/styles/theme';

@customElement('mv-time-slot')
export class MvTimeSlot extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: inline-block; }

      button {
        padding: 8px 16px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        font-family: var(--mv-font);
        font-size: 13px;
        font-weight: 600;
        color: var(--mv-foreground);
        cursor: pointer;
        transition: all 200ms ease;
        white-space: nowrap;
      }

      button:hover:not(:disabled) {
        border-color: var(--mv-primary-placeholder);
      }

      button.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary);
        color: white;
      }

      button:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        text-decoration: line-through;
      }
    `,
  ];

  @property() slotId = '';
  @property() time = '';
  @property({ type: Boolean }) selected = false;
  @property({ type: Boolean }) available = true;

  render() {
    return html`
      <button
        class=${this.selected ? 'selected' : ''}
        ?disabled=${!this.available}
        @click=${this._select}
      >${this.time}</button>
    `;
  }

  private _select() {
    if (this.available) {
      this.dispatchEvent(new CustomEvent('slot-selected', { detail: this.slotId }));
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-time-slot': MvTimeSlot;
  }
}
