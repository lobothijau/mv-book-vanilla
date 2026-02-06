import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { I18nController, i18nService } from '@/i18n/i18n-controller';

@customElement('mv-language-switcher')
export class MvLanguageSwitcher extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: inline-flex; }

      .switcher {
        display: flex;
        background: var(--mv-muted);
        border-radius: 20px;
        padding: 2px;
        gap: 0;
      }

      button {
        border: none;
        background: transparent;
        padding: 4px 12px;
        border-radius: 18px;
        font-family: var(--mv-font);
        font-size: 12px;
        font-weight: 600;
        color: var(--mv-muted-foreground);
        cursor: pointer;
        transition: all 200ms ease;
      }

      button.active {
        background: var(--mv-surface);
        color: var(--mv-primary);
        box-shadow: var(--mv-shadow-sm);
      }
    `,
  ];

  private i18n = new I18nController(this);

  render() {
    return html`
      <div class="switcher">
        <button
          class=${this.i18n.locale === 'en' ? 'active' : ''}
          @click=${() => i18nService.setLocale('en')}
        >EN</button>
        <button
          class=${this.i18n.locale === 'id' ? 'active' : ''}
          @click=${() => i18nService.setLocale('id')}
        >ID</button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-language-switcher': MvLanguageSwitcher;
  }
}
