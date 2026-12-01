import { Component, computed, inject } from '@angular/core';
import { CartItemCard } from '../../components/cart-item-card/cart-item-card';
import { CartService } from '../../services/cart.service';
import { DecimalPipe } from '@angular/common';
import {Router, RouterLink} from '@angular/router';
import {OrderService} from '../../services/order.service';
import {Order} from '../../interfaces/order.interface';

@Component({
  selector: 'app-cart-page',
  imports: [CartItemCard, DecimalPipe, RouterLink],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {
  private router = inject(Router);
  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  readonly cartItems = this.cartService.items;
  readonly productsPrice = this.cartService.totalPrice;

  readonly discount = 10;
  readonly shippingCost = 50;

  readonly totalCost = computed(() => {
    const subtotal = this.productsPrice();
    if (subtotal === 0) return 0;

    return subtotal - this.discount + this.shippingCost;
  });

  protected checkout(){
    if (this.cartItems().length === 0) return;

    const newOrder: Order = {
      items: this.cartItems(),
      total: this.totalCost()
    };

    this.orderService.createOrder(newOrder).subscribe({
      next: () => {
        this.cartService.clearCart();
        void this.router.navigate(['/orders']);
      },
      error: (err) => console.error('Error al crear orden:', err)
    });
  }


}
