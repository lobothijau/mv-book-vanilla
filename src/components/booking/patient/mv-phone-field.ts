import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { findUserByPhone } from '@/data/users';
import { icons } from '@/utils/icons';
import '@/components/ui/mv-floating-input';

@customElement('mv-phone-field')
export class MvPhoneField extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }
      .icon { color: var(--mv-placeholder); display: flex; }
      .check { color: var(--mv-success); display: flex; }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const s = this.store.state;
    const isVerified = s.phone.length >= 10 && s.isExistingUser !== null;
    const state = isVerified ? 'success' : 'default';
    const hint = isVerified
      ? (s.isExistingUser ? `Welcome back, ${s.existingUser?.name}!` : this.i18n.t.patient.phoneHint)
      : this.i18n.t.patient.phoneHint;

    return html`
      <mv-floating-input
        label=${this.i18n.t.patient.phoneLabel}
        placeholder=${this.i18n.t.patient.phonePlaceholder}
        .value=${s.phone}
        type="tel"
        inputmode="numeric"
        state=${state}
        hint=${hint}
        has-leading
        ?has-trailing=${isVerified}
        @value-changed=${this._onPhoneChange}
      >
        <span slot="leading" class="icon">${icons.phone}</span>
        ${isVerified ? html`<span slot="trailing" class="check">${icons.checkCircle}</span>` : ''}
      </mv-floating-input>
    `;
  }

  private _onPhoneChange(e: CustomEvent) {
    const phone = e.detail as string;
    this.store.store.setPhone(phone);

    if (phone.length >= 10) {
      const user = findUserByPhone(phone);
      if (user) {
        this.store.store.setIsExistingUser(true);
        this.store.store.setExistingUser(user);
      } else {
        this.store.store.setIsExistingUser(false);
        this.store.store.setExistingUser(null);
      }
    } else {
      this.store.store.setIsExistingUser(null);
      this.store.store.setExistingUser(null);
      this.store.store.setOtp('');
      this.store.store.setSelectedPetId(null);
      this.store.store.setNewPetSpecies(null);
      this.store.store.setNewPetName('');
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-phone-field': MvPhoneField;
  }
}
