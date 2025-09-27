import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './App Component/products/products';
import { AboutUs } from './App Component/about-us';
import { ShoppingCart } from './App Component/shopping-cart';
import { NotFound } from './App Component/not-found';
import { Home } from './App Component/home';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: AboutUs },
  { path: 'products', component: ShoppingCart },
  {
    path: 'user',
    loadChildren: () => import('./user.module').then(m => m.UserModule)
  },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
