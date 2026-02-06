import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { bookingStore } from '@/store/booking-store';
import { icons } from '@/utils/icons';

import '@/components/ui/mv-button';
import '@/components/booking/patient/mv-otp-field';

@customElement('mv-otp-screen')
export class MvOtpScreen extends LitElement {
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
        margin-bottom: 24px;
      }

      .phone-display {
        font-weight: 700;
        color: var(--mv-foreground);
      }

      .otp-section {
        margin-bottom: 24px;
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

    return html`
      <div class="title">${t.otp.verifyTitle}</div>
      <div class="subtitle">
        ${t.otp.verifySubtitle}
        <span class="phone-display">${s.phone}</span>
      </div>

      <div class="otp-section">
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
            ?disabled=${!bookingStore.canProceedFromOtp}
            @click=${() => bookingStore.goToNextScreen()}
          >
            ${t.common.confirmBooking} ${icons.arrowRight}
          </mv-button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-otp-screen': MvOtpScreen;
  }
}
