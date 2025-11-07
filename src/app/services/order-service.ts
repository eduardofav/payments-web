import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private http: HttpClient){}

  readonly urlApi = "https://localhost:44370"

  getOrders(orderId: string = ''){
    return this.http.get<any>(`${this.urlApi}/order/${orderId}`);
  }

  postOrder(order: Order){
    return this.http.post<any>(`${this.urlApi}/order`, order);
  }

  PayOrder(orderId: string, provider: string){
    return this.http.put<void>(`${this.urlApi}/pay?orderId=${orderId}&provider=${provider}`, null);
  }

  CancelOrder(orderId: string, provider: string){
    return this.http.put<void>(`${this.urlApi}/cancel?orderId=${orderId}&provider=${provider}`, null);
  }
}
