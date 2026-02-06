import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { bookingStore, type BookingState } from './booking-store';

export class StoreController implements ReactiveController {
  host: ReactiveControllerHost;
  private _handler = () => this.host.requestUpdate();

  constructor(host: ReactiveControllerHost) {
    this.host = host;
    host.addController(this);
  }

  get state(): BookingState {
    return bookingStore.state;
  }

  get store() {
    return bookingStore;
  }

  hostConnected() {
    bookingStore.addEventListener('store-change', this._handler);
  }

  hostDisconnected() {
    bookingStore.removeEventListener('store-change', this._handler);
  }
}
