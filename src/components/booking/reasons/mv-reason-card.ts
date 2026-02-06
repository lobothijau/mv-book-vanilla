import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { I18nController } from '@/i18n/i18n-controller';
import { icons, reasonIconMap } from '@/utils/icons';

@customElement('mv-reason-card')
export class MvReasonCard extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .card {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
      }

      .card:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .card.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .icon-box {
        width: 40px;
        height: 40px;
        border-radius: var(--mv-radius-sm);
        background: var(--mv-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mv-muted-foreground);
        flex-shrink: 0;
      }

      .card.selected .icon-box {
        background: rgba(0, 122, 180, 0.15);
        color: var(--mv-primary);
      }

      .info { flex: 1; min-width: 0; }

      .name {
        font-size: 14px;
        font-weight: 700;
        margin-bottom: 2px;
      }

      .desc {
        font-size: 12px;
        color: var(--mv-muted-foreground);
        line-height: 1.4;
      }

      .check {
        color: var(--mv-primary);
        display: flex;
        align-items: center;
        flex-shrink: 0;
        margin-top: 2px;
      }
    `,
  ];

  @property() reasonId = '';
  @property() name = '';
  @property() description = '';
  @property() icon = '';
  @property({ type: Boolean }) selected = false;

  private i18n = new I18nController(this);

  render() {
    const iconName = reasonIconMap[this.icon];
    const iconSvg = iconName ? icons[iconName] : icons.stethoscope;

    return html`
      <div class="card ${this.selected ? 'selected' : ''}" @click=${this._toggle}>
        <div class="icon-box">${iconSvg}</div>
        <div class="info">
          <div class="name">${this.name}</div>
          <div class="desc">${this.description}</div>
        </div>
        ${this.selected ? html`<div class="check">${icons.check}</div>` : ''}
      </div>
    `;
  }

  private _toggle() {
    this.dispatchEvent(new CustomEvent('reason-toggle', { detail: this.reasonId }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-reason-card': MvReasonCard;
  }
}
