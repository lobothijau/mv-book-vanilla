import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { theme } from '@/styles/theme';
import { StoreController } from '@/store/store-controller';
import { I18nController } from '@/i18n/i18n-controller';
import { icons } from '@/utils/icons';
import '@/components/ui/mv-floating-input';

@customElement('mv-pet-name-field')
export class MvPetNameField extends LitElement {
  static styles = [
    theme,
    css`
      :host { display: block; }
      .icon { display: flex; color: var(--mv-placeholder); }
    `,
  ];

  private store = new StoreController(this);
  private i18n = new I18nController(this);

  render() {
    const t = this.i18n.t;
    const species = this.store.state.newPetSpecies;
    const speciesNames: Record<string, string> = {
      cat: t.species.cat, dog: t.species.dog, goat: t.species.goat,
      bunny: t.species.bunny, turtle: t.species.turtle, snake: t.species.snake,
      fish: t.species.fish, bird: t.species.bird,
    };
    const label = species
      ? t.petName.label.replace('{species}', speciesNames[species] ?? species)
      : t.petName.labelFallback;

    return html`
      <mv-floating-input
        label=${label}
        placeholder=${t.petName.placeholder}
        .value=${this.store.state.newPetName}
        has-leading
        @value-changed=${this._onChange}
      >
        <span slot="leading" class="icon">${icons.pawPrint}</span>
      </mv-floating-input>
    `;
  }

  private _onChange(e: CustomEvent) {
    this.store.store.setNewPetName(e.detail as string);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mv-pet-name-field': MvPetNameField;
  }
}
