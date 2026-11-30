import {Component, input} from '@angular/core';
import {Product} from '../../interfaces/product';

@Component({
  selector: 'app-search-results-card',
  imports: [],
  templateUrl: './search-results-card.html',
  styleUrl: './search-results-card.css',
})
export class SearchResultsCard {
  product = input.required<Product>();
}
