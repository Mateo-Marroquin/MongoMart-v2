import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../interfaces/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/api/products';
  private http = inject(HttpClient);

  getProducts(area?: string): Observable<Product[]> {
    let params = new HttpParams();

    if (area){
      params = params.append('area', area);
    }

    return this.http.get<Product[]>(this.apiUrl, {params});
  }

  getProductsByArea(area: string): Observable<Product[]>{
    return this.http.get<Product[]>(this.apiUrl);
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }
}
