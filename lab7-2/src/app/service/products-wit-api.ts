import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, retry } from 'rxjs';
import { Iproducts } from '../Models/iproducts';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductsWitApi {
  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Iproducts[]> {
    return this.http.get<Iproducts[]>(`${environment.baseUrl}/products`);
  }
  getPrdById(prd: number): Observable<Iproducts> {
    return this.http.get<Iproducts>(`${environment.baseUrl}/products/${prd}`);
  }
  search(value: string): Observable<Iproducts[]> {
    return this.http.get<Iproducts[]>(
      `${environment.baseUrl}/products?product=${value}`
    );
  }

  addProduct(product: any): Observable<any> {
    return this.http.post(`${environment.baseUrl}/products`, product);
  }

  getAllIds(): Observable<number[]> {
    return this.getAllProducts().pipe(map((prd) => prd.map((prd2) => prd2.id)));
  }
}
