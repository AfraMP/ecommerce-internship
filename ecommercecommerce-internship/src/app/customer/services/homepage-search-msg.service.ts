import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HomepageSearchMsgService {
  private messageSource = new BehaviorSubject('default msg');
  private category = new BehaviorSubject('default');
  private popUp = new BehaviorSubject('default');
  currentMessage = this.messageSource.asObservable();
  currentCategoryMsg = this.category.asObservable();
  currentPopUp = this.popUp.asObservable();
  constructor() { }
  changeMessage(cat_id) {
    this.messageSource.next(cat_id);
  }
  changeCategoryMsg(Category_name) {
    this.category.next(Category_name);
  }
  changePopUp(value) {
    this.popUp.next(value);
  }
}
