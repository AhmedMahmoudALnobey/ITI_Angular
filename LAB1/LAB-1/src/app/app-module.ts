import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './App Component/header/header';
import { Products } from './App Component/products/products';
import { Footer } from './App Component/footer/footer';
import { Home } from './App Component/home';
import { AboutUs } from './App Component/about-us';
import { ShoppingCart } from './App Component/shopping-cart';
import { NotFound } from './App Component/not-found';

@NgModule({
  declarations: [
    App,
    Header,
    Products,
    Footer
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    Home,
    AboutUs,
    ShoppingCart,
    NotFound
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
