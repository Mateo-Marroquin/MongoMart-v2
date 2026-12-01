import { CartItem } from './cart-item.interface';

export interface Order {
    _id?: string;
    items: CartItem[];
    total: number;
    date?: Date | string;
    deliveryDate?: Date | string;
}