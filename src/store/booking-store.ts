import type { ScreenType, Species, User } from '@/types/booking';

export interface BookingState {
  phone: string;
  isExistingUser: boolean | null;
  otp: string;
  selectedPetId: string | null;
  existingUser: User | null;
  newPetSpecies: Species | null;
  newPetName: string;
  selectedReasons: string[];
  selectedClinicId: string | null;
  selectedDate: Date;
  selectedVetId: string | null;
  selectedTimeSlotId: string | null;
  currentScreen: ScreenType;
}

const initialState: BookingState = {
  phone: '',
  isExistingUser: null,
  otp: '',
  selectedPetId: null,
  existingUser: null,
  newPetSpecies: null,
  newPetName: '',
  selectedReasons: [],
  selectedClinicId: null,
  selectedDate: new Date(),
  selectedVetId: null,
  selectedTimeSlotId: null,
  currentScreen: 'patient',
};

class BookingStore extends EventTarget {
  private _state: BookingState = { ...initialState };

  get state(): BookingState {
    return this._state;
  }

  private update(partial: Partial<BookingState>) {
    this._state = { ...this._state, ...partial };
    this.dispatchEvent(new Event('store-change'));
  }

  setPhone(phone: string) {
    this.update({ phone });
  }

  setIsExistingUser(isExisting: boolean | null) {
    this.update({ isExistingUser: isExisting });
  }

  setOtp(otp: string) {
    this.update({ otp });
  }

  setSelectedPetId(petId: string | null) {
    this.update({ selectedPetId: petId });
  }

  setExistingUser(user: User | null) {
    this.update({ existingUser: user });
  }

  setNewPetSpecies(species: Species | null) {
    this.update({ newPetSpecies: species });
  }

  setNewPetName(name: string) {
    this.update({ newPetName: name });
  }

  toggleReason(reasonId: string) {
    const current = this._state.selectedReasons;
    const selectedReasons = current.includes(reasonId)
      ? current.filter((id) => id !== reasonId)
      : [...current, reasonId];
    this.update({ selectedReasons });
  }

  setSelectedClinicId(clinicId: string | null) {
    this.update({ selectedClinicId: clinicId, selectedVetId: null, selectedTimeSlotId: null });
  }

  setSelectedDate(date: Date) {
    this.update({ selectedDate: date, selectedTimeSlotId: null });
  }

  setSelectedVetId(vetId: string | null) {
    this.update({ selectedVetId: vetId, selectedTimeSlotId: null });
  }

  setSelectedTimeSlotId(timeSlotId: string | null) {
    this.update({ selectedTimeSlotId: timeSlotId });
  }

  setCurrentScreen(screen: ScreenType) {
    this.update({ currentScreen: screen });
  }

  // Navigation
  get canProceedFromPatient(): boolean {
    const s = this._state;
    if (!s.phone || s.phone.length < 10) return false;
    if (s.isExistingUser === null) return false;
    if (s.isExistingUser) {
      return s.otp.length === 6 && s.selectedPetId !== null;
    }
    return s.newPetSpecies !== null && s.newPetName.trim().length > 0;
  }

  get canProceedFromReasons(): boolean {
    return this._state.selectedReasons.length > 0;
  }

  get canProceedFromVetSelection(): boolean {
    const s = this._state;
    return s.selectedClinicId !== null && s.selectedVetId !== null && s.selectedTimeSlotId !== null;
  }

  get canProceedFromOtp(): boolean {
    return this._state.otp.length === 6;
  }

  goToNextScreen() {
    switch (this._state.currentScreen) {
      case 'patient':
        this.setCurrentScreen('reasons');
        break;
      case 'reasons':
        this.setCurrentScreen('vet-selection');
        break;
      case 'vet-selection':
        if (!this._state.isExistingUser) {
          this.setCurrentScreen('otp');
        } else {
          this.setCurrentScreen('success');
        }
        break;
      case 'otp':
        this.setCurrentScreen('success');
        break;
    }
  }

  goToPreviousScreen() {
    switch (this._state.currentScreen) {
      case 'reasons':
        this.setCurrentScreen('patient');
        break;
      case 'vet-selection':
        this.setCurrentScreen('reasons');
        break;
      case 'otp':
        this.setCurrentScreen('vet-selection');
        break;
      case 'success':
        if (!this._state.isExistingUser) {
          this.setCurrentScreen('otp');
        } else {
          this.setCurrentScreen('vet-selection');
        }
        break;
    }
  }

  reset() {
    this._state = { ...initialState, selectedDate: new Date() };
    this.dispatchEvent(new Event('store-change'));
  }
}

export const bookingStore = new BookingStore();
