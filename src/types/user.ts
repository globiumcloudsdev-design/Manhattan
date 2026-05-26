// User type for API responses
export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  address?: Address;
  role: 'admin' | 'customer';
  cart: CartItem[];
  wishlist: string[];
  orders: string[];
  createdAt: Date;
  updatedAt: Date;
  refreshToken?: string;
}

interface Address {
  street: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

interface CartItem {
  itemId: string;
  quantity: number;
}

// User input types
export interface CreateUserInput {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  address?: Address;
  role?: 'admin' | 'customer';
  cart?: CartItem[];
  wishlist?: string[];
  orders?: string[];
  refreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateUserInput {
  fullName?: string;
  email?: string;
  password?: string;
  phone?: string;
  address?: Address;
  role?: 'admin' | 'customer';
  cart?: CartItem[];
  wishlist?: string[];
  orders?: string[];
  refreshToken?: string;
}

// API Response types
export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: User;
  error?: string;
}