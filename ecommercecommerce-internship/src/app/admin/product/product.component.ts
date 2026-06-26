import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../module/product';
import { CategoryService } from '../../services/category.service';
import { Category } from 'src/app/module/category';
import {DomSanitizer} from '@angular/platform-browser';
import { ProductUpdateService } from '../services/product-update.service';

@Component({
  selector: 'app-product',
  template:`
  {{msg}}
  `,
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  token = null; 
  msg;
  addProduct = 0;
  userId = null;
  category:Category[];
  product:Product[];
  public selectedFile=[];
  message = '';
  filesAmount;
  imgURL=[];
  photo:Blob;
  uploadType:string;
  ProductValue;
  length;
  CurrentPage=1;
  buttons;
  pagination;
  lastproduct;
  params;
  addProductForm : FormGroup;
  constructor(private router:Router, private formBuilder: FormBuilder,
    private productService: ProductService, private categoryService:CategoryService,
    private domSanitizer: DomSanitizer, private productUpdateService:ProductUpdateService) { }

  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.productUpdateService.currentMessage.subscribe(msg=>this.msg = msg);
    this.addProductForm = this.formBuilder.group({
      Category:['', [Validators.required]],
      Brand:['', Validators.required],
      Product_ID:['', [Validators.required]],
      Product_name:['', [Validators.required]],
      price:['', [Validators.required]],
      Quantity:['', [Validators.required]],
      Description:['', [Validators.required]],
      discount:['',Validators.required],
      file:[null,Validators.required]
  });
  this.productService.getProduct().subscribe(data=>{
    this.product = data;
    this.length = data.length;
    this.params = {
      noofarticles:this.length,
      articleperpage:8,
      currentPage:this.CurrentPage,
      noofbtn:1
    }
    this.pagination = this.createPagination(this.params);
    this.product.forEach(contents=>{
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
  });
}
else {
  this.router.navigate(['adminLogin']);
}

  }
  
  createPagination = (params)=>{
    const {
      noofarticles,
      articleperpage,
      currentPage,
      noofbtn
    } = this.params;
    this.lastproduct = currentPage*articleperpage;
    const noofpages = Math.ceil(noofarticles/articleperpage);
    if(currentPage > noofpages || currentPage<1) return {
      pagination:[],
      currentPage,
    }
    this.buttons=Array(noofpages).fill(1).map((e, i)=>e+i);
    const sideButtons = noofbtn%2===0?noofbtn/2:(noofbtn-1)/2;
    const calculLeft = (rest = 0)=>{
      return {
        array:this.buttons.slice(0, currentPage - 1).reverse().slice(0,sideButtons * rest).reverse(),
        rest:function() {
          return sideButtons - this.array.length
        }
      };
    };
    const calculRight = (rest = 0)=>{
      return {
        array:this.buttons.slice(currentPage).slice(0,sideButtons*rest),
        rest:function() {
          return sideButtons - this.array.length
        }
      };
    };
    const leftButtons = calculLeft(calculRight().rest()).array;
    const rightButtons = calculRight(calculLeft().rest()).array;
    return {
      pagination:[...leftButtons, currentPage,...rightButtons],
      currentPage,
      
    } 
  };
  nextpage(event) {
    this.CurrentPage = event;
    this.params = {
      noofarticles:this.length,
      articleperpage:8,
      currentPage:this.CurrentPage,
      noofbtn:1
    }
    this.pagination = this.createPagination(this.params);
  }
  close() {
    this.addProduct = 0;
  }
  update(Product_ID) {
    this.productUpdateService.changeMessage(Product_ID);
    this.addProduct = 2;
  }
  delete(Product_ID) {
    this.productService.deleteProduct(Product_ID).subscribe(data=>{
      window.location.reload();
      setTimeout(this.message="Product deleted successfully", 5000);
    });
  }
  newProduct() {
    this.addProduct = 1;
    this.categoryService.getCategory().subscribe(data=>{
      this.category = data;
    });
  }
  public onFileChange(event) {
    let reader = new FileReader();
      this.filesAmount = event.target.files.length;
      for(let i=0; i<this.filesAmount; i++) {
        if(this.selectedFile.length<4) {
        this.selectedFile.push(event.target.files[i]);
        reader.readAsDataURL(event.target.files[i]);
        reader.onload = (event2) => {
          this.imgURL.push(reader.result);
          this.filesAmount = this.selectedFile.length;
        };
      }
      else {
        alert("image uploads cannot exceed 4");
        break;
      }
    }
    
  }
  deleteButtonEvent(event) {
    this.imgURL.splice(event.id, 1);
    this.selectedFile.splice(event.id, 1);
    this.filesAmount -= 1;
  }
  onUpload(event) {
    this.ProductValue = event;
    if(this.addProductForm.value.Product_ID == '') {
      this.message = 'Enter a valid Product ID';
    }
    else {
      this.message = 'file uploaded';
      const uploadData = new FormData();
      for(let i=0;i<this.selectedFile.length; i++) {
      uploadData.append("myFile[]", this.selectedFile[i]);
      }
      this.productService.addProductImages(event, uploadData).subscribe(res =>{
        this.uploadType = res;
      });
  }
}
  onSubmitProduct() {
    this.productService.addProduct(this.addProductForm.value).subscribe(data=>{
      this.addProduct=0;
      window.location.reload();
    });
    this.message = "Product added successfully";
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['adminLogin']);
  }
}
