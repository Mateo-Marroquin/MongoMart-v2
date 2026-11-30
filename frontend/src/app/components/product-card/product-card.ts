import { Component, input } from '@angular/core';
import {Product} from '../../interfaces/product';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
}
