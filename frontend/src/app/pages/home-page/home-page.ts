import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { Product } from '../../interfaces/product';
import {HeroCarousel} from '../../components/hero-carousel/hero-carousel';
import {ProductCard} from '../../components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [CommonModule, HeroCarousel, ProductCard],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit {
  techProducts = signal<Product[]>([]);
  groceryProducts = signal<Product[]>([]);

  private productService = inject(ProductService);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(area?: string): void {
    this.productService.getProducts('Electronics').subscribe({
      next: (data) => {
        this.techProducts.set(data);
        console.log('Component successfully received data:', this.techProducts());
      },
      error: (err) => {
        console.error('Error fetching products from Spring Boot:', err);
      },
    });

    this.productService.getProducts("Grocery").subscribe({
      next: (data) => {
        this.groceryProducts.set(data);
        console.log('Component successfully received data:', this.groceryProducts());
      },
      error: (err) => {
        console.error('Error fetching products from Spring Boot:', err);
      },
    });
  }
}
