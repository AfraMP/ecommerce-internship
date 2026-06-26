import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Order } from '../module/order';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  baseURL = 'http://localhost/project_php/order/'
  private messageSource = new BehaviorSubject('default msg');
  currentMessage = this.messageSource.asObservable();
  constructor(private http:HttpClient) { }
  changeMessage(id) {
    this.messageSource.next(id);
  }
  order(orderDetails) {
    return this.http.post(this.baseURL + 'order.php', orderDetails);
  }
  getOrders() {
    return  this.http.get<Order[]>(this.baseURL + 'order_view.php');
  }
  getOrderById(user_Id, Product_id) {
    return this.http.get<Order[]>(this.baseURL + 'order_view.php?userId=' + user_Id + '&Product_ID=' + Product_id)
  }
  getOrderByUserId(user_Id) {
    return this.http.get<Order[]>(this.baseURL + 'order_view.php?userId=' + user_Id);
  }
  cancelOrder(user_Id, Product_ID) {
    return  this.http.delete(this.baseURL  + 'cancelOrder.php?userId=' + user_Id + '&Product_ID=' + Product_ID);
  }
}
