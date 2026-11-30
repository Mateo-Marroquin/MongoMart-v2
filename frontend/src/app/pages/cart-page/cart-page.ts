import { Component } from '@angular/core';
import {CartItemCard} from '../../components/cart-item-card/cart-item-card';

@Component({
  selector: 'app-cart-page',
  imports: [CartItemCard],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {}
