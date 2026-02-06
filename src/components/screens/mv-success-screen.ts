import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { bookingStore } from '@/store/booking-store';
import { clinics } from '@/data/clinics';
import { vets } from '@/data/vets';
import { reasons } from '@/data/reasons';
import { getTimeSlotsForVet } from '@/data/timeslots';
import { speciesOptions } from '@/data/species';
import { format } from 'date-fns';
import { icons } from '@/utils/icons';

import '@/components/ui/mv-button';

@customElement('mv-success-screen')
export class MvSuccessScreen extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .hero {
        text-align: center;
        margin-bottom: 24px;
      }

      .check-icon {
        width: 64px;
        height: 64px;
        background: var(--mv-success-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 16px;
        color: var(--mv-success);
      }

      .check-icon svg { width: 32px; height: 32px; }

      .title {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 14px;
        color: var(--mv-muted-foreground);
      }

      .card {
        background: var(--mv-surface);
        border: 1px solid var(--mv-border-light);
        border-radius: var(--mv-radius-xl);
        padding: 20px;
        margin-bottom: 24px;
      }

      .row {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        border-bottom: 1px solid var(--mv-border-light);
      }

      .row:last-child { border-bottom: none; }

      .row-label {
        font-size: 13px;
        color: var(--mv-muted-foreground);
        font-weight: 600;
      }

      .row-value {
        font-size: 13px;
        font-weight: 700;
        text-align: right;
        max-width: 60%;
      }

      .reasons-list {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        justify-content: flex-end;
      }

      .reason-badge {
        font-size: 11px;
        background: var(--mv-primary-light);
        color: var(--mv-primary);
        padding: 2px 8px;
        border-radius: 10px;
        font-weight: 600;
      }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const s = this.store.state;

    const clinic = clinics.find((c) => c.id === s.selectedClinicId);
    const vet = vets.find((v) => v.id === s.selectedVetId);
    const selectedReasons = reasons.filter((r) => s.selectedReasons.includes(r.id));
    const timeSlot = s.selectedVetId
      ? getTimeSlotsForVet(s.selectedVetId, s.selectedDate).find((sl) => sl.id === s.selectedTimeSlotId)
      : null;

    // Localized reason names
    const reasonI18n: Record<string, string> = {
      vaccination: t.reasons.vaccination,
      checkup: t.reasons.checkup,
      grooming: t.reasons.groomingName,
      dental: t.reasons.dentalCare,
      'skin-issue': t.reasons.skinIssues,
      digestive: t.reasons.digestive,
      injury: t.reasons.injury,
      surgery: t.reasons.surgeryConsult,
      neutering: t.reasons.spayNeuter,
      deworming: t.reasons.deworming,
      'flea-tick': t.reasons.fleaTick,
      'eye-issue': t.reasons.eyeProblems,
    };

    // Pet info
    let petName = '';
    if (s.isExistingUser && s.existingUser) {
      const pet = s.existingUser.pets.find((p) => p.id === s.selectedPetId);
      if (pet) {
        const emoji = speciesOptions.find((sp) => sp.id === pet.species)?.emoji ?? '';
        petName = `${emoji} ${pet.name}`;
      }
    } else {
      const emoji = speciesOptions.find((sp) => sp.id === s.newPetSpecies)?.emoji ?? '';
      petName = `${emoji} ${s.newPetName}`;
    }

    const subtitleText = t.success.subtitle.replace('{phone}', s.phone);

    return html`
      <div class="hero">
        <div class="check-icon">${icons.checkCircle}</div>
        <div class="title">${t.success.title}</div>
        <div class="subtitle">${subtitleText}</div>
      </div>

      <div class="card">
        <div class="row">
          <span class="row-label">${t.success.pet}</span>
          <span class="row-value">${petName}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.veterinarian}</span>
          <span class="row-value">${vet?.name ?? ''}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.location}</span>
          <span class="row-value">${clinic?.name ?? ''}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.date}</span>
          <span class="row-value">${format(s.selectedDate, 'EEEE, MMMM d, yyyy')}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.time}</span>
          <span class="row-value">${timeSlot ? `${timeSlot.startTime} - ${timeSlot.endTime}` : ''}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.reasonsForVisit}</span>
          <div class="reasons-list">
            ${selectedReasons.map(
              (r) => html`<span class="reason-badge">${reasonI18n[r.id] ?? r.name}</span>`
            )}
          </div>
        </div>
      </div>

      <mv-button size="lg" @click=${this._bookAnother}>
        ${t.success.bookAnother}
      </mv-button>
    `;
  }

  private _bookAnother() {
    bookingStore.reset();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-success-screen': MvSuccessScreen;
  }
}
