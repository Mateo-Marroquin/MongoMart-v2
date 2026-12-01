import { Routes } from '@angular/router';
import {HomePage} from './pages/home-page/home-page';
import {ProductCatalogPage} from './pages/product-catalog-page/product-catalog-page';
import {LoginPage} from './pages/login-page/login-page';
import {SignUpPage} from './pages/sign-up-page/sign-up-page';
import {SearchResultsPage} from './pages/search-results-page/search-results-page';
import {CartPage} from './pages/cart-page/cart-page';
import {OrdersPage} from './pages/orders-page/orders-page';
import {ProductDetailsPage} from './pages/product-details-page/product-details-page';
import {authGuard} from './guards/auth.guard';
import {AdminPage} from './pages/admin-page/admin-page';
import {adminGuard} from './guards/admin-guard';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'login', component: LoginPage },
  { path: 'products', component: ProductCatalogPage },
  { path: 'sign-up', component: SignUpPage },
  { path: "search-results" , component: SearchResultsPage},
  { path: "product-details/:id", component: ProductDetailsPage },
  { path: "cart", component: CartPage, data: {orderMode: false}, canActivate: [authGuard]},
  { path: "orders", component: OrdersPage, canActivate: [authGuard]},
  { path: "order/:id", component: CartPage, data: { orderMode: true }, canActivate: [authGuard]},
  { path: 'admin', component: AdminPage, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' },
];
