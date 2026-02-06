import { LitElement, html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { theme } from '@/styles/theme';

@customElement('mv-floating-input')
export class MvFloatingInput extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .wrapper {
        position: relative;
        display: flex;
        align-items: center;
      }

      input {
        width: 100%;
        padding: 20px 16px 8px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        font-family: var(--mv-font);
        font-size: 15px;
        color: var(--mv-foreground);
        background: var(--mv-surface);
        outline: none;
        transition: border-color 200ms ease, box-shadow 200ms ease;
      }

      input::placeholder { color: transparent; }

      input:focus {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      :host([state="success"]) input {
        border-color: var(--mv-success);
      }
      :host([state="error"]) input {
        border-color: var(--mv-destructive);
      }

      label {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        font-family: var(--mv-font);
        font-size: 15px;
        color: var(--mv-placeholder);
        pointer-events: none;
        transition: all 200ms ease;
      }

      input:focus + label,
      input:not(:placeholder-shown) + label {
        top: 12px;
        transform: translateY(0);
        font-size: 11px;
        color: var(--mv-primary);
      }

      :host([state="success"]) input:focus + label,
      :host([state="success"]) input:not(:placeholder-shown) + label {
        color: var(--mv-success);
      }

      .leading {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--mv-placeholder);
        display: flex;
        align-items: center;
      }

      :host([has-leading]) input { padding-left: 40px; }
      :host([has-leading]) label { left: 40px; }

      .trailing {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--mv-placeholder);
        display: flex;
        align-items: center;
      }

      :host([has-trailing]) input { padding-right: 40px; }

      .hint {
        margin-top: 6px;
        font-size: 12px;
        color: var(--mv-placeholder);
        padding-left: 4px;
      }

      :host([state="success"]) .hint { color: var(--mv-success); }
      :host([state="error"]) .hint { color: var(--mv-destructive); }
    `,
  ];

  @property() label = '';
  @property() placeholder = ' ';
  @property() value = '';
  @property() type = 'text';
  @property() hint = '';
  @property({ reflect: true }) state: 'default' | 'success' | 'error' = 'default';
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean, reflect: true, attribute: 'has-leading' }) hasLeading = false;
  @property({ type: Boolean, reflect: true, attribute: 'has-trailing' }) hasTrailing = false;
  @property() inputmode = '';
  @property() maxlength = '';

  @query('input') inputEl!: HTMLInputElement;

  render() {
    return html`
      <div class="wrapper">
        ${this.hasLeading ? html`<span class="leading"><slot name="leading"></slot></span>` : ''}
        <input
          .type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder || ' '}
          ?disabled=${this.disabled}
          inputmode=${this.inputmode || ''}
          maxlength=${this.maxlength || ''}
          @input=${this._onInput}
          @focus=${this._onFocus}
          @blur=${this._onBlur}
        />
        <label>${this.label}</label>
        ${this.hasTrailing ? html`<span class="trailing"><slot name="trailing"></slot></span>` : ''}
      </div>
      ${this.hint ? html`<div class="hint">${this.hint}</div>` : ''}
    `;
  }

  private _onInput(e: InputEvent) {
    const target = e.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(new CustomEvent('value-changed', { detail: target.value }));
  }

  private _onFocus() {
    this.dispatchEvent(new Event('input-focus'));
  }

  private _onBlur() {
    this.dispatchEvent(new Event('input-blur'));
  }

  focus() {
    this.inputEl?.focus();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-floating-input': MvFloatingInput;
  }
}
