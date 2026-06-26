import { Injectable } from '@angular/core';
import {  BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductUpdateService {
  private messageSource = new BehaviorSubject('default msg');
  currentMessage = this.messageSource.asObservable();
  constructor() { }
  changeMessage(msg) {
    this.messageSource.next(msg);
  }
}
