
export enum ViewMode {
  TIMELINE = 'timeline',
  MAP = 'map',
  FINANCE = 'finance',
  LOGISTICS = 'logistics',
  DOCS = 'docs'
}

export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  time: string;
  duration: string;
  transport: 'walk' | 'car' | 'bus' | 'train' | 'flight';
  note: string;
  weather?: {
    temp: number;
    feelsLike?: number;
    condition: string;
    icon: string;
    rainChance?: string;
    humidity?: string;
    uvIndex?: number;
    snowfall?: string;
  };
}

export interface TripDay {
  id: string;
  date: string;
  locations: Location[];
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  collaborators: User[];
  days: TripDay[];
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  isEditing?: boolean;
}

export interface BudgetEntry {
  id: string;
  description: string;
  amount: number;
  currency: string;
  payerId: string;
  splitWith: string[]; // User IDs
}

export interface PackingItem {
  id: string;
  name: string;
  packed: boolean;
  category: string;
}
