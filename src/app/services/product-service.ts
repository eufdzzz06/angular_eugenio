import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ProductModel } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  
  // Simulamos datos
  private mockData: ProductModel[] = [
    { id: 1, name: 'Harry Potter Book', price: 20 },
    { id: 2, name: 'iPhone', price: 1000 },
    { id: 3, name: 'Tesla Car', price: 50000 },
    { id: 4, name: 'Mountain Bike', price: 500 }
  ];

  getProducts(): Observable<ProductModel[]> {
    // Retornamos los datos con un pequeño retraso simulando una API
    return of(this.mockData).pipe(delay(500));
  }
}