import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ProductsWitApi } from '../../service/products-wit-api';
import { CategoryService } from '../../service/category';

@Component({
  selector: 'app-insert-product',
  imports: [ReactiveFormsModule],
  templateUrl: './insert-product.html',
  styleUrls: ['./insert-product.css'],
})
export class InsertProductComponent implements OnInit {
  productForm!: FormGroup;
  categories: any[] = [];

  constructor(
    private fb: FormBuilder,
    private productService: ProductsWitApi,
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      productImgUrl: ['', Validators.required],
      productQuantity: [0, [Validators.required, Validators.min(0)]],
      productPrice: [0, [Validators.required, Validators.min(1)]],
      categoryId: ['', Validators.required],
      productDetails: ['', Validators.required],
    });

    this.categoryService.getAllCategories().subscribe((res) => {
      this.categories = res;
    });
  }

  submitProduct() {
    if (this.productForm.valid) {
      this.productForm.value.id = Math.floor(Math.random() * 10000).toString();
      this.productService.addProduct(this.productForm.value).subscribe(() => {
        this.router.navigate(['/products_parent']);
      });
    }
  }
}
