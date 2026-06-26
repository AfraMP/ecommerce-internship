import { Component, OnInit } from '@angular/core';
import {FormGroup, FormBuilder, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import { Admin } from '../module/admin';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {
  forgotForm :FormGroup;
  admin:Admin[];
  av;
  constructor(private formBuilder:FormBuilder, private adminService:AdminService,
              private router:Router) { }

  ngOnInit(): void {
    this.forgotForm = this.formBuilder.group({
      email:['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    });
  }
  onSubmit() {
    this.adminService.getUserByEmail(this.forgotForm.value.email).subscribe((data:any)=>{
      if(data == null) {
        alert("You are not registered");
      }
      else {
        if(this.forgotForm.value.password == this.forgotForm.value.confirmPassword) {
          this.adminService.updatePassword(this.forgotForm.value).subscribe(data=>{
            alert("Your password has been reset successfully! Login with the new password");
            this.router.navigate(['adminLogin']);
          });
        }
        else {
          alert("Password and confirm password don't match")
        }
      }
    });
  }
}
