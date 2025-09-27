import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ProductParent } from './components/product-parent/product-parent';
import { Notfound } from './components/notfound/notfound';
import { MainComp } from './components/main-comp/main-comp';
import { Login } from './components/login/login';
import { ProductDetails } from './components/product-details/product-details';
import { signup } from './components/signUp/signup';
import { loginGuard } from './Gaurds/login-guard';
import { AdminSignupComponent } from './components/admin-signup/admin-signup';
import { InsertProductComponent } from './components/insert-product/insert-product';

export const routes: Routes = [
  {
    path: '',
    component: MainComp,
    children: [
      { path: '', redirectTo: '/home', pathMatch: 'full' },
      { path: 'home', component: Home, title: 'page home' },
      {
        path: 'products_parent',
        component: ProductParent,
        title: 'page product',
        canActivate: [loginGuard],
      },
      { path: 'products_parent/:idFromdB', component: ProductDetails },
      { path: 'signup', component: signup },
      { path: 'login', component: Login },
      { path: 'admin/signup', component: AdminSignupComponent },
      {
        path: 'insertproduct',
        component: InsertProductComponent,
      },
    ],
  },
  { path: '**', component: Notfound },
];
