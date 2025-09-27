import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Iproducts } from '../Models/iproducts';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private apiUrl = environment.apiBaseUrl + '/products';

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Iproducts[]> {
    return this.http.get<Iproducts[]>(this.apiUrl);
  }

  getProductByID(pID: number): Observable<Iproducts> {
    return this.http.get<Iproducts>(`${this.apiUrl}/${pID}`);
  }
}
