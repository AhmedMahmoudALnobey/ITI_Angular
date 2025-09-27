import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'Home', loadComponent: () => import('./components/home/home').then(m => m.Home) },
  { path: 'About-us', loadComponent: () => import('./components/about/about').then(m => m.AboutComponent) },
  { path: 'Products', loadComponent: () => import('./components/products/products').then(m => m.Products) },
  { path: 'Shopping-cart', loadComponent: () => import('./components/shopping-cart/shopping-cart').then(m => m.ShoppingCartComponent) },
  { path: 'products/:id', loadComponent: () => import('./components/product-details/product-details').then(m => m.ProductDetailsComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'Home' },
  { path: '**', loadComponent: () => import('./components/not-found/not-found').then(m => m.NotFoundComponent) }
];
