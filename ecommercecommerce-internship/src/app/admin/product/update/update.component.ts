import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../module/product';
import { CategoryService } from '../../../services/category.service';
import { Category } from 'src/app/module/category';
import {DomSanitizer} from '@angular/platform-browser';
import {ActivatedRoute} from '@angular/router';
import { ProductUpdateService } from '../../services/product-update.service';
@Component({
  selector: 'app-update',
  template:`{{msg}}`,
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent implements OnInit {
  msg;
  token = null;
  userId = null;
  Category = '';
  product:Product[];
  category:Category[];
  message = '';
  public selectedFile = [];
  imgURL=[];
  filesAmount=0;
  imgURL_length=0;
  photo:Blob;
  imageName:string='';
  uploadType:string;
  routeParam;
  data;
  deleted_item = [];
  imageURL = [];
  updateProductForm:FormGroup;
  constructor(private router:Router, private formBuilder: FormBuilder,
    private productService: ProductService, private categoryService:CategoryService,
    private domSanitizer: DomSanitizer, private route:ActivatedRoute, 
    private productUpdateService:ProductUpdateService) { }

  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.productUpdateService.currentMessage.subscribe(msg=>this.msg=msg);
    this.updateProductForm = this.formBuilder.group({
      Category:['', [Validators.required]],
      Brand:['', Validators.required],
      Product_ID:['', [Validators.required]],
      Product_name:['', [Validators.required]],
      price:['', [Validators.required]],
      Quantity:['', [Validators.required]],
      Description:['', [Validators.required]]
  });
  this.categoryService.getCategory().subscribe(data=>{
    this.category = data;
  });
  this.productUpdateService.currentMessage.subscribe(msg=>{
    for(var i=1; i<5; i++) {
      this.productService.getAllImages(Number(msg), i).subscribe(res=>{
        this.photo = res;
        if(this.photo.size != 0) {
        var reader : FileReader = new FileReader();
        reader.onloadend = e=>{
          this.imgURL.push(this.domSanitizer.bypassSecurityTrustUrl(<string>reader.result));
          this.filesAmount = this.imgURL.length;
        } 
        reader.readAsDataURL(this.photo);
      }
      });
    }
  this.productService.getProductById(Number(msg)).subscribe((data:any)=>{
    this.categoryService.getCategoryById(data[0]['Category_ID']).subscribe(data=>{
      this.Category = data['Category'];
    });
    this.updateProductForm.patchValue({
      Category : this.Category,
      Product_ID : data[0]['Product_ID'],
      Product_name : data[0]['Product_name'],
      Description : data[0]['Description'],
      price : data[0]['price'],
      Brand : data[0]['Brand'],
      Quantity : data[0]['Quantity']
    });
  });
  });
}
else {
  this.router.navigate(['adminLogin']);
}
  }
  close() {
    window.location.reload();
  }
  public onFileChange(event) {
    this.imgURL=[];
    this.updateProductForm.value.Category = this.Category;
    let reader = new FileReader();
      this.filesAmount = event.target.files.length;
      for(let i=0; i<this.filesAmount; i++) {
        if(this.selectedFile.length<4) {
        this.selectedFile.push(event.target.files[i]);
        reader.readAsDataURL(event.target.files[i]);
        reader.onload = (event2) => {
          this.imageURL.push(reader.result);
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
    this.imageURL.splice(Number(event.id), 1);
    this.selectedFile.splice(event.id, 1);
    this.filesAmount=this.imageURL.length;
  }
  onUpload() {
    this.productUpdateService.currentMessage.subscribe(msg=>{
      this.productService.getProductById(Number(msg)).subscribe(data=>{
        this.data = data;
      });
      if(this.selectedFile.length > 0) {
        const uploadData = new FormData();
        for(let i=0;i<this.selectedFile.length; i++) {
        uploadData.append("myFile[]", this.selectedFile[i]);
        }
        this.productService.updateImages(Number(msg), uploadData).subscribe(res =>{
          alert("Images updated");
        }, err=>console.log(err));
      }
    });
    
  
  }
  onSubmitProduct() {
    this.productService.updateProduct(this.updateProductForm.value).subscribe(data=>{
      alert("Product updated successfully");
      window.location.reload();
      },
      err=>console.log(err)
    );
  }
}
