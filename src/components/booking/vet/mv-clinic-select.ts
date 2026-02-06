import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { clinics } from '@/data/clinics';
import { getCurrentPosition, findNearestClinic } from '@/utils/geolocation';
import { icons } from '@/utils/icons';

@customElement('mv-clinic-select')
export class MvClinicSelect extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .label {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .label svg { width: 18px; height: 18px; color: var(--mv-primary); }

      .finding {
        font-size: 12px;
        color: var(--mv-primary);
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .finding svg { width: 14px; height: 14px; animation: spin 1s linear infinite; }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .nearest-badge {
        font-size: 11px;
        color: var(--mv-primary);
        background: var(--mv-primary-light);
        padding: 2px 8px;
        border-radius: 10px;
        font-weight: 600;
        margin-left: auto;
      }

      .clinics {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .clinic {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
      }

      .clinic:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .clinic.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .pin {
        width: 36px;
        height: 36px;
        border-radius: var(--mv-radius-sm);
        background: var(--mv-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mv-muted-foreground);
        flex-shrink: 0;
      }

      .clinic.selected .pin {
        background: rgba(0, 122, 180, 0.15);
        color: var(--mv-primary);
      }

      .pin svg { width: 18px; height: 18px; }

      .clinic-info { flex: 1; min-width: 0; }

      .clinic-name {
        font-size: 14px;
        font-weight: 700;
      }

      .clinic-address {
        font-size: 12px;
        color: var(--mv-muted-foreground);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .check {
        color: var(--mv-primary);
        display: flex;
      }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  @state() private _finding = false;
  @state() private _nearestId: string | null = null;

  connectedCallback() {
    super.connectedCallback();
    if (!this.store.state.selectedClinicId) {
      this._autoSelectNearest();
    }
  }

  render() {
    const t = this.i18n.t.vet;
    const selectedId = this.store.state.selectedClinicId;

    return html`
      <div class="label">${icons.mapPin} ${t.selectClinic}</div>
      ${this._finding ? html`<div class="finding">${icons.loader} ${t.findingNearest}</div>` : ''}
      <div class="clinics">
        ${clinics.map(
          (clinic) => html`
            <div
              class="clinic ${selectedId === clinic.id ? 'selected' : ''}"
              @click=${() => this.store.store.setSelectedClinicId(clinic.id)}
            >
              <div class="pin">${icons.mapPin}</div>
              <div class="clinic-info">
                <div class="clinic-name">${clinic.name}</div>
                <div class="clinic-address">${clinic.address}</div>
              </div>
              ${this._nearestId === clinic.id
                ? html`<span class="nearest-badge">${t.nearestToYou}</span>`
                : ''}
              ${selectedId === clinic.id
                ? html`<span class="check">${icons.check}</span>`
                : ''}
            </div>
          `
        )}
      </div>
    `;
  }

  private async _autoSelectNearest() {
    this._finding = true;
    try {
      const coords = await getCurrentPosition();
      const nearest = findNearestClinic(coords, clinics);
      if (nearest) {
        this._nearestId = nearest.id;
        this.store.store.setSelectedClinicId(nearest.id);
      }
    } catch {
      // Default to first clinic if geolocation fails
      this.store.store.setSelectedClinicId(clinics[0].id);
    } finally {
      this._finding = false;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-clinic-select': MvClinicSelect;
  }
}
