import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../../Models/iproduct';
import { ProductCardDirective } from '../../Directives/product-card.directive';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardDirective],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  ProductList: IProduct[];
  filteredProducts: IProduct[];
  searchTerm: string = '';

  constructor(){
    this.ProductList = [{
      productId: 1,
        productName: 'Apple iPhone 15',
        productImage:
          'https://f.nooncdn.com/p/pnsku/N53432547A/45/_/1694762192/fd45d583-8af9-4ff3-8032-af4a5a3c553c.jpg?format=avif&wproductIdth=240',
        productQuantity: 20,
        productPrice: 200,
        CategoryID: 1,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Mohammed',
        showImg:true
    },
    {
      productId: 2,
        productName: 'Samsung Galaxy frontend ',
        productImage:
          'https://f.nooncdn.com/p/pnsku/N70030440V/45/_/1702699238/6ae73ece-d29e-4a81-ba41-850055d0937f.jpg?format=avif&wproductIdth=240',
        productQuantity: 0,
        productPrice: 200,
        CategoryID: 2,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Ahmed',
        showImg:true
    },
    {
      productId: 3,
        productName: 'Apple iPhone 13',
        productImage:
          'https://f.nooncdn.com/p/v1686205682/N50838986A_1.jpg?format=avif&wproductIdth=240',
        productQuantity: 0,
        productPrice: 200,
        CategoryID: 1,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Ibrahim',
        showImg:true
    },
    {
       productId: 4,
        productName: 'Samsung Galaxy ',
        productImage:
          'https://f.nooncdn.com/p/pnsku/N70035206V/45/_/1712239207/3e7c97e2-cf7d-48ee-b324-a5d4aa30efe8.jpg?format=avif&wproductIdth=240',
        productQuantity: 1,
        productPrice: 200,
        CategoryID: 2,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Zyad',
        showImg:true
    },
    {
       productId: 5,
        productName: 'OPPO Reno 12F 5G ',
        productImage:
          'https://f.nooncdn.com/p/pnsku/N70093960V/45/_/1721457134/54d5b998-81c6-4fdd-9b0e-eca01f6979b7.jpg?format=avif&wproductIdth=240',
        productQuantity: 20,
        productPrice: 200,
        CategoryID: 2,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Omar',
        showImg:true
    },
    {
       productId: 6,
        productName: 'iphone',
        productImage:
          'https://f.nooncdn.com/p/v1640152217/N52217824A_1.jpg?format=avif&wproductIdth=240',
        productQuantity: 20,
        productPrice: 200,
        CategoryID: 2,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Zynab',
        showImg:true
    },
    {
      productId:7,
        productName: 'iphone',
        productImage:
          'https://f.nooncdn.com/p/pnsku/N70085224V/45/_/1721894952/91270228-e30b-484e-ae2a-3e746b194bb2.jpg?format=avif&wproductIdth=240',
        productQuantity: 20,
        productPrice: 200,
        CategoryID: 3,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Ali',
        showImg:true
    },
    {
      productId: 8,
        productName: 'Reno 11F',
        productImage:
          'https://f.nooncdn.com/p/pnsku/N70063654V/45/_/1713704986/b06f55f9-03d1-4021-8b06-da23bc27e60d.jpg?format=avif&wproductIdth=240',
        productQuantity: 20,
        productPrice: 200,
        CategoryID: 1,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Mariem',
        showImg:true
    },
    {
       productId:9,
        productName: 'iphone',
        productImage:
          'https://f.nooncdn.com/p/v1640152217/N52217824A_1.jpg?format=avif&wproductIdth=240',
        productQuantity: 20,
        productPrice: 200,
        CategoryID: 1,
        productDescription: 'lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem  lorem lorem lorem lorem lorem lorem',
        ClientName: 'Monshawy',
        showImg:true
    }]
    this.filteredProducts = this.ProductList;
  }

  searchProducts() {
    if (!this.searchTerm.trim()) {
      this.filteredProducts = this.ProductList;
    } else {
      this.filteredProducts = this.ProductList.filter(product =>
        product.productName.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  buyProduct(productId: number) {
    const product = this.ProductList.find(p => p.productId === productId);
    if (product && product.productQuantity > 0) {
      product.productQuantity -= 1;
      alert(`Successfully purchased ${product.productName}!`);
    }
  }

  toggle(productImage: string){
    const product = this.ProductList.find(p =>p.productImage === productImage)
    if(product){
      product.showImg=!product.showImg
    }
  }
}
