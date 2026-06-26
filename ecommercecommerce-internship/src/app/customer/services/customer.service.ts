import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../module/customer';
import { ApiResponse } from '../module/api-response';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  baseUrl = "http://localhost/project_php/customer";
  constructor(private http: HttpClient) { }
  
  login(loginData) :Observable<ApiResponse>{
    return this.http.post<ApiResponse>(this.baseUrl + '/login.php', loginData);
  }
  getUser() {
    return this.http.get<Customer[]>(this.baseUrl + '/list.php');
  }
  getUserByUsername(username : string): Observable<ApiResponse>{
    return this.http.get<ApiResponse>(this.baseUrl + '/getUserById.php?username=' + username);
  }
  getUserByEmail(email : string): Observable<ApiResponse>{
    return this.http.get<ApiResponse>(this.baseUrl + '/getUserById.php?email=' + email);
  }
  addUser(user: Customer): Observable<ApiResponse>{
    return this.http.post<ApiResponse>(this.baseUrl + '/userRegister.php', user);
  }
  getLatestUser(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.baseUrl + '/getLatestUser.php');
  }
  updatePassword(user:Customer): Observable<ApiResponse>{
    return this.http.put<ApiResponse>(this.baseUrl + '/updatePassword.php', user)
  }
}
