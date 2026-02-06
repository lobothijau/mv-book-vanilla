import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { theme } from '@/styles/theme';

@customElement('mv-button')
export class MvButton extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: inline-block; width: 100%; }

      button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        border: none;
        border-radius: var(--mv-radius-lg);
        font-family: var(--mv-font);
        font-weight: 700;
        cursor: pointer;
        transition: all 150ms ease;
        line-height: 1;
      }

      button.size-default { padding: 12px 24px; font-size: 14px; }
      button.size-lg { padding: 16px 24px; font-size: 16px; }

      button.variant-default {
        background: var(--mv-primary);
        color: white;
      }
      button.variant-default:hover:not(:disabled) {
        background: #006a9e;
      }
      button.variant-default:disabled {
        background: var(--mv-primary-disabled);
        cursor: not-allowed;
      }

      button.variant-outline {
        background: transparent;
        color: var(--mv-foreground);
        border: 1px solid var(--mv-border);
      }
      button.variant-outline:hover:not(:disabled) {
        background: var(--mv-muted);
      }

      button.variant-ghost {
        background: transparent;
        color: var(--mv-muted-foreground);
      }
      button.variant-ghost:hover:not(:disabled) {
        background: var(--mv-muted);
      }

      ::slotted(svg), svg {
        width: 20px;
        height: 20px;
      }
    `,
  ];

  @property() variant: 'default' | 'outline' | 'ghost' = 'default';
  @property() size: 'default' | 'lg' = 'default';
  @property({ type: Boolean }) disabled = false;

  render() {
    return html`
      <button
        class="variant-${this.variant} size-${this.size}"
        ?disabled=${this.disabled}
        @click=${this._handleClick}
      >
        <slot></slot>
      </button>
    `;
  }

  private _handleClick(e: Event) {
    if (this.disabled) {
      e.stopPropagation();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-button': MvButton;
  }
}
