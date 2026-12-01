import {Component, input} from '@angular/core';
import {Order} from '../../interfaces/order.interface';

@Component({
  selector: 'app-orders-item-card',
  imports: [],
  templateUrl: './orders-item-card.html',
  styleUrl: './orders-item-card.css',
})
export class OrdersItemCard {
  readonly order = input.required<Order>();
}
