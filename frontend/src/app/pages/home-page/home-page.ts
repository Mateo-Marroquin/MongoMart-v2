import {Component, computed, inject, OnInit, signal} from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { Product } from '../../interfaces/product';
import {HeroCarousel} from '../../components/hero-carousel/hero-carousel';
import {ProductCard} from '../../components/product-card/product-card';
import {CategorySection} from '../../components/category-section/category-section';

@Component({
  selector: 'app-home',
  imports: [CommonModule, HeroCarousel, CategorySection],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit {
  techProducts = signal<Product[]>([]);
  techTopProducts = computed(() => this.techProducts().slice(0, 5));
  groceryProducts = signal<Product[]>([]);
  groceryTopProducts = computed(() => this.groceryProducts().slice(0, 5));

  private productService = inject(ProductService);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(area?: string): void {
    this.productService.getProductsByArea('electrónica').subscribe({
      next: (data) => {
        this.techProducts.set(data);
        console.log('Component successfully received data:', this.techProducts());
      },
      error: (err) => {
        console.error('Error fetching products from Spring Boot:', err);
      },
    });

    this.productService.getProductsByArea("abarrotes").subscribe({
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
