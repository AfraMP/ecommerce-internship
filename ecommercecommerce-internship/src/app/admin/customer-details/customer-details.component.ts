import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/customer/services/customer.service';
import { Customer } from '../../customer/module/customer';

@Component({
  selector: 'app-customer-details',
  templateUrl: './customer-details.component.html',
  styleUrls: ['./customer-details.component.css']
})
export class CustomerDetailsComponent implements OnInit {
  userId = null;
  token = null;
  customer:Customer[];
  constructor(private router:Router, private customerService:CustomerService) { }

  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.userId = sessionStorage.getItem('token');
    this.customerService.getUser().subscribe(data=>{
      this.customer = data;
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
