import { Component, OnInit } from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import { HomepageSearchMsgService } from './../services/homepage-search-msg.service';
import { ProductService } from './../../services/product.service';
import { Product } from './../../module/product';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../module/category';
import { Router } from '@angular/router';

declare var heey;
var i;

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {
  uniqueBrand_names : Product[];
  product:Product[];
  content: any[] = [];
  category:Category[];
  priceFilter_set = '';
  filterForm : FormGroup;
  product_value: any[] = [];
  photo:Blob;
  userDisplayname = null;
  Product_not_found = 0;
  login_pop = 0;
  register_pop;
  constructor(private homepageMsgService:HomepageSearchMsgService, private productService:ProductService,
    private domSanitizer:DomSanitizer, private formBuilder:FormBuilder, 
    private categoryService:CategoryService, private router:Router) { }

  ngOnInit(): void {
    this.userDisplayname = sessionStorage.getItem('loggedUser');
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
    this.homepageMsgService.currentCategoryMsg.subscribe(Category_ID=>{
      if(Category_ID != 'default') {
        this.productService.getProductByCategoryId(Number(Category_ID)).subscribe(data=>{
          this.content = [];
          this.getImagesAndDetails(this.content, data);
        });
      }
      else {
        this.homepageMsgService.currentMessage.subscribe(cat_id=>{
          if(cat_id == 'default msg') {
            this.productService.getProduct().subscribe((data:Product[])=>{
              this.content = [];
              this.getImagesAndDetails(this.content, data);
              this.productService.getAllUniqueBrand().subscribe(data=>{
                this.uniqueBrand_names = data;
              });
            });
          }
          else {
            this.productService.getUniqueBrandNames(Number(cat_id)).subscribe(Product_names=>{
                this.uniqueBrand_names = Product_names;
            });
            this.productService.getProductByCategoryId(Number(cat_id)).subscribe((data:Product[])=>{
              this.content = [];
              this.getImagesAndDetails(this. content, data);
            });
          }
        });
      }
    });
    this.productService.getProduct().subscribe((data:Product[])=>{
      this.product = data;
    });
    this.categoryService.getCategory().subscribe((data: Category[])=>{
      this.category = data;
    });
  }
  filter() {
    heey();
  }
  search(){
    this.content = [];
    var inputData = document.getElementsByTagName('input')[0].value;
    if( inputData =='') {
      this.router.navigate(['homepage']);
    }
    else {
      this.categoryService.getCategoryByName(inputData.toLowerCase()).subscribe(data=>{
        if(data == null) {
          this.Product_not_found= 1;
          this.filterForm.value.speak="";
        }
        else {
          this.Product_not_found = 0;
          this.productService.getUniqueBrandNames(data['Category_ID']).subscribe(Product_names=>{
            this.uniqueBrand_names = Product_names;
          });
          this.productService.getProductByCategoryId(data['Category_ID']).subscribe((data:Product[])=>{
            this.content = [];
            this.getImagesAndDetails(this.content, data);
          });
        }
      });
    }
  }
  getImagesAndDetails(content, data) {
    data.forEach(list=>{
      if(list['Quantity'] != 0) {
      content.push(list);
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
  category_side(Category_ID) {
    document.getElementsByTagName("select")[2].value = Category_ID;
    this.uniqueBrand_names = [];
    this.productService.getUniqueBrandNames(Category_ID).subscribe(data=>{
      this.uniqueBrand_names = data;
    });
    this.productService.getProductByCategoryId(Category_ID).subscribe(data=>{
      this.content = [];
      this.getImagesAndDetails(this.content, data);
      this.priceFilter(this.priceFilter_set);
    });
  }
  getBrand(Brand_name) {
    this.content = [];
    this.product.forEach(list=>{
      if(Brand_name == list['Brand']) {
        this.productService.getProductById(list['Product_ID']).subscribe(data=>{
          this.getImagesAndDetails(this.content, data);
          this.priceFilter(this.priceFilter_set);
        });
      }
    });
  }
  priceFilter(event) {
    this.priceFilter_set = event;
    switch(event) {
      case "low": {
        this.content = this.content.sort(
          (low, high) => low.price - high.price
        );
        break;
      }
      case "high": {
        this.content = this.content.sort(
          (low, high) => high.price - low.price
        );
        break;
      }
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
