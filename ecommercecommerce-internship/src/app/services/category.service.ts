import { Injectable } from '@angular/core';
import {HttpClient } from '@angular/common/http';
import { Category } from '../module/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  baseURL = 'http://localhost/project_php/Category/'
  constructor(private http: HttpClient) { }
  getCategory() {
    return this.http.get<Category[]>(this.baseURL + 'viewCategory.php');
  }
  addCategory(category: Category) {
    return this.http.post(this.baseURL + 'addCategory.php', category);
  }
  getCategoryById(Category_ID : number) {
    return this.http.get<Category[]>(this.baseURL + 'getCategoryById.php?Category_ID=' + Category_ID);
  }
  getCategoryByName(Category : string) {
    return this.http.get<Category[]>(this.baseURL + 'getCategoryById.php?Category=' + Category);
  }
  updateCategory(category) {
    return this.http.put(this.baseURL + 'updateCategory.php?Category_ID=' + category.Category_ID, category);
  }
  deleteCategory(Category_ID:number) {
    return this.http.delete(this.baseURL + 'deleteCategory.php?Category_ID=' + Category_ID);
  }

  getBrands() {
    return this.http.get<Category[]>('http://localhost/Angular_register/Brand/brand_view.php');
  }
  
}
