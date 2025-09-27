import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { CreditCardFormatPipe } from '../product/credit-card-format-pipe';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, CreditCardFormatPipe],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child {
  @Input() product: any;
  @Output() addToCart = new EventEmitter<any>();

  onAddToCart() {
    this.addToCart.emit(this.product);
  }
}
