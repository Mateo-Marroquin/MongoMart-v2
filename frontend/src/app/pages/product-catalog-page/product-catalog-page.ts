import { Component, OnInit, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../interfaces/product';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-catalog-page.html',
  styleUrl: './product-catalog-page.css',
})

export class ProductCatalogPage implements OnInit {
  products = signal<Product[]>([]);
  private productService = inject(ProductService)

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
        console.log('Component successfully received data:', this.products());
      },
      error: (err) => {
        console.error('Error fetching products from Spring Boot:', err);
      },
    });
  }
}
