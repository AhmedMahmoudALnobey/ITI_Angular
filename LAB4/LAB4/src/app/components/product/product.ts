import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { CreditCardFormatPipe } from './credit-card-format-pipe';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, CreditCardFormatPipe],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  product = {
    name: 'iPhone 15 Pro',
    price: 39999.99,
    date: new Date(2025, 5, 3),
    creditCard: '1234567812345678'
  };
}
