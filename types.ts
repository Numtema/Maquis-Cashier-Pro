
export enum UserRole {
  MANAGER = 'MANAGER',
  SELLER = 'SELLER'
}

export enum SaleStatus {
  CONFIRMED = 'CONFIRMED',
  CANCELED = 'CANCELED'
}

export enum MovementType {
  IN = 'IN',
  OUT = 'OUT'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  phone?: string;
  passwordHash: string;
}

export interface Drink {
  id: string;
  name: string;
  imageUrl: string;
  priceCents: number;
  stockQuantity: number;
  isActive: boolean;
}

export interface SaleItem {
  id: string;
  saleId: string;
  drinkId: string;
  unitCents: number;
  quantity: number;
  lineCents: number;
  drinkName?: string; // For display convenience
}

export interface Sale {
  id: string;
  soldBy: string;
  totalCents: number;
  status: SaleStatus;
  createdAt: string;
  canceledAt?: string;
  canceledBy?: string;
  items: SaleItem[];
}

export interface StockMovement {
  id: string;
  drinkId: string;
  type: MovementType;
  quantity: number;
  reason: string;
  saleId?: string;
  createdBy: string;
  createdAt: string;
}

export interface CartItem {
  drink: Drink;
  quantity: number;
}
