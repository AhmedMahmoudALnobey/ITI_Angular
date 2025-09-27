import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductApiService } from '../../services/product-api.service';
import { Iproducts } from '../../Models/iproducts';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent {
  product: Iproducts | undefined;
  currentId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private productApi: ProductApiService,
    private router: Router
  ) {
    this.route.params.subscribe(params => {
      this.currentId = Number(params['id']);
      this.productApi.getProductByID(this.currentId).subscribe(data => {
        this.product = data;
      });
    });
  }

  goToNext() {
    const nextId = this.currentId + 1;
    this.productApi.getProductByID(nextId).subscribe(product => {
      if (product) {
        this.router.navigate(['/products', nextId]);
      }
    });
  }

  goToPrevious() {
    const prevId = this.currentId - 1;
    this.productApi.getProductByID(prevId).subscribe(product => {
      if (product) {
        this.router.navigate(['/products', prevId]);
      }
    });
  }
}
