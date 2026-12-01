import { Component, computed, inject, input } from '@angular/core';
import { CartItem } from '../../interfaces/cart-item';
import { CartService } from '../../services/cart.service';
import {DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-cart-item-card',
  imports: [DecimalPipe],
  templateUrl: './cart-item-card.html',
  styleUrl: './cart-item-card.css',
})
export class CartItemCard {
  private cartService = inject(CartService);

  readonly cartItem = input.required<CartItem>();
  readonly orderMode = input.required<boolean>();
  price = computed(() => this.cartItem().product.price * this.cartItem().quantity);

  protected decrement() {
    const { product, quantity } = this.cartItem();
    if (!product._id) return;

    this.cartService.updateQuantity(product._id, quantity - 1);
  }

  protected increment() {
    const { product, quantity } = this.cartItem();
    if (!product._id) return;

    const maxStock = product.stock ?? 10;
    if (quantity < maxStock) {
      this.cartService.updateQuantity(product._id, quantity + 1);
    }
  }
}
