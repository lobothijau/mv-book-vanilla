import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { bookingStore } from '@/store/booking-store';
import { reasons } from '@/data/reasons';
import { icons } from '@/utils/icons';

import '@/components/ui/mv-button';
import '@/components/booking/reasons/mv-reason-search';
import '@/components/booking/reasons/mv-reason-tabs';
import '@/components/booking/reasons/mv-reason-card';

@customElement('mv-reasons-screen')
export class MvReasonsScreen extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .title {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 14px;
        color: var(--mv-muted-foreground);
        margin-bottom: 16px;
      }

      .search-section { margin-bottom: 12px; }
      .tabs-section { margin-bottom: 16px; }

      .reasons-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 16px;
      }

      .no-results {
        text-align: center;
        padding: 32px 0;
        color: var(--mv-placeholder);
        font-size: 14px;
      }

      .selected-count {
        text-align: center;
        font-size: 13px;
        color: var(--mv-primary);
        font-weight: 600;
        margin-bottom: 16px;
      }

      .footer {
        display: flex;
        gap: 8px;
      }

      .footer .back { flex: 0 0 auto; }
      .footer .next { flex: 1; }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  @state() private _search = '';
  @state() private _category = 'All';

  render() {
    const t = this.i18n.t;
    const s = this.store.state;

    // Localized reason names/descriptions
    const reasonI18n: Record<string, { name: string; desc: string }> = {
      vaccination: { name: t.reasons.vaccination, desc: t.reasons.vaccinationDesc },
      checkup: { name: t.reasons.checkup, desc: t.reasons.checkupDesc },
      grooming: { name: t.reasons.groomingName, desc: t.reasons.groomingDesc },
      dental: { name: t.reasons.dentalCare, desc: t.reasons.dentalCareDesc },
      'skin-issue': { name: t.reasons.skinIssues, desc: t.reasons.skinIssuesDesc },
      digestive: { name: t.reasons.digestive, desc: t.reasons.digestiveDesc },
      injury: { name: t.reasons.injury, desc: t.reasons.injuryDesc },
      surgery: { name: t.reasons.surgeryConsult, desc: t.reasons.surgeryConsultDesc },
      neutering: { name: t.reasons.spayNeuter, desc: t.reasons.spayNeuterDesc },
      deworming: { name: t.reasons.deworming, desc: t.reasons.dewormingDesc },
      'flea-tick': { name: t.reasons.fleaTick, desc: t.reasons.fleaTickDesc },
      'eye-issue': { name: t.reasons.eyeProblems, desc: t.reasons.eyeProblemsDesc },
    };

    let filtered = reasons;
    if (this._category !== 'All') {
      filtered = filtered.filter((r) => r.category === this._category);
    }
    if (this._search) {
      const q = this._search.toLowerCase();
      filtered = filtered.filter((r) => {
        const localized = reasonI18n[r.id];
        return (
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          localized?.name.toLowerCase().includes(q) ||
          localized?.desc.toLowerCase().includes(q)
        );
      });
    }

    const count = s.selectedReasons.length;
    const countText = count > 1
      ? t.common.reasonsSelectedPlural.replace('{count}', String(count))
      : t.common.reasonsSelected.replace('{count}', String(count));

    return html`
      <div class="title">${t.reasons.title}</div>
      <div class="subtitle">${t.reasons.subtitle}</div>

      <div class="search-section">
        <mv-reason-search
          .value=${this._search}
          @search-changed=${(e: CustomEvent) => { this._search = e.detail; }}
        ></mv-reason-search>
      </div>

      <div class="tabs-section">
        <mv-reason-tabs
          .activeCategory=${this._category}
          @category-changed=${(e: CustomEvent) => { this._category = e.detail; }}
        ></mv-reason-tabs>
      </div>

      ${filtered.length === 0
        ? html`<div class="no-results">${t.reasons.noResults}</div>`
        : html`
          <div class="reasons-list">
            ${filtered.map((r) => {
              const localized = reasonI18n[r.id];
              return html`
                <mv-reason-card
                  reasonId=${r.id}
                  name=${localized?.name ?? r.name}
                  description=${localized?.desc ?? r.description}
                  icon=${r.icon}
                  ?selected=${s.selectedReasons.includes(r.id)}
                  @reason-toggle=${(e: CustomEvent) => bookingStore.toggleReason(e.detail)}
                ></mv-reason-card>
              `;
            })}
          </div>
        `}

      ${count > 0 ? html`<div class="selected-count">${countText}</div>` : ''}

      <div class="footer">
        <div class="back">
          <mv-button variant="outline" @click=${() => bookingStore.goToPreviousScreen()}>
            ${icons.arrowLeft}
            ${t.common.back}
          </mv-button>
        </div>
        <div class="next">
          <mv-button
            size="lg"
            ?disabled=${!bookingStore.canProceedFromReasons}
            @click=${() => bookingStore.goToNextScreen()}
          >
            ${t.common.continue} ${icons.arrowRight}
          </mv-button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-reasons-screen': MvReasonsScreen;
  }
}
