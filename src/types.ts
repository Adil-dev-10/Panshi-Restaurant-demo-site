export interface MenuItem {
  id: string;
  name: string;
  nativeName: string;
  description: string;
  price: number;
  category: 'vorta' | 'curry' | 'fish' | 'rice' | 'dessert';
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  tag?: string;
  imagePlaceholderColor?: string;
}

export interface VortaOption {
  id: string;
  name: string;
  nativeName: string;
  description: string;
  price: number;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
}

export interface BaseRiceOption {
  id: string;
  name: string;
  nativeName: string;
  price: number;
}

export interface MainProteinOption {
  id: string;
  name: string;
  nativeName: string;
  price: number;
  spiceLevel: 1 | 2 | 3 | 4 | 5;
  description: string;
}

export interface Review {
  id: string;
  user: string;
  location: string;
  rating: number;
  content: string;
  date: string;
}

export interface TableReservation {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  seatingPreference: 'traditional' | 'monolith-hall' | 'courtyard';
}
