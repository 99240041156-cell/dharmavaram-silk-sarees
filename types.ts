export interface Product {
  id: string;
  name: string;
  specialty: string;
  price: number;
  image: string;
  category: 'Kanchi' | 'Pochampally' | 'Dharmavaram';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;          // <--- ADD THIS NEW LINE
  user_metadata?: any;
}

export interface Address {
  street: string;
  village: string;
  city: string;
  state: string;
}