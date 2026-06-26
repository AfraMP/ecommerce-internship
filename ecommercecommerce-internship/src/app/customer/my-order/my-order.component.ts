import { Component, OnInit } from '@angular/core';
import { ProductService } from './../../services/product.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../services/cart.service';
import { Order } from '../../module/order';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';
declare var heey;

@Component({
  selector: 'app-my-order',
  templateUrl: './my-order.component.html',
  styleUrls: ['./my-order.component.css']
})
export class MyOrderComponent implements OnInit {
  userId;
  userDisplayname;
  filterForm:FormGroup;
  login_pop;
  register_pop;
  content =[];
  cat_id;
  Product_ID;
  orderdata:Order[];
  photo:Blob;
  quantity;
  orderEmpty:Boolean = false;
  constructor(private formBuilder: FormBuilder, private router: Router,
    private categoryService:CategoryService, private homepageMsgService:HomepageSearchMsgService,
    private domSanitizer:DomSanitizer, private cartService:CartService,
    private productService:ProductService, private orderService:OrderService) { }

  ngOnInit(): void {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.userDisplayname = sessionStorage.getItem('loggedUser');
    this.homepageMsgService.currentMessage.subscribe(cat_id=>this.cat_id = cat_id);
    this.homepageMsgService.currentPopUp.subscribe(data=>{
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
    this.filterForm = this.formBuilder.group({
      speak : ['']
    });
    this.orderService.getOrderByUserId(this.userId).subscribe((data:Order[])=>{
      this.orderdata = data;
      if(this.orderdata.length != 0) {
        this.orderdata.forEach((order)=>{
          this.productService.getProductById(order['Product_ID']).subscribe(data=>{
            order['Description'] = data[0]['Description'];
            order['discount'] = data[0]['discount'];
          });
          this.productService.getImage(order['Product_ID']).subscribe(res=>{
            this.photo = res;
            var reader : FileReader = new FileReader();
            reader.onloadend = e=>{
              order['images']=this.domSanitizer.bypassSecurityTrustUrl(<string>reader.result);
            } 
            reader.readAsDataURL(this.photo);
          });   
        });
      }
      else {
        this.orderEmpty = true;
      }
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
  cancel(event) {
    this.productService.getProductById(event['Product_ID']).subscribe(data=>{
      
      this.quantity = {
        Quantity:Number(data[0]['Quantity']) + Number(event['Quantity']),
        Ordered_count:Number(data[0]['Ordered_count']) - Number(event['Quantity']) ,
      }
      this.productService.updateQuantity(event['Product_ID'], this.quantity).subscribe(data=>{
        this.orderService.cancelOrder(this.userId, event['Product_ID']).subscribe(data=>{
          window.location.reload();
        });
      });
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
  onClickProduct(Product) {
    this.router.navigate(['/productDescription', Product.Product_ID]);
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['/homepage']);
  }
}
