import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Category } from 'src/app/module/category';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  category:Category[];
  addCategory = 0;
  userId = null;
  token = null;
  message:string;
  addCategoryForm : FormGroup;
  updateCategoryForm : FormGroup;
  constructor(private formBuilder: FormBuilder, private categoryService: CategoryService,
              private router: Router) { }

  ngOnInit(): void {
    this.token = sessionStorage.getItem('token');
    if(this.token != null) {
    this.userId = sessionStorage.getItem('loggedUserId');
    this.addCategoryForm = this.formBuilder.group({
      Category_ID : ['', Validators.required],
      Category : ['', Validators.required]
    });
    this.updateCategoryForm = this.formBuilder.group({
      Category_ID : ['', Validators.required],
      Category : ['', Validators.required]
    });
    this.categoryService.getCategory().subscribe(data=>{
      this.category = data;
    });
  }
    else {
      this.router.navigate(['adminLogin']);
    }
  }
  newCategory() {
    this.addCategory = 1;
  }
  close() {
    this.addCategory = 0;
  }
  onSubmitCategory() {
    if(this.addCategoryForm.value.Category_ID == 0) {
      this.message = "Category ID cannot be 0"
    }
    else if(this.addCategoryForm.value.Category == '') {
      this.message = "Enter a Category";
    }
    else {
      this.categoryService.getCategoryById(this.addCategoryForm.value.Category_ID).subscribe(data=>{
        if(data != null)
          this.message = 'The Category ID already exists';
        else
          this.categoryService.addCategory(this.addCategoryForm.value).subscribe((data)=>{
            window.location.reload();
          });
      });
    }
  }
  onUpdate(category) {
    this.addCategory = 2;
    this.updateCategoryForm.patchValue({
      Category_ID: category.Category_ID,
      Category : category.Category
    });
  }
  onUpdateCategory() {
    if(this.updateCategoryForm.value.Category == '')
      this.message = "Enter a valid category";
    else
      this.categoryService.updateCategory(this.updateCategoryForm.value).subscribe(data=>{
        window.location.reload();
      });
  }
  onDelete(Category_ID) {
    this.categoryService.deleteCategory(Category_ID).subscribe(data=>{
      window.location.reload();
    });
  }
  logout() {
    sessionStorage.clear();
    this.router.navigate(['adminLogin']);
  }
}
