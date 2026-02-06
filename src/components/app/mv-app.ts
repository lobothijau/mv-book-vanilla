import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';

import './mv-progress-bar';
import './mv-language-switcher';
import '@/components/screens/mv-patient-screen';
import '@/components/screens/mv-reasons-screen';
import '@/components/screens/mv-vet-screen';
import '@/components/screens/mv-otp-screen';
import '@/components/screens/mv-success-screen';

@customElement('mv-app')
export class MvApp extends LitElement {
  static styles = [
    theme,
    css`
      :host {
        display: block;
        width: 100%;
        max-width: 480px;
        min-height: 100dvh;
        background: var(--mv-background);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px 12px;
        position: sticky;
        top: 0;
        background: var(--mv-background);
        z-index: 10;
      }

      .brand {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 20px;
        font-weight: 800;
        color: var(--mv-primary);
      }

      .brand-icon {
        width: 28px;
        height: 28px;
        background: var(--mv-primary);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 16px;
      }

      .progress-wrapper {
        padding: 0 20px 16px;
      }

      .screen-container {
        padding: 0 20px 24px;
        position: relative;
      }

      .screen {
        animation: fadeSlideIn 250ms ease-out;
      }

      @keyframes fadeSlideIn {
        from {
          opacity: 0;
          transform: translateX(20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const screen = this.store.state.currentScreen;
    return html`
      <div class="header">
        <div class="brand">
          <div class="brand-icon">M</div>
          ${this.i18n.t.app.brand}
        </div>
        <mv-language-switcher></mv-language-switcher>
      </div>

      <div class="progress-wrapper">
        <mv-progress-bar></mv-progress-bar>
      </div>

      <div class="screen-container">
        <div class="screen" .key=${screen}>
          ${this._renderScreen()}
        </div>
      </div>
    `;
  }

  private _renderScreen() {
    switch (this.store.state.currentScreen) {
      case 'patient':
        return html`<mv-patient-screen></mv-patient-screen>`;
      case 'reasons':
        return html`<mv-reasons-screen></mv-reasons-screen>`;
      case 'vet-selection':
        return html`<mv-vet-screen></mv-vet-screen>`;
      case 'otp':
        return html`<mv-otp-screen></mv-otp-screen>`;
      case 'success':
        return html`<mv-success-screen></mv-success-screen>`;
    }
  }

  updated(changedProperties: Map<string, unknown>) {
    super.updated(changedProperties);
    // Re-trigger animation on screen change by re-adding the element
    const screenEl = this.shadowRoot?.querySelector('.screen');
    if (screenEl) {
      screenEl.animate(
        [
          { opacity: 0, transform: 'translateX(20px)' },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration: 250, easing: 'ease-out' }
      );
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-app': MvApp;
  }
}
