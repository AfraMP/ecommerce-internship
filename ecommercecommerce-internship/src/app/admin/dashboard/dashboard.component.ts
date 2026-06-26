import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../customer/services/customer.service';
import { AdminService } from '../services/admin.service';
import { ProductService } from '../../services/product.service';
import { OrderService }  from '../../services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  token = null;
  userId = null;
  latestCustomer:object;
  customerCount = 0;
  adminCount = 0;
  productCount = 0;
  orderCount = 0;
  dashboard;
  constructor(private customerService:CustomerService, private router:Router,
    private adminService:AdminService, private productService:ProductService,
    private orderService:OrderService) { }

  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.dashboard = 1;
    this.userId = sessionStorage.getItem('loggedUserId');
    if(this.userId != null){
      this.customerService.getLatestUser().subscribe(data=>{
        this.latestCustomer = data;
      });
      this.orderService.getOrders().subscribe(data=>{
        data.forEach(elem=>{
        this.productService.getProductById(elem['Product_ID']).subscribe(data=>{
          this.orderCount += Number(data[0]['Ordered_count']);
        });
      });
      });
      this.customerService.getUser().subscribe(data=>{
        this.customerCount = Object.keys(data).length;
      });
      this.adminService.getUser().subscribe(data=>{
        this.adminCount = Object.keys(data).length;
      });
      this.productService.getProduct().subscribe(data=>{
        this.productCount = Object.keys(data).length;
      })
    }
  }
  else {
    this.router.navigate(['adminLogin']);
  }
  }
  customerView() {
    this.router.navigate(['/adminCustomer'])
  }
  viewCustomer() {
    this.router.navigate(['viewCustomer']);
  }
  inactivityTime = function() {
    var time;
    window.onload = resetTimer;
    document.onmousemove = resetTimer;
    document.onkeypress = resetTimer;
    function resetTimer() {
      clearTimeout(time);
      time = setTimeout(this.logout, 1000);
    }
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['adminLogin']);
  }
}
