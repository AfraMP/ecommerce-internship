import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Customer } from '../module/customer';
import { CustomerService } from '../services/customer.service';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';

@Component({
  selector: 'app-customer-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {
  forgotForm :FormGroup;
  customer:Customer[];
  set_value = 1;
  
  constructor(private formBuilder:FormBuilder, private customerService:CustomerService,
              private homepageSearchMsgService:HomepageSearchMsgService) { }

  ngOnInit(): void {
    this.forgotForm = this.formBuilder.group({
      email:['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    });
  }
  onSubmit() {
    this.customerService.getUserByEmail(this.forgotForm.value.email).subscribe((data:any)=>{
      if(data == null) {
        alert("You are not registered");
      }
      else {
        if(this.forgotForm.value.password == this.forgotForm.value.confirmPassword) {
          this.customerService.updatePassword(this.forgotForm.value).subscribe(data=>{
            alert("Your password has been reset successfully! Login with the new password");
            this.set_value += 2;
          });
        }
        else {
          alert("Password and confirm password don't match")
        }
      }
    });
  }
  close() {
    this.set_value = 0;
    this.homepageSearchMsgService.changePopUp(this.set_value); 
  }
}
