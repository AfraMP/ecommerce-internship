import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerService } from '../services/customer.service';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';

@Component({
  selector: 'app-customerLogin',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  message: any;
  set_value = 1;
  invalidLogin : boolean = false;
  popUp;
  constructor(private formBuilder: FormBuilder, private router : Router,
              private customerService: CustomerService, private homepageMsgService:HomepageSearchMsgService) { }

  ngOnInit(): void {
    this.homepageMsgService.currentMessage.subscribe(popUp=>this.popUp = popUp);
    this.loginForm = this.formBuilder.group({
      username:['', Validators.compose([Validators.required])],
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
    this.customerService.login(loginData).subscribe(( data: any) => {
      this.message = data.message;
      if(data.token != 'failed') {
        window.sessionStorage.setItem('token', data.token); 
        sessionStorage.setItem('loggedUser', data.user);
        sessionStorage.setItem('loggedUserId', data.id);
        this.close();
        window.location.reload();
      }
      else {
        this.invalidLogin = true;
      }
    });
  }
  close() {
    this.set_value = 0;
    this.homepageMsgService.changePopUp(this.set_value);
  }
  forgotPassword() {
    this.set_value = 2;
  }
  register() {
    this.set_value = 3;
  }
}
