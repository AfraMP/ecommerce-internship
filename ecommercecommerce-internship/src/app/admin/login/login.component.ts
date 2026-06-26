import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  userId;
  message: any;
  invalidLogin : boolean = false;
  constructor(private formBuilder: FormBuilder, private router : Router,
              private adminService: AdminService) { }

  ngOnInit(): void {
    this.userId = sessionStorage.getItem('loggedUserId');
    if(this.userId != null)
      this.router.navigate(['Dashboard/' + this.userId]);
    this.loginForm = this.formBuilder.group({
      username:['', Validators.required],
      password: ['', Validators.required]
    });
  }
onSubmit() {
  if(this.loginForm.invalid) {
    return;
  }
  const loginData = {
    username : this.loginForm.controls.username.value,
    password : this.loginForm.controls.password.value

  };
  this.adminService.login(loginData).subscribe(( data: any) => {
    this.message = data.message;
    if(data.token != 'failed' || data.token == null) {
      window.sessionStorage.setItem('token', data.token); 
      sessionStorage.setItem('loggedUser', data.user);
      sessionStorage.setItem('loggedUserId', data.id);
      this.router.navigate(['Dashboard/' + data.id])
    }
    else {
      this.invalidLogin = true;
    }
  });
}
}
