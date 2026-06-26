import { Component, OnInit } from '@angular/core';
import { ProductService } from './../../services/product.service';
import { Product } from './../../module/product';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../module/category';
import { Router } from '@angular/router';
import {DomSanitizer} from '@angular/platform-browser';
import { HomepageSearchMsgService } from '../services/homepage-search-msg.service';

declare var heey;
var i;
@Component({
  selector: 'app-special-offer',
  templateUrl: './special-offer.component.html',
  styleUrls: ['./special-offer.component.css']
})
export class SpecialOfferComponent implements OnInit {
  cat_id;
  product:Product[];
  discount_product = [];
  newArrival = [];
  category: Category[];
  userDisplayname:string='';
  content: any[] = [];
  filter_category_id : string;
  filter_category: Int32Array;
  filterForm : FormGroup;
  product_set: boolean = false;
  product_value: any[] = [];
  filter_set : boolean =false;
  imgURL=[];
  offer:Boolean=false;
  priceFilter_set = '';
  photo:Blob;
  dateToday;
  flag = 0;
  uniqueBrand_names ;
  register_pop;
  login_pop = 0;
  constructor(private productService: ProductService, private formBuilder: FormBuilder,
              private categoryService:CategoryService, private homepageMsgService:HomepageSearchMsgService,
              private router: Router, private domSanitizer:DomSanitizer) { }

  ngOnInit() {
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
    const today = new Date();
    this.dateToday = today.getDate();
    this.filterForm = this.formBuilder.group({
    speak : ['']
    });
    this.productService.getProduct().subscribe((data:Product[])=>{
      this.product = data;
      this.productService.getProductById(data['Product_ID']).subscribe((data:Product[])=>{
        this.getImagesAndDetails(this.product, data);
    });
      data.forEach(element => {
        if(element['discount'] != 0) {
          this.productService.getProductById(element['Product_ID']).subscribe((data:Product[])=>{
            this.getImagesAndDetails(this.discount_product, data);
        });
        }
      });
    });
    this.categoryService.getCategory().subscribe(data=>{
      this.category = data;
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
          this.filter_set = false;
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
  getImagesAndDetails(content, data) {
    data.forEach(list=>{
      if(list['Quantity'] != 0) {
      content.push(list);
      this.filter_set = true;
        content.forEach(contents=>{
          this.categoryService.getCategoryById(contents['Category_ID']).subscribe(data=>{
            contents['Category'] = data['Category'];
          });
          this.productService.getImage(contents['Product_ID']).subscribe(res=>{
            this.photo = res;
            var reader : FileReader = new FileReader();
            reader.onloadend = e=>{
              contents['image'] = (this.domSanitizer.bypassSecurityTrustUrl(<string>reader.result));
            } 
            reader.readAsDataURL(this.photo);
          }); 
        });
      }
    });
  }
  onClickOfShop() {
    this.homepageMsgService.changeMessage('default msg');
    this.homepageMsgService.changeCategoryMsg('default');
  }
  category_side(Category_ID) {
    this.homepageMsgService.changeCategoryMsg(Category_ID);
    this.router.navigate(['shop']);
  }
  onClickProduct(Product) {
    this.router.navigate(['/productDescription', Product.Product_ID]);
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['/homepage']);
  }
}
