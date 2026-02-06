import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import type { ScreenType } from '@/types/booking';

const screens: ScreenType[] = ['patient', 'reasons', 'vet-selection', 'otp', 'success'];

@customElement('mv-progress-bar')
export class MvProgressBar extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .bar {
        display: flex;
        gap: 4px;
        padding: 0 4px;
      }

      .segment {
        flex: 1;
        height: 4px;
        border-radius: 2px;
        background: var(--mv-muted);
        transition: background 300ms ease;
      }

      .segment.active {
        background: var(--mv-primary);
      }

      .segment.completed {
        background: var(--mv-primary);
      }
    `,
  ];

  private store = new StoreController(this);

  render() {
    const currentIndex = screens.indexOf(this.store.state.currentScreen);
    return html`
      <div class="bar">
        ${screens.map(
          (_, i) =>
            html`<div class="segment ${i <= currentIndex ? 'active' : ''}"></div>`
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-progress-bar': MvProgressBar;
  }
}
