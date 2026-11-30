import { Component } from '@angular/core';
import {OrdersItemCard} from '../../components/orders-item-card/orders-item-card';

@Component({
  selector: 'app-orders-page',
  imports: [OrdersItemCard],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.css',
})
export class OrdersPage {}
