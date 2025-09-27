import { Component } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { Store } from '../../Models/store';
import { ProductCardDirective } from './product-card.directive';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { pipe } from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule, ProductCardDirective],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  ProductList:IProduct[];
  searchText: string = '';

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
  }
  toggle(productImage: string){
    // this.ProductList = produtId
    const product = this.ProductList.find(p =>p.productImage === productImage)
    if(product){
      product.showImg=!product.showImg
    }
  }

  buyProduct(product: IProduct) {
    const username = product.ClientName || '';
    const dialog = document.createElement('div');
    dialog.style.position = 'fixed';
    dialog.style.top = '0';
    dialog.style.left = '0';
    dialog.style.width = '100vw';
    dialog.style.height = '100vh';
    dialog.style.background = 'rgba(0,0,0,0.4)';
    dialog.style.display = 'flex';
    dialog.style.alignItems = 'center';
    dialog.style.justifyContent = 'center';
    dialog.style.zIndex = '9999';
    dialog.innerHTML = `
      <div style="background: #fff; border-radius: 12px; box-shadow: 0 4px 32px #0002; padding: 2rem; min-width: 320px; text-align: center;">
        <h5>Confirm Purchase</h5>
        <p>Are you sure you want to buy this product?</p>
        <p><strong>User:</strong> <span style='color:#007bff'>${username}</span></p>
        <div style="margin-top: 1.5rem;">
          <button id="confirmBuyBtn" style="margin-right: 1rem;" class="btn btn-success">Yes, Buy</button>
          <button id="cancelBuyBtn" class="btn btn-outline-secondary">Cancel</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
    const cleanup = () => { document.body.removeChild(dialog); };
    dialog.querySelector('#confirmBuyBtn')?.addEventListener('click', () => {
      if (product.productQuantity > 0) {
        product.productQuantity--;
      }
      cleanup();
    });
    dialog.querySelector('#cancelBuyBtn')?.addEventListener('click', cleanup);
  }

  get filteredProducts() {
    if (!this.searchText) return this.ProductList;
    return this.ProductList.filter(p => p.productName.toLowerCase().includes(this.searchText.toLowerCase()));
  }
}
