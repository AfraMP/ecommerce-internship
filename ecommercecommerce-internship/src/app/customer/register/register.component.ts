import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CustomerService } from '../../customer/services/customer.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';

@Component({
  selector: 'app-customer-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  constructor(private formBuilder: FormBuilder, private customerService: CustomerService,
              private http: HttpClient, private router: Router, private homepageMsgService:HomepageSearchMsgService) { }
    public selectedFile;
    public event1;
    imgURL: any;
    receivedImageData: any;
    base64Data: any;
    convertedData: any;
    set_value = 1;
    popUp;
    addForm: FormGroup;
    token : any;
  ngOnInit() {
    this.addForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
      });
  }
  onSubmit(){
    this.homepageMsgService.currentMessage.subscribe(popUp=>this.popUp = popUp);
    this.customerService.getUserByEmail(this.addForm.value.email).subscribe(data=>{
      if(data != null) {
        alert('Account already exists');
      }
      else {
        this.customerService.getUserByUsername(this.addForm.value.username).subscribe(data=>{
          if(data != null) {
            alert('Username already taken');
          }
          else {
            this.customerService.addUser(this.addForm.value).subscribe( data =>{
              alert("You are registered successfully!");
              this.set_value += 2},
              err=>console.log(err)
            );
          }
        });
      }
    });
  }
  close() {
    this.set_value = 2;
    this.homepageMsgService.changePopUp(this.set_value); 
  }
}
