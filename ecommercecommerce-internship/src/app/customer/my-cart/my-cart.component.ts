import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../services/cart.service';
import { ProductService } from './../../services/product.service';
import { Cart} from '../module/cart';
import { OrderService } from '../../services/order.service';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';
declare var heey;
var i;

@Component({
  selector: 'app-my-cart',
  templateUrl: './my-cart.component.html',
  styleUrls: ['./my-cart.component.css']
})
export class MyCartComponent implements OnInit {
  userId;
  userDisplayname;
  filterForm:FormGroup;
  login_pop;
  register_pop;
  content =[];
  cat_id;
  Product_ID;
  cartdata:Cart[];
  photo:Blob;
  cartEmpty:Boolean = false;

  constructor(private formBuilder: FormBuilder, private router: Router,
    private categoryService:CategoryService, private homepageMsgService:HomepageSearchMsgService,
    private domSanitizer:DomSanitizer, private cartService:CartService,
    private productService:ProductService, private orderService:OrderService) { }

  ngOnInit(): void {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.userDisplayname = sessionStorage.getItem('loggedUser');
    this.orderService.currentMessage.subscribe(id=>this.Product_ID = id);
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
    this.cartService.getProductByUserId(this.userId).subscribe((data:Cart[])=>{
      this.cartdata = data;
      if(this.cartdata.length != 0) {
        this.cartdata.forEach((cart)=>{
          this.productService.getProductById(cart['Product_ID']).subscribe(data=>{
            cart['Description'] = data[0]['Description'];
            cart['discount'] = data[0]['discount'];
          });
          this.productService.getImage(cart['Product_ID']).subscribe(res=>{
            this.photo = res;
            var reader : FileReader = new FileReader();
            reader.onloadend = e=>{
              cart['images']=this.domSanitizer.bypassSecurityTrustUrl(<string>reader.result);
            } 
            reader.readAsDataURL(this.photo);
          });   
        });
      }
      else {
        this.cartEmpty = true;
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
      alert("els")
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
  onClickProduct(Product) {
    this.router.navigate(['/productDescription', Product.Product_ID]);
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
