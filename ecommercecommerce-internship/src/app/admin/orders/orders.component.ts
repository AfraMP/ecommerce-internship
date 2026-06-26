import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../module/order';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  userId = null;
  token = null;
  order:Order[];
  constructor(private router:Router, private orderService:OrderService) { }

  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.userId = sessionStorage.getItem('token');
    this.orderService.getOrders().subscribe(data=>{
      this.order = data;
    });
    }
    else {
      this.router.navigate(['adminLogin']);
    }
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['adminLogin']);
  }
}
