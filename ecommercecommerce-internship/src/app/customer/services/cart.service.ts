import { Injectable } from '@angular/core';
import { Cart } from '../module/cart';
import {HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  baseURL = 'http://localhost/project_php/Cart/';
  constructor(private http: HttpClient) { }
  addToCart(cart: Cart) {
    return this.http.post(this.baseURL + 'cart_insert.php', cart);
  }
  getProductByUserId(id : number) {
    return this.http.get<Cart[]>(this.baseURL + 'cartViewByUserId.php?userId=' + id);
  }
  removeFromCart(id : number, Product_ID:number) {
    return this.http.get<Cart[]>(this.baseURL + 'removeFromCart.php?userId=' + id + '&Product_ID=' + Product_ID);
  } 
}