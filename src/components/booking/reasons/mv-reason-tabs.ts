import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { I18nController } from '@/i18n/i18n-controller';
import { reasonCategories } from '@/data/reasons';

@customElement('mv-reason-tabs')
export class MvReasonTabs extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .tabs {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        -ms-overflow-style: none;
        scrollbar-width: none;
        padding: 2px 0;
      }

      .tabs::-webkit-scrollbar { display: none; }

      .tab {
        white-space: nowrap;
        padding: 6px 14px;
        border-radius: 20px;
        border: none;
        font-family: var(--mv-font);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 200ms ease;
        background: var(--mv-muted);
        color: var(--mv-muted-foreground);
      }

      .tab:hover {
        background: var(--mv-accent);
      }

      .tab.active {
        background: var(--mv-primary);
        color: white;
      }
    `,
  ];

  @property() activeCategory = 'All';

  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t.reasons;
    const categoryNames: Record<string, string> = {
      'All': t.all,
      'Preventive Care': t.preventiveCare,
      'Medical': t.medical,
      'Grooming': t.grooming,
      'Dental': t.dental,
      'Surgery': t.surgery,
      'Emergency': t.emergency,
    };

    return html`
      <div class="tabs">
        ${reasonCategories.map(
          (cat) => html`
            <button
              class="tab ${this.activeCategory === cat ? 'active' : ''}"
              @click=${() => this._select(cat)}
            >${categoryNames[cat] ?? cat}</button>
          `
        )}
      </div>
    `;
  }

  private _select(category: string) {
    this.activeCategory = category;
    this.dispatchEvent(new CustomEvent('category-changed', { detail: category }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-reason-tabs': MvReasonTabs;
  }
}
