import {Component, computed, effect, inject, input, OnInit, signal} from '@angular/core';
import {SearchResultsCard} from '../../components/search-results-card/search-results-card';
import {Product} from '../../interfaces/product';
import {ProductService} from '../../services/product.service';

@Component({
  selector: 'app-search-results-page',
  imports: [SearchResultsCard],
  templateUrl: './search-results-page.html',
  styleUrl: './search-results-page.css',
})
export class SearchResultsPage {
  products = signal<Product[]>([]);
  name = input<string>('');


  private productService = inject(ProductService);

  constructor() {
    // Se ejecuta al cargar la página Y cada vez que cambie ?name=... en la URL
    effect(() => {
      const currentName = this.name();
      if (currentName) {
        this.loadProducts(currentName);
      }
    });
  }

  private loadProducts(searchTerm: string) {
    this.productService.getProductsByName(this.name()).subscribe({
      next: (data) =>{
        this.products.set(data);
        console.log('Component successfully received data:', this.products());
      },
      error: (err) => {
        console.error('Error fetching products from Node:', err);
      },
    });
  }

  maxPrice = signal<number>(500);

  filteredProducts = computed(() => {
    const limit = this.maxPrice();
    return this.products().filter((product) =>
      limit >= 500 ? true : product.price <= limit
    );
  });

  onPriceChange(event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    this.maxPrice.set(value);
  }

}
