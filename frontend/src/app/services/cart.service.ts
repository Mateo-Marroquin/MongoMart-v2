import {computed, Injectable, signal} from '@angular/core';
import {CartItem} from '../interfaces/cart-item';
import {Product} from '../interfaces/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private _items = signal<CartItem[]>([]);
  items = this._items.asReadonly();

  totalItems = computed(() =>
    this._items().reduce((acc, item) => acc + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this._items().reduce((acc, item) => acc + item.product.price * item.quantity, 0)
  );

  addToCart(product: Product, quantity: number = 1) {
    this._items.update(currentItems => {
      const existingIndex = currentItems.findIndex(i => i.product._id === product._id);

      if (existingIndex > -1) {
        const updated = [...currentItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }

      return [...currentItems, { product, quantity }];
    });
  }

  updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this._items.update(items =>
      items.map(i => (i.product._id === productId ? { ...i, quantity } : i))
    );
  }

  removeFromCart(productId: string) {
    this._items.update(items => items.filter(i => i.product._id !== productId));
  }

  clearCart() {
    this._items.set([]);
  }

}
