import { Injectable } from '@angular/core';
import { Iproducts } from '../Models/iproducts';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private products: Iproducts[] = [    { productId: 1, productName: 'Product 1', productPrice: 100, productQuantity: 10, productImgUrl: '', categoryId: 1 },
    { productId: 2, productName: 'Product 2', productPrice: 200, productQuantity: 20, productImgUrl: '', categoryId: 2 },
    { productId: 3, productName: 'Product 3', productPrice: 300, productQuantity: 30, productImgUrl: '', categoryId: 3 }
  ];
  getProducts(): Iproducts[] {
    return this.products;
  }

  getProductByID(prodID: number): Iproducts | undefined {
    return this.products.find(p => p.productId === prodID);
  }

  filterProducts(predicate: (product: Iproducts) => boolean): Iproducts[] {
    return this.products.filter(predicate);
  }

  getAllIds():number[]{
    return this.products.map((id)=>id.productId);
  }

  
}
