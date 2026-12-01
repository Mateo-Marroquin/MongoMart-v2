import { Component, computed, inject, signal} from '@angular/core';
import { CartItemCard } from '../../components/cart-item-card/cart-item-card';
import { CartService } from '../../services/cart.service';
import { DecimalPipe } from '@angular/common';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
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
  private route = inject(ActivatedRoute);

  orderMode = signal(false);
  idOrder: string | null = null;

  ngOnInit() {
    const isOrderMode = !!this.route.snapshot.data['orderMode'];
    this.orderMode.set(isOrderMode);

    if (isOrderMode){
      this.idOrder = this.route.snapshot.paramMap.get("id");
      this.loadOrderDetails(this.idOrder);
    }
  }


  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  protected currentOrder = signal<Order | null>(null);
  readonly cartItems = this.cartService.items;
  readonly productsPrice = computed(() => {
    if (this.orderMode()) {
      const order = this.currentOrder();
      if (!order) return 0;
      return order.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    }

    return this.cartService.totalPrice();
  });

  readonly discount = 10;
  readonly shippingCost = 50;

  readonly totalCost = computed(() => {
    if (this.orderMode()) {
      return this.currentOrder()?.total ?? 0;
    }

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


  private loadOrderDetails(idOrder: string | null) {
    if (!idOrder) return;

    this.orderService.getOrderById(idOrder).subscribe({
      next: (order) => {
        console.log('Orden recibida:', order);
        this.currentOrder.set(order);
      },
      error: (err) => {
        console.error('Error al cargar la orden:', err);
      }
    });
  }

}
