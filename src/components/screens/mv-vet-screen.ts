import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { bookingStore } from '@/store/booking-store';
import { getVetsByClinic } from '@/data/vets';
import { getTimeSlotsForVet } from '@/data/timeslots';
import { icons } from '@/utils/icons';

import '@/components/ui/mv-button';
import '@/components/booking/vet/mv-clinic-select';
import '@/components/booking/vet/mv-date-picker';
import '@/components/booking/vet/mv-vet-card';
import '@/components/booking/vet/mv-time-slot';

@customElement('mv-vet-screen')
export class MvVetScreen extends LitElement {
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
        margin-bottom: 20px;
      }

      .section {
        margin-bottom: 20px;
      }

      .section-label {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .section-label svg { width: 18px; height: 18px; color: var(--mv-primary); }

      .vets-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .time-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .footer {
        display: flex;
        gap: 8px;
        margin-top: 24px;
      }

      .footer .back { flex: 0 0 auto; }
      .footer .next { flex: 1; }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const s = this.store.state;
    const clinicId = s.selectedClinicId;
    const vetsList = clinicId ? getVetsByClinic(clinicId) : [];
    const selectedVetId = s.selectedVetId;
    const isConfirmStep = s.isExistingUser;
    const buttonText = isConfirmStep ? t.common.confirmBooking : t.common.continue;

    return html`
      <div class="title">${t.vet.title}</div>
      <div class="subtitle">${t.vet.subtitle}</div>

      <div class="section">
        <mv-clinic-select></mv-clinic-select>
      </div>

      ${clinicId ? html`
        <div class="section">
          <mv-date-picker></mv-date-picker>
        </div>

        <div class="section">
          <div class="section-label">${icons.stethoscope} ${t.vet.availableVets}</div>
          <div class="vets-list">
            ${vetsList.map((vet) => {
              const slots = getTimeSlotsForVet(vet.id, s.selectedDate);
              const available = slots.filter((sl) => sl.isAvailable).length;
              return html`
                <mv-vet-card
                  vetId=${vet.id}
                  name=${vet.name}
                  avatar=${vet.avatar}
                  specializations=${vet.specializations.join(', ')}
                  .availableSlots=${available}
                  ?selected=${selectedVetId === vet.id}
                  @vet-selected=${(e: CustomEvent) => bookingStore.setSelectedVetId(e.detail)}
                ></mv-vet-card>
              `;
            })}
          </div>
        </div>

        ${selectedVetId ? html`
          <div class="section">
            <div class="section-label">${icons.clock} ${t.vet.selectTime}</div>
            <div class="time-grid">
              ${getTimeSlotsForVet(selectedVetId, s.selectedDate).map(
                (slot) => html`
                  <mv-time-slot
                    slotId=${slot.id}
                    time=${slot.startTime}
                    ?available=${slot.isAvailable}
                    ?selected=${s.selectedTimeSlotId === slot.id}
                    @slot-selected=${(e: CustomEvent) => bookingStore.setSelectedTimeSlotId(e.detail)}
                  ></mv-time-slot>
                `
              )}
            </div>
          </div>
        ` : ''}
      ` : ''}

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
            ?disabled=${!bookingStore.canProceedFromVetSelection}
            @click=${() => bookingStore.goToNextScreen()}
          >
            ${buttonText} ${icons.arrowRight}
          </mv-button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-vet-screen': MvVetScreen;
  }
}
