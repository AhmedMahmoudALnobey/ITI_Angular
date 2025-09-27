import {
  ChangeDetectorRef,
    Component,
    EventEmitter,
    Input,
    OnInit,
    Output,
} from '@angular/core';
import { Iproducts } from '../../Models/iproducts';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ImgStyle } from '../../directives/img-style';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { ProductsStatic } from '../../service/products-static';
import { RouterModule } from '@angular/router';
import { ProductsWitApi } from '../../service/products-wit-api';

@Component({
  selector: 'app-products',
  imports: [FormsModule, CommonModule, ImgStyle, DiscountPipe, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  productList!: Iproducts[];
  toggleImg: boolean = true;
  clientName: string = 'ahmed';
  TotalOrderPrice: number = 0;
  userName: string = 'Ali';
  date: Date = new Date();
  constructor(
    private productStaticService: ProductsStatic,
    private productApiService: ProductsWitApi,
    private cdr:ChangeDetectorRef
    

  ) {
  }

  ngOnInit(): void {
    this.productApiService.getAllProducts().subscribe({
      next:(data) => {
        this.productsAfterSearch = data;
        console.log(this.productsAfterSearch);
        this.cdr.detectChanges()
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  toggle() {
    this.toggleImg = !this.toggleImg;
  }

  totalPrice(qty: string, price: number) {
    this.TotalOrderPrice += +qty * price;
  }

  productsAfterSearch: Iproducts[] | undefined;
  @Input() set FilterByNameInChild(setValue: string) {
    this.productApiService.getAllProducts().subscribe((data) => {
      let arrOfData = data.filter((prd) => 
        prd.productName.toLowerCase().includes(setValue)
      );
      this.productsAfterSearch = arrOfData;
    
     });
  }

  @Output() prdProperty: EventEmitter<Iproducts> =
    new EventEmitter<Iproducts>();
  addToCartInChild(prd: Iproducts) {

    this.prdProperty.emit(prd); 
  }
}
