import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { speciesOptions } from '@/data/species';
import { icons } from '@/utils/icons';
import '@/components/ui/mv-card';

@customElement('mv-pet-selector')
export class MvPetSelector extends LitElement {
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

      .pets {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .pet {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
      }

      .pet:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .pet.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .pet-emoji {
        font-size: 28px;
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mv-muted);
        border-radius: var(--mv-radius-md);
      }

      .pet.selected .pet-emoji {
        background: rgba(0, 122, 180, 0.15);
      }

      .pet-info {
        flex: 1;
      }

      .pet-name {
        font-weight: 700;
        font-size: 15px;
      }

      .pet-species {
        font-size: 13px;
        color: var(--mv-muted-foreground);
      }

      .pet-check {
        color: var(--mv-primary);
        display: flex;
      }

      .pet-check svg { width: 20px; height: 20px; }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const pets = this.store.state.existingUser?.pets ?? [];
    const selectedId = this.store.state.selectedPetId;

    const speciesEmojis: Record<string, string> = {};
    speciesOptions.forEach((sp) => (speciesEmojis[sp.id] = sp.emoji));

    const speciesNames: Record<string, string> = {
      cat: t.species.cat, dog: t.species.dog, goat: t.species.goat,
      bunny: t.species.bunny, turtle: t.species.turtle, snake: t.species.snake,
      fish: t.species.fish, bird: t.species.bird,
    };

    return html`
      <div class="title">${t.myPet.title}</div>
      <div class="subtitle">${t.myPet.subtitle}</div>
      <div class="pets">
        ${pets.map(
          (pet) => html`
            <div
              class="pet ${selectedId === pet.id ? 'selected' : ''}"
              @click=${() => this.store.store.setSelectedPetId(pet.id)}
            >
              <div class="pet-emoji">${speciesEmojis[pet.species] ?? '🐾'}</div>
              <div class="pet-info">
                <div class="pet-name">${pet.name}</div>
                <div class="pet-species">${speciesNames[pet.species] ?? pet.species}</div>
              </div>
              ${selectedId === pet.id
                ? html`<div class="pet-check">${icons.checkCircle}</div>`
                : ''}
            </div>
          `
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-pet-selector': MvPetSelector;
  }
}
