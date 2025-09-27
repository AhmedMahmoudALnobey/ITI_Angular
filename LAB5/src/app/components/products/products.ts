import { Component } from '@angular/core';
import { ProductApiService } from '../../services/product-api.service';
import { Iproducts } from '../../Models/iproducts';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ImgStyle } from '../../directives/img-style';

@Component({
  selector: 'app-products',
  imports: [FormsModule, CommonModule, ImgStyle],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: Iproducts[] = [];
  productsAfterSearch: Iproducts[] = [];
  toggleImg: boolean = true;
  clientName: string = 'ahmed';
  TotalOrderPrice: number = 0;
  userName: string = 'Ali';
  cart: Iproducts[] = [];

  constructor(private productApi: ProductApiService) {
    this.productApi.getAllProducts().subscribe((data) => {
      this.products = data;
      this.productsAfterSearch = data;
    });
  }

  toggle() {
    this.toggleImg = !this.toggleImg;
  }

  totalPrice(qty: string, price: number) {
    this.TotalOrderPrice += +qty * price;
  }

  set FilterByName(setValue: string) {
    if (!setValue) {
      this.productsAfterSearch = this.products;
      return;
    }
    this.productsAfterSearch = this.products.filter((prd: Iproducts) =>
      prd.productName.toLowerCase().includes(setValue.toLowerCase())
    );
  }

  doSearch(value: string): Iproducts[] {
    value = value.toLowerCase();
    return this.products.filter((prd: Iproducts) =>
      prd.productName.toLowerCase().includes(value)
    );
  }

  addToCart(product: Iproducts) {
    // Add product to cart (simple push for demo, ideally check for duplicates)
    this.cart.push(product);
    // Optionally show a toast or alert
    alert(`${product.productName} added to cart!`);
  }
}
