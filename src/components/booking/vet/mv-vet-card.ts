import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { I18nController } from '@/i18n/i18n-controller';
import { icons } from '@/utils/icons';

@customElement('mv-vet-card')
export class MvVetCard extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .card {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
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

      .avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        object-fit: cover;
        flex-shrink: 0;
      }

      .info { flex: 1; min-width: 0; }

      .name {
        font-size: 14px;
        font-weight: 700;
      }

      .spec {
        font-size: 12px;
        color: var(--mv-muted-foreground);
      }

      .slots {
        font-size: 11px;
        color: var(--mv-primary);
        font-weight: 600;
        margin-top: 2px;
      }

      .check {
        color: var(--mv-primary);
        display: flex;
      }
    `,
  ];

  @property() vetId = '';
  @property() name = '';
  @property() avatar = '';
  @property() specializations = '';
  @property({ type: Number }) availableSlots = 0;
  @property({ type: Boolean }) selected = false;

  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const slotsText = t.common.slotsAvailable.replace('{count}', String(this.availableSlots));

    return html`
      <div class="card ${this.selected ? 'selected' : ''}" @click=${this._select}>
        <img class="avatar" src=${this.avatar} alt=${this.name} />
        <div class="info">
          <div class="name">${this.name}</div>
          <div class="spec">${this.specializations || t.vet.generalPractitioner}</div>
          <div class="slots">${slotsText}</div>
        </div>
        ${this.selected ? html`<span class="check">${icons.checkCircle}</span>` : ''}
      </div>
    `;
  }

  private _select() {
    this.dispatchEvent(new CustomEvent('vet-selected', { detail: this.vetId }));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-vet-card': MvVetCard;
  }
}
