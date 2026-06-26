import { Component, OnInit } from '@angular/core';
import { CategoryService } from 'src/app/services/category.service';
import { ProductService} from '../../services/product.service';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { OrderService } from '../../services/order.service';
import {ActivatedRoute} from '@angular/router';
import { FormGroup, FormBuilder } from '@angular/forms';
import {DomSanitizer} from '@angular/platform-browser';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';
import { CustomerService } from '../services/customer.service';
import { from } from 'rxjs';
declare var heey;
var i;

@Component({
  selector: 'app-product-description',
  templateUrl: './product-description.component.html',
  styleUrls: ['./product-description.component.css']
})
export class ProductDescriptionComponent implements OnInit {
  quantityForm:FormGroup;
  userDisplayname:string='';
  userId;
  filterForm;
  sildeButton=0;
  data;
  productData=[];
  photo:Blob;
  imgURL=[];
  category;
  content;
  cat_id;
  brand: object = {};
  quantityUpdate;
  set:Boolean=false;
  login_pop = 0;
  register_pop;
  email = {};
  Product_ID;
  constructor(private productService: ProductService, private homepageSearchMsgService:HomepageSearchMsgService,
              private router: Router, private cartService: CartService, private formBuilder: FormBuilder, 
              private domSanitizer:DomSanitizer, private route:ActivatedRoute, private categoryService:CategoryService,
              private customerService:CustomerService, private orderService:OrderService) { }

  ngOnInit(): void {
    this.userDisplayname = sessionStorage.getItem('loggedUser');
    this.userId = sessionStorage.getItem('loggedUserId');
    this.orderService.currentMessage.subscribe(id=>this.Product_ID = id);
    this.customerService.getUserByUsername(this.userDisplayname).subscribe(data=>{
      this.email = data['email'];
    });
    this.homepageSearchMsgService.currentPopUp.subscribe(data=>{
      if(data == '0') {
        this.login_pop = 3;
      }
      else {
        if( data == '2') {
          this.register_pop = 0;
          this.login_pop  = 3;
        }
      }
    });
    this.homepageSearchMsgService.currentMessage.subscribe(cat_id=>this.cat_id = cat_id);
    this.data = this.route.snapshot.params['id'];
    this.filterForm = this.formBuilder.group({
      speak : ['']
    });
    this.quantityForm = this.formBuilder.group({
      changeQuantity:['1']
    });
    this.productService.getProductById(this.data).subscribe((data:any)=>{
      this.categoryService.getCategoryById(data[0]['Category_ID']).subscribe(data=>{
        this.category = data['Category'];
      });
      this.productData = data;
      if(this.productData[0]['discount'] != 0) 
        this.productData[0]['actual_price'] = (this.productData[0]['price'] - (this.productData[0]['price'] * this.productData[0]['discount'] / 100))*this.quantityForm.value.changeQuantity;
      else
        this.productData[0]['actual_price'] = this.productData[0]['price']*this.quantityForm.value.changeQuantity;
    });
    for(var i=1; i<5; i++) {
      this.productService.getAllImages(this.data, i).subscribe(res=>{
        this.photo = res;
        if(this.photo.size!=0) {
        var reader : FileReader = new FileReader();
        reader.onloadend = e=>{
          this.imgURL.push(this.domSanitizer.bypassSecurityTrustUrl(<string>reader.result));
        } 
        reader.readAsDataURL(this.photo);
        }
      });
    }
  }
  register() {
    this.register_pop = 1;
    this.homepageSearchMsgService.changePopUp('default');
    this.homepageSearchMsgService.changePopUp(4);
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
  filter() {
    heey();
  }
  search(){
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
          this.homepageSearchMsgService.changeMessage(data['Category_ID']);
          this.router.navigate(['shop']);
        }
      });
    }
  }
  abc(event) {
    for(var i=0; i<this.imgURL.length; i++) 
    if(event==i) {
      this.sildeButton=event;
      break;
    }
  }
  onSubmit(id) {
    if(this.userDisplayname == null) {
      this.login_pop = 1;
    }
    else {
      this.cartService.getProductByUserId(this.userId).subscribe(data=>{
        for(var i=0; i<data.length; i++) {
          if(data[i]['Product_ID']==id) {
            this.set = true;
          }
        }
        if(this.set==true) {
          alert('You have already added the product to cart');
          this.router.navigate(['/myCart']);
        }
        else {
          this.brand = {
            Quantity : this.quantityForm.value.changeQuantity,
            email : this.email,
            userId :  this.userId,
            Product_ID : this.productData[0]['Product_ID'],
            Product_name : this.productData[0]['Product_name'],
            price : this.productData[0]['actual_price']
          }
          this.cartService.addToCart(this.brand).subscribe((data)=>{
            alert('Product added successfully');
          });
        }
      });  
    }
  }
  updateQuantity() {
    this.quantityForm.valueChanges.subscribe(value =>{
      this.quantityUpdate = this.quantityForm.value;
      if(this.productData[0]['discount'] != 0) 
        this.productData[0]['actual_price'] = (this.productData[0]['price'] - (this.productData[0]['price'] * this.productData[0]['discount'] / 100))*this.quantityForm.value.changeQuantity;
      else
        this.productData[0]['actual_price'] = this.productData[0]['price']*this.quantityForm.value.changeQuantity;
    });
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['/homepage']);
  }
  onBuy(id) {
    this.orderService.getOrderById(this.userId, id).subscribe(data=>{
      if(data.length == 0) {
        this.orderService.changeMessage(id);
        this.router.navigate(['/order'])
      }
      else {
        alert("Order of the product already placed");
        this.router.navigate(['/myOrder']);
      }
    });
  }
}
  
