import { Routes } from '@angular/router';
import {HomePage} from './pages/home-page/home-page';
import {ProductCatalogPage} from './pages/product-catalog-page/product-catalog-page';
import {LoginPage} from './pages/login-page/login-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'login', component: LoginPage },
  { path: 'products', component: ProductCatalogPage },
  { path: '**', redirectTo: '' },
];
