import { Component, OnInit } from '@angular/core';
import { ProductService } from './../../services/product.service';
import { Product } from './../../module/product';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../services/cart.service';
import { Cart} from '../module/cart';
import { OrderService } from '../../services/order.service';
import { CustomerService } from '../services/customer.service';
import { Router } from '@angular/router';
import {DomSanitizer} from '@angular/platform-browser';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';
declare var heey;
var i;

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
  userId;
  user;
  userDisplayname;
  filterForm:FormGroup;
  login_pop;
  register_pop;
  content =[];
  cat_id;
  cartdata:Cart[];
  photo:Blob;
  cartEmpty:Boolean = false;
  orderForm:FormGroup;
  email;
  Quantity;
  quantity;
  product_data;
  Product_ID;
  Product_name;
  actual_price;
  constructor(private formBuilder: FormBuilder, private router: Router,
    private categoryService:CategoryService, private homepageMsgService:HomepageSearchMsgService,
    private domSanitizer:DomSanitizer, private cartService:CartService,
    private productService:ProductService, private customerService:CustomerService,
    private orderService:OrderService) { }

  ngOnInit(): void {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.userDisplayname = sessionStorage.getItem('loggedUser');
    this.customerService.getUserByUsername(this.userDisplayname).subscribe(data=>{
      this.user = data['firstName'],
      this.email = data['email']
    });
    this.cartService.getProductByUserId(this.userId).subscribe(data=>{
      if(data== []) {
        this.orderService.currentMessage.subscribe(id=>{
          data.forEach(elem=>{
            if(elem['Product_ID'] == id) {
              this.product_data = elem;
            }
          });
        });
        this.Quantity = this.product_data['Quantity'];
        this.actual_price=this.product_data['price'];
        this.email = this.product_data['user_email'];
        this.Product_name = this.product_data['Product_name'];
        this.Product_ID = this.product_data['Product_ID'];
      }
      else {
        this.orderService.currentMessage.subscribe(id=>{
          this.productService.getProductById(Number(id)).subscribe(data=>{
            this.product_data = data[0];
            this.Quantity = 1;
            this.actual_price=this.product_data['price'];
            this.Product_name = this.product_data['Product_name'];
            this.Product_ID = this.product_data['Product_ID'];
          });
        });
      }
    });
    this.orderForm = this.formBuilder.group({
      email:['', Validators.compose([Validators.required])],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      Product_ID: ['', Validators.required],
      Quantity:['', Validators.required],
      payment: ['', Validators.required],
      amount:['', Validators.required]
    });
    this.filterForm = this.formBuilder.group({
      speak : ['']
    });
  }
  register() {
    this.register_pop = 1;
    this.homepageMsgService.changePopUp('default');
    this.homepageMsgService.changePopUp(4);
  }
  login(value = 0) {
    if(value != 0) {
      this.login_pop = value;
      value = 0;
    }
    else {
      if(this.login_pop != 3)
      this.login_pop = 1;
    } 
  }
  remove(event) {
    this.cartService.removeFromCart(this.userId, event).subscribe(data=>{
      window.location.reload();
    });
  }
  viewCatalog() {
    this.router.navigate(['shop']);
  }
  filter() {
    heey();
  }
  search() {
    this.content = [];
    var inputData = document.getElementsByTagName('input')[0].value;
      if( inputData =='') {
        window.location.reload();
      }
      else {
        this.categoryService.getCategoryByName(inputData.toLowerCase()).subscribe(data=>{
          if(data == null) {
            alert("product not found");
            this.filterForm.value.speak="";
          }
          else {
            this.homepageMsgService.changeMessage(data['Category_ID']);
            this.router.navigate(['shop']);
          }
        });
      }
  }
  updateQuantity() {
    this.orderForm.valueChanges.subscribe(value =>{
      this.Quantity = this.orderForm.value.Quantity;
      this.actual_price = this.product_data['price'] * this.orderForm.value.Quantity;
    });
  }
  order() {
    this.product_data = {
      Quantity : this.orderForm.value.Quantity,
      email : this.email,
      Product_ID : this.Product_ID,
      price : this.actual_price,
      payment : this.orderForm.value.payment,
      address : this.orderForm.value.address,
      phone : this.orderForm.value.phone,
      userId : this.userId
    }
        this.productService.getProductById(this.Product_ID).subscribe(elem=>{
          if(elem[0]['Quantity']==0)
            alert("no item")
          else {
            if((elem[0]['Quantity']-this.orderForm.value.Quantity) >= 0)  {
              this.quantity = {
                Quantity: elem[0]['Quantity'] - this.orderForm.value.Quantity,
                Ordered_count:Number(elem[0]['Ordered_count']) + this.orderForm.value.Quantity
              }
              this.productService.updateQuantity(this.Product_ID, this.quantity).subscribe(data=>{
                this.orderService.order(this.product_data).subscribe((data)=>{
                  this.cartService.removeFromCart(this.userId, this.Product_ID).subscribe(product=>{
                    alert('Order placed successfully');
                    this.router.navigate(['/myOrder'])
                  });
                });
              });
            }
            else {
              alert("There's no sufficient product left");
            }
          }
        });
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['/homepage']);
  }
}
