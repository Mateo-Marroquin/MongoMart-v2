import { CartItem } from './cart-item';

export interface Order {
  _id?: string;
  userId?: string;
  items: CartItem[];
  total: number;
  date?: Date | string;
  deliveryDate?: Date | string;
}
