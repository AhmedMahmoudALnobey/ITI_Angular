import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  viewChild,
} from '@angular/core';
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule,
} from '@angular/router';
import { ProductsStatic } from '../../service/products-static';
import { Iproducts } from '../../Models/iproducts';
import { Subscription } from 'rxjs';
import { ProductsWitApi } from '../../service/products-wit-api';

@Component({
  selector: 'app-product-details',
  imports: [RouterModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit, OnDestroy {
  currentId: number = 0;
  product: Iproducts | undefined;
  allIds!: number[];
  myIndex!: number;

  sub!: Subscription;
  constructor(
    private active: ActivatedRoute,
    private prdService: ProductsStatic,
    private route: Router,
    private prdApI: ProductsWitApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
  ngOnInit(): void {
    this.active.paramMap.subscribe((data) => {
      this.currentId = Number(data.get('idFromdB'));
      console.log(this.currentId);
      this.prdApI.getPrdById(this.currentId).subscribe((data) => {
        console.log(data);
        if (data) {
          this.product = data;
          this.cdr.detectChanges();
        } else {
          this.route.navigate(['**']);
        }
      });
    });
    this.prdApI.getAllIds().subscribe((data) => {
      console.log(data);
      this.allIds = data.map((id) => Number(id));
      console.log(this.allIds);
    });
  }
  prevFunc() {
    this.myIndex = this.allIds.indexOf(this.currentId);
    console.log(this.myIndex);
    if (this.myIndex > 0) {
      this.route.navigate(['products_parent/', this.allIds[this.myIndex - 1]]);
    }
  }
  nextFunc() {
    this.myIndex = this.allIds.indexOf(this.currentId);
    console.log(this.myIndex);
    if (this.myIndex < this.allIds.length - 1) {
      this.route.navigate(['products_parent/', this.allIds[this.myIndex + 1]]);
    }
  }
}
