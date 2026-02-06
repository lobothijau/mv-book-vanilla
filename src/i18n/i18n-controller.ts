import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { en, type TranslationKeys } from './en';
import { id } from './id';

export type Locale = 'en' | 'id';

const translations: Record<Locale, TranslationKeys> = { en, id };

class I18nService extends EventTarget {
  private _locale: Locale = 'en';

  get locale(): Locale {
    return this._locale;
  }

  get t(): TranslationKeys {
    return translations[this._locale];
  }

  setLocale(locale: Locale) {
    this._locale = locale;
    this.dispatchEvent(new Event('locale-change'));
  }

  toggle() {
    this.setLocale(this._locale === 'en' ? 'id' : 'en');
  }
}

export const i18nService = new I18nService();

export class I18nController implements ReactiveController {
  host: ReactiveControllerHost;
  private _handler = () => this.host.requestUpdate();

  constructor(host: ReactiveControllerHost) {
    this.host = host;
    host.addController(this);
  }

  get t(): TranslationKeys {
    return i18nService.t;
  }

  get locale(): Locale {
    return i18nService.locale;
  }

  hostConnected() {
    i18nService.addEventListener('locale-change', this._handler);
  }

  hostDisconnected() {
    i18nService.removeEventListener('locale-change', this._handler);
  }
}
