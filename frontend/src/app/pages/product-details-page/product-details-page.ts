import {Component, effect, inject, input, signal} from '@angular/core';
import {Product} from '../../interfaces/product';
import {ProductService} from '../../services/product.service';
import {CartService} from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-details-page',
  imports: [],
  templateUrl: './product-details-page.html',
  styleUrl: './product-details-page.css',
})
export class ProductDetailsPage {
  private router = inject(Router);
  id = input.required<string>();
  product = signal<Product | null>(null);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  quantity = signal<number>(1);

  constructor() {
    effect(() => {
      this.loadProduct(this.id());
    });
  }

  private loadProduct(id: string) {
    this.productService.getProductById(id).subscribe({
      next: (data) =>{
        this.product.set(data);
        console.log('Component successfully received data:', this.product());
      },
      error: (err) => {
        console.error('Error fetching products from Node:', err);
      },
    });
  }

  protected decrement() {
    this.quantity.update(q => (q > 1 ? q - 1 : 1));
  }

  protected increment() {
    const maxStock = this.product()?.stock ?? 10;

    this.quantity.update(currentQty => {
      if (currentQty >= maxStock) {
        return maxStock;
      }
      return currentQty + 1;
    });
  }

  protected addToCart() {
    const currentProduct = this.product();

    if (!currentProduct) return;

    this.cartService.addToCart(currentProduct, this.quantity());
  }

  protected buyNow() {
    this.addToCart();

    this.router.navigate(["/cart"]);
  }
}
