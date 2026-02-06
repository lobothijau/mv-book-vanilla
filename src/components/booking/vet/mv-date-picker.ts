import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { getAvailableDates } from '@/data/timeslots';
import { format, isToday, isTomorrow, isSameDay } from 'date-fns';
import { icons } from '@/utils/icons';

@customElement('mv-date-picker')
export class MvDatePicker extends LitElement {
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

      .dates {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        -ms-overflow-style: none;
        scrollbar-width: none;
        padding: 2px 0;
      }

      .dates::-webkit-scrollbar { display: none; }

      .date-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 8px 12px;
        min-width: 64px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
        font-family: var(--mv-font);
      }

      .date-btn:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .date-btn.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary);
        color: white;
      }

      .date-day {
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        color: var(--mv-muted-foreground);
      }

      .date-btn.selected .date-day { color: rgba(255,255,255,0.8); }

      .date-num {
        font-size: 18px;
        font-weight: 800;
      }

      .date-label {
        font-size: 10px;
        color: var(--mv-muted-foreground);
        font-weight: 600;
      }

      .date-btn.selected .date-label { color: rgba(255,255,255,0.8); }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const dates = getAvailableDates();
    const selected = this.store.state.selectedDate;

    return html`
      <div class="label">${icons.calendar} ${t.vet.selectDate}</div>
      <div class="dates">
        ${dates.map((date) => {
          const isSel = isSameDay(date, selected);
          let label = format(date, 'MMM');
          if (isToday(date)) label = t.common.today;
          else if (isTomorrow(date)) label = t.common.tomorrow;

          return html`
            <button
              class="date-btn ${isSel ? 'selected' : ''}"
              @click=${() => this.store.store.setSelectedDate(date)}
            >
              <span class="date-day">${format(date, 'EEE')}</span>
              <span class="date-num">${format(date, 'd')}</span>
              <span class="date-label">${label}</span>
            </button>
          `;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-date-picker': MvDatePicker;
  }
}
