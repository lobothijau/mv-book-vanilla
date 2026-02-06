import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { I18nController } from '@/i18n/i18n-controller';
import { icons } from '@/utils/icons';

@customElement('mv-reason-search')
export class MvReasonSearch extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .search-wrapper {
        position: relative;
        display: flex;
        align-items: center;
      }

      .search-icon {
        position: absolute;
        left: 12px;
        color: var(--mv-placeholder);
        display: flex;
      }

      input {
        width: 100%;
        padding: 12px 12px 12px 40px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        font-family: var(--mv-font);
        font-size: 14px;
        background: var(--mv-surface);
        color: var(--mv-foreground);
        outline: none;
        transition: border-color 200ms ease;
      }

      input::placeholder { color: var(--mv-placeholder); }

      input:focus {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      .clear {
        position: absolute;
        right: 8px;
        background: none;
        border: none;
        cursor: pointer;
        color: var(--mv-placeholder);
        display: flex;
        padding: 4px;
      }

      .clear svg { width: 16px; height: 16px; }
    `,
  ];

  @property() value = '';

  private i18n = new I18nController(this);

  render() {
    return html`
      <div class="search-wrapper">
        <span class="search-icon">${icons.search}</span>
        <input
          type="text"
          placeholder=${this.i18n.t.reasons.searchPlaceholder}
          .value=${this.value}
          @input=${this._onInput}
        />
        ${this.value
          ? html`<button class="clear" @click=${this._clear}>${icons.x}</button>`
          : ''}
      </div>
    `;
  }

  private _onInput(e: InputEvent) {
    const val = (e.target as HTMLInputElement).value;
    this.value = val;
    this.dispatchEvent(new CustomEvent('search-changed', { detail: val }));
  }

  private _clear() {
    this.value = '';
    this.dispatchEvent(new CustomEvent('search-changed', { detail: '' }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-reason-search': MvReasonSearch;
  }
}
