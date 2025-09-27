import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { Iproducts } from '../../Models/iproducts';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './shopping-cart.html',
  styleUrls: ['./shopping-cart.css'],
  providers: [ProductsService]
})
export class ShoppingCartComponent {
  products: Iproducts[] = [];

  constructor(private router: Router, private productsService: ProductsService) {
    this.products = this.productsService.getProducts();
  }

  goToDetails(id: number) {
    this.router.navigate(['/products', id]).then(() => {
      console.log('Navigation to product details completed!');
    });
  }
}
