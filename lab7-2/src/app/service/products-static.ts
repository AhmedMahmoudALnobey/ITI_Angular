import { Injectable } from '@angular/core';
import { Iproducts } from '../Models/iproducts';
@Injectable({
  providedIn: 'root'
})
export class ProductsStatic {

  productInService!:Iproducts[]
  constructor() {
   }

  getAllProducts():Iproducts[]{
    return this.productInService   
  }
  getProductById(prdId:number):Iproducts|undefined{
    return  this.productInService.find((prdInList)=>prdInList.id==prdId)
  }

  doSearch(value: string): Iproducts[] {
    value = value.toLowerCase();
    return this.productInService.filter((prd: Iproducts) =>
      prd.productName.toLowerCase().includes(value)
    );
  }
}
