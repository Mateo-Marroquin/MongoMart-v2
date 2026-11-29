import {Component, input} from '@angular/core';
import {ProductCard} from '../product-card/product-card';

@Component({
  selector: 'app-category-section',
  imports: [
    ProductCard
  ],
  templateUrl: './category-section.html',
  styleUrl: './category-section.css',
})
export class CategorySection {

  title = input.required<string>();
  subtitle = input<string>('');
  products = input.required<any[]>();
  bannerTitle = input.required<string>();
  //bannerImg = input.required<string>();
  bannerPosition = input<'left' | 'right'>('right');

}
