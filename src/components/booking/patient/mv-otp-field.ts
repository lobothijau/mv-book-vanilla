import { LitElement, html, css } from 'lit';
import { customElement, property, state, queryAll } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { icons } from '@/utils/icons';

@customElement('mv-otp-field')
export class MvOtpField extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .label {
        font-size: 13px;
        font-weight: 600;
        color: var(--mv-muted-foreground);
        margin-bottom: 8px;
      }

      .otp-row {
        display: flex;
        gap: 8px;
      }

      .otp-input {
        width: 44px;
        height: 48px;
        text-align: center;
        font-size: 20px;
        font-weight: 700;
        font-family: var(--mv-font);
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        color: var(--mv-foreground);
        outline: none;
        transition: border-color 200ms ease, box-shadow 200ms ease;
      }

      .otp-input:focus {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      .otp-input.filled {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .success-msg {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        font-size: 12px;
        color: var(--mv-success);
        font-weight: 600;
      }

      .success-msg svg {
        width: 16px;
        height: 16px;
      }

      .hint {
        margin-top: 8px;
        font-size: 12px;
        color: var(--mv-placeholder);
      }

      .hint a {
        color: var(--mv-primary);
        text-decoration: none;
        font-weight: 600;
        cursor: pointer;
      }
    `,
  ];

  @property() label = '';
  @property() hint = '';
  @property() value = '';
  @property() successMessage = '';
  @property({ type: Boolean }) showResend = false;
  @property() resendText = '';
  @property() resendAction = '';

  @queryAll('.otp-input') inputs!: NodeListOf<HTMLInputElement>;

  render() {
    const digits = Array.from({ length: 6 }, (_, i) => this.value[i] || '');
    const verified = this.value.length === 6;

    return html`
      ${this.label ? html`<div class="label">${this.label}</div>` : ''}
      <div class="otp-row">
        ${digits.map(
          (digit, i) => html`
            <input
              class="otp-input ${digit ? 'filled' : ''}"
              type="text"
              inputmode="numeric"
              maxlength="1"
              .value=${digit}
              @input=${(e: InputEvent) => this._onDigitInput(e, i)}
              @keydown=${(e: KeyboardEvent) => this._onKeydown(e, i)}
              @paste=${this._onPaste}
            />
          `
        )}
      </div>
      ${verified && this.successMessage
        ? html`<div class="success-msg">${icons.checkCircle} ${this.successMessage}</div>`
        : ''}
      ${!verified && this.hint ? html`<div class="hint">${this.hint}</div>` : ''}
      ${!verified && this.showResend
        ? html`<div class="hint">${this.resendText} <a @click=${this._resend}>${this.resendAction}</a></div>`
        : ''}
    `;
  }

  private _onDigitInput(e: InputEvent, index: number) {
    const input = e.target as HTMLInputElement;
    const val = input.value.replace(/\D/g, '');
    if (!val) return;

    const newDigits = this.value.padEnd(6, ' ').split('');
    newDigits[index] = val[0];
    const newValue = newDigits.join('').replace(/ /g, '').slice(0, 6);
    this._emit(newValue);

    // Auto-focus next
    if (index < 5) {
      const inputs = this.inputs;
      inputs[index + 1]?.focus();
    }
  }

  private _onKeydown(e: KeyboardEvent, index: number) {
    if (e.key === 'Backspace') {
      const newDigits = this.value.padEnd(6, ' ').split('');
      if (newDigits[index]?.trim()) {
        newDigits[index] = ' ';
      } else if (index > 0) {
        newDigits[index - 1] = ' ';
        this.inputs[index - 1]?.focus();
      }
      this._emit(newDigits.join('').replace(/ /g, ''));
      e.preventDefault();
    }
  }

  private _onPaste(e: ClipboardEvent) {
    e.preventDefault();
    const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (pasted) {
      this._emit(pasted);
      const idx = Math.min(pasted.length, 5);
      this.updateComplete.then(() => this.inputs[idx]?.focus());
    }
  }

  private _emit(value: string) {
    this.dispatchEvent(new CustomEvent('otp-changed', { detail: value }));
  }

  private _resend() {
    this.dispatchEvent(new Event('otp-resend'));
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-otp-field': MvOtpField;
  }
}
