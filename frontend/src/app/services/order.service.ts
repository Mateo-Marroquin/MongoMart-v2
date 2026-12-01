import { HttpClient } from '@angular/common/http';
import {inject, Injectable, signal} from '@angular/core';
import { Observable } from 'rxjs';
import {Order} from '../interfaces/order.interface';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/orders';

  private _orders = signal<Order[]>([]);
  readonly orders = this._orders.asReadonly();

  constructor() {
    this.loadOrders();
  }

  loadOrders() {
    this.http.get<Order[]>(this.apiUrl).subscribe({
      next: (data) => this._orders.set(data),
      error: (err) => console.error('Error al cargar órdenes:', err),
    });
  }

  getOrderById(id: string): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${id}`);
  }

  createOrder(order: Order): Observable<Order> {
    const payload = {
      ...order,
      items: order.items.map(item => ({
        quantity: item.quantity,
        product: {
          ...item.product,
          id: item.product._id,
        },
      })),
    };

    return this.http.post<Order>(this.apiUrl, payload);
  }

}
