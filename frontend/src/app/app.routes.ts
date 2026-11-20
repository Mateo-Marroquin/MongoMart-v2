import { Routes } from '@angular/router';
import {HomePage} from './pages/home-page/home-page';
import {ProductCatalogPage} from './pages/product-catalog-page/product-catalog-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'products', component: ProductCatalogPage },
  { path: '**', redirectTo: '' },
];
