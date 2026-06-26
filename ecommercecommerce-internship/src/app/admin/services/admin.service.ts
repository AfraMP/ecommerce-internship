import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Admin } from '../module/admin';
import { ApiResponse } from '../module/api-response';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  baseUrl = "http://localhost/project_php/admin"
  constructor(private http: HttpClient) { }
  
  login(loginData) :Observable<ApiResponse>{
    return this.http.post<ApiResponse>(this.baseUrl + '/login.php', loginData);
  }
  getUser(){
    return this.http.get<Admin[]>(this.baseUrl + '/list.php');
  }
  getUserByEmail(email : string): Observable<ApiResponse>{
    return this.http.get<ApiResponse>(this.baseUrl + '/getUserById.php?email=' + email);
  }
  getUserByUsername(username : string): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.baseUrl + '/getUserById.php?username=' + username);
  }
  getUserById(admin_id:number) {
    return this.http.get<Admin[]>(this.baseUrl + '/getUserById.php?admin_id=' + admin_id);
  }
  addUser(admin: Admin): Observable<ApiResponse>{
    return this.http.post<ApiResponse>(this.baseUrl + '/userRegister.php', admin);
  }
  updatePassword(admin:Admin): Observable<ApiResponse>{
    return this.http.put<ApiResponse>(this.baseUrl + '/updatePassword.php', admin);
  }
  lastLoggedIn(userId, date:string) {
    return this.http.put<ApiResponse>(this.baseUrl + '/lastLoggedIn.php?userId=' + userId, date);
  }
  UploadUserImage(ImageData) {
    return this.http.post(this.baseUrl + '/userRegister.php', ImageData, {responseType:'text'})
  }
  editUserDetails(userId:number, userData) {
    return this.http.post(this.baseUrl + '/updateUserDetails.php?admin_id=' + userId, userData);
  }
  updateUserImage(userId:number, imageData) {
    return this.http.post(this.baseUrl + '/updateUserImage.php?admin_id=' + userId, imageData);
  }
}
