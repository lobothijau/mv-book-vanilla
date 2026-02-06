import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { speciesOptions } from '@/data/species';
import type { Species } from '@/types/booking';

@customElement('mv-species-selector')
export class MvSpeciesSelector extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }

      .title {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 13px;
        color: var(--mv-muted-foreground);
        margin-bottom: 12px;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }

      .species-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 10px 4px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
        font-family: var(--mv-font);
      }

      .species-btn:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .species-btn.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      .emoji { font-size: 24px; line-height: 1; }

      .name {
        font-size: 11px;
        font-weight: 600;
        color: var(--mv-muted-foreground);
      }

      .species-btn.selected .name {
        color: var(--mv-primary);
      }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const selected = this.store.state.newPetSpecies;
    const speciesNames: Record<string, string> = {
      cat: t.species.cat, dog: t.species.dog, goat: t.species.goat,
      bunny: t.species.bunny, turtle: t.species.turtle, snake: t.species.snake,
      fish: t.species.fish, bird: t.species.bird,
    };

    return html`
      <div class="title">${t.species.title}</div>
      <div class="subtitle">${t.species.subtitle}</div>
      <div class="grid">
        ${speciesOptions.map(
          (sp) => html`
            <button
              class="species-btn ${selected === sp.id ? 'selected' : ''}"
              @click=${() => this._select(sp.id)}
            >
              <span class="emoji">${sp.emoji}</span>
              <span class="name">${speciesNames[sp.id] ?? sp.name}</span>
            </button>
          `
        )}
      </div>
    `;
  }

  private _select(species: Species) {
    this.store.store.setNewPetSpecies(species);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-species-selector': MvSpeciesSelector;
  }
}
