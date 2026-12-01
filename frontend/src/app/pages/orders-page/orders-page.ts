import {Component, inject} from '@angular/core';
import {OrdersItemCard} from '../../components/orders-item-card/orders-item-card';
import {OrderService} from '../../services/order.service';

@Component({
  selector: 'app-orders-page',
  imports: [OrdersItemCard],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.css',
})
export class OrdersPage {
  private orderService = inject(OrderService);
  readonly orders = this.orderService.orders;

  ngOnInit() {
    this.orderService.loadOrders();
  }
}
