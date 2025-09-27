import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Child } from '../child/child';
import { CreditCardFormatPipe } from '../product/credit-card-format-pipe';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, FormsModule, Child, CreditCardFormatPipe],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {
  products = [
    {
      name: 'iPhone 15 Pro',
      price: 39999.99,
      date: new Date(2025, 5, 3),
      creditCard: '1234567812345678'
    },
    {
      name: 'Samsung Galaxy S24',
      price: 29999.49,
      date: new Date(2025, 2, 15),
      creditCard: '8765432187654321'
    },
    {
      name: 'Google Pixel 9',
      price: 25999.00,
      date: new Date(2025, 7, 10),
      creditCard: '1111222233334444'
    },
    {
      name: 'OnePlus 13',
      price: 21999.99,
      date: new Date(2025, 3, 20),
      creditCard: '4444333322221111'
    }
  ];
  search = '';
  cart: any[] = [];

  get filteredProducts() {
    if (!this.search) return this.products;
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  addToCart(product: any) {
    const found = this.cart.find(item => item.name === product.name);
    if (found) {
      found.quantity++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  removeFromCart(product: any) {
    this.cart = this.cart.filter(item => item.name !== product.name);
  }
}
