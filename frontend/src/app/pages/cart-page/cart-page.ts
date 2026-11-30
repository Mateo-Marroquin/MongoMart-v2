import { Component, computed, inject } from '@angular/core';
import { CartItemCard } from '../../components/cart-item-card/cart-item-card';
import { CartService } from '../../services/cart.service';
import { DecimalPipe } from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-cart-page',
  imports: [CartItemCard, DecimalPipe, RouterLink],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {
  private cartService = inject(CartService);
  readonly cartItems = this.cartService.items;
  readonly productsPrice = this.cartService.totalPrice;

  readonly discount = 10;
  readonly shippingCost = 50;

  readonly totalCost = computed(() => {
    const subtotal = this.productsPrice();
    if (subtotal === 0) return 0;

    return subtotal - this.discount + this.shippingCost;
  });
}
