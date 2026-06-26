import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from '../services/admin.service';
import { Admin } from '../module/admin';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  token = null;
  userId = null;
  addUser = 0;
  dateToday;
  msg;
  admin:Admin[];
  constructor(private router:Router, private adminService:AdminService) { }

  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    const today = new Date();
    this.dateToday = today.getDate();
    this.userId = sessionStorage.getItem('loggedUserId');
    this.adminService.getUser().subscribe(data=>{
      this.admin = data;
      this.admin.forEach(element => {
        var date = new Date(element['last_Logged_In']);
        element['date'] = date.getDate();
      });
    });
  }
  else {
    this.router.navigate(['adminLogin']);
  }
  }
  user() {
    this.router.navigate(['adminUser'])
  }
  adduser() {
    this.router.navigate(['adminAddUser']);
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['adminLogin']);
  }
}
