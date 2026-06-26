import { Injectable } from '@angular/core';
import { Product } from '../module/product';
import { Category } from '../module/category';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  baseURL = 'http://localhost/project_php/product/';
  constructor(private http: HttpClient) { }
  getProduct() {
    return this.http.get<Product[]>(this.baseURL + 'viewProduct.php');
  }
  addProduct(product : Product) {
    return this.http.post(this.baseURL + 'insertProduct.php', product);
  }
  addProductImages(Product_ID:number, imageData) {
    return this.http.post(this.baseURL + 'insertProduct.php?Product_ID=' + Product_ID, imageData, {responseType:'text'});
  }
  getProductById(Product_ID : number) {
    return this.http.get<Product[]>(this.baseURL + 'viewProduct.php?Product_ID=' + Product_ID);
  }
  getImage(Product_ID : number) : Observable<Blob> {
    return this.http.get('http://localhost/project_php/product/getImage.php?Product_ID=' + Product_ID, {responseType:'blob'});
  }
  updateImages(Product_ID, uploadImage) {
    return this.http.post(this.baseURL + 'UpdateImage.php?Product_ID=' + Product_ID , uploadImage, {responseType:'text'});
  }
  updateProduct(data : Product) {
    return this.http.put(this.baseURL + 'updateProduct.php', data, {responseType:'text'});
  }
  getAllImages(Product_ID : number, i : number) : Observable<Blob> {
    return this.http.get(this.baseURL + 'getAllImages.php?Product_ID=' + Product_ID + '&i=' + i, {responseType:'blob'});
  }
  deleteProduct(Product_ID : number) {
    return this.http.delete(this.baseURL + 'deleteProduct.php?Product_ID=' + Product_ID);
  }
  getUniqueBrandNames(category_ID:number) {
    return this.http.get<Product[]>(this.baseURL + 'uniquebrand_names.php?Category_ID='+category_ID);
  }
  getProductByCategoryId(Category_ID : number) {
    return this.http.get<Category[]>(this.baseURL + 'getProductByCategoryId.php?Category_ID=' + Category_ID);
  }
  newArrival() {
    return this.http.get<Product[]>(this.baseURL + 'newArrival.php');
  }
  getAllUniqueBrand() {
    return this.http.get<Product[]>(this.baseURL + 'uniquebrand_names.php');
  }
  updateQuantity(Product_ID, data) {
    return this.http.put(this.baseURL + 'updateQuantity.php?Product_ID=' + Product_ID, data);
  }
}
