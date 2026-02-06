import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { bookingStore } from '@/store/booking-store';
import { icons } from '@/utils/icons';

import '@/components/ui/mv-button';
import '@/components/booking/patient/mv-phone-field';
import '@/components/booking/patient/mv-otp-field';
import '@/components/booking/patient/mv-species-selector';
import '@/components/booking/patient/mv-pet-name-field';
import '@/components/booking/patient/mv-pet-selector';

@customElement('mv-patient-screen')
export class MvPatientScreen extends LitElement {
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
        opacity: 0;
        transform: translateY(16px);
        animation: waterfallIn 300ms ease-out forwards;
      }

      .section:nth-child(1) { animation-delay: 0ms; }
      .section:nth-child(2) { animation-delay: 100ms; }
      .section:nth-child(3) { animation-delay: 200ms; }
      .section:nth-child(4) { animation-delay: 300ms; }
      .section:nth-child(5) { animation-delay: 400ms; }

      @keyframes waterfallIn {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .footer {
        margin-top: 24px;
      }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const s = this.store.state;
    const showOtp = s.isExistingUser === true;
    const showPetSelector = showOtp && s.otp.length === 6;
    const showSpecies = s.isExistingUser === false;
    const showPetName = showSpecies && s.newPetSpecies !== null;

    return html`
      <div class="section">
        <div class="title">${t.patient.title}</div>
        <div class="subtitle">${t.patient.subtitle}</div>
      </div>

      <div class="section">
        <mv-phone-field></mv-phone-field>
      </div>

      ${showOtp ? html`
        <div class="section">
          <mv-otp-field
            label=${t.otp.enterCode}
            .value=${s.otp}
            successMessage=${s.otp.length === 6 ? t.otp.verified : ''}
            hint=${t.otp.codeSentGeneric}
            .showResend=${true}
            resendText=${t.otp.resend}
            resendAction=${t.otp.resendAction}
            @otp-changed=${(e: CustomEvent) => bookingStore.setOtp(e.detail)}
          ></mv-otp-field>
        </div>
      ` : ''}

      ${showPetSelector ? html`
        <div class="section">
          <mv-pet-selector></mv-pet-selector>
        </div>
      ` : ''}

      ${showSpecies ? html`
        <div class="section">
          <mv-species-selector></mv-species-selector>
        </div>
      ` : ''}

      ${showPetName ? html`
        <div class="section">
          <mv-pet-name-field></mv-pet-name-field>
        </div>
      ` : ''}

      <div class="footer">
        <mv-button
          size="lg"
          ?disabled=${!bookingStore.canProceedFromPatient}
          @click=${() => bookingStore.goToNextScreen()}
        >
          ${t.common.continue} ${icons.arrowRight}
        </mv-button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-patient-screen': MvPatientScreen;
  }
}
