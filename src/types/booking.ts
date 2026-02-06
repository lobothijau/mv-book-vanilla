export type Species = 'cat' | 'dog' | 'goat' | 'bunny' | 'turtle' | 'snake' | 'fish' | 'bird';

export interface Pet {
  id: string;
  name: string;
  species: Species;
  ownerId: string;
}

export interface User {
  id: string;
  phone: string;
  email: string;
  name: string;
  pets: Pet[];
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface Vet {
  id: string;
  name: string;
  clinicId: string;
  avatar: string;
  specializations: string[];
}

export interface TimeSlot {
  id: string;
  vetId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface Reason {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
}

export type ScreenType = 'patient' | 'reasons' | 'vet-selection' | 'otp' | 'success';
