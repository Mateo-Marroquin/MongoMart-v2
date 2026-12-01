import { Component, input } from '@angular/core';
import { Order } from '../../interfaces/order.interface';
import { CurrencyPipe, DatePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-orders-item-card',
  imports: [DatePipe, CurrencyPipe, SlicePipe, UpperCasePipe, RouterLink],
  templateUrl: './orders-item-card.html',
  styleUrl: './orders-item-card.css',
})
export class OrdersItemCard {
  readonly order = input.required<Order>();
}
