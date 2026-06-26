import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent as AdminLoginComponent } from './admin/login/login.component';
import { ForgotPasswordComponent as AdminForgotPasswordComponent} from './admin/forgot-password/forgot-password.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { CategoryComponent as AdminCategoryComponent} from './admin/category/category.component';
import { ProductComponent as AdminProductComponent } from './admin/product/product.component';
import { UpdateComponent as AdminUpdateProductComponent} from './admin/product/update/update.component';
import { AddComponent as AdminAddUserComponent } from './admin/User/add/add.component';
import { UserComponent as AdminUserComponent } from './admin/User/user.component';
import { UpdateComponent as AdminUpdateUserComponent} from './admin/User/update/update.component';
import { CustomerDetailsComponent } from './admin/customer-details/customer-details.component';
import { LoginComponent } from './customer/login/login.component';
import { ForgotPasswordComponent } from './customer/forgot-password/forgot-password.component';
import { RegisterComponent as CustomerRegisterComponent } from './customer/register/register.component';
import { HomepageComponent } from './customer/homepage/homepage.component';
import { SliderComponent } from './customer/homepage/slider/slider.component';
import { ShopComponent } from './customer/shop/shop.component';
import { NewArrivalComponent } from './customer/new-arrival/new-arrival.component';
import { ProductDescriptionComponent } from './customer/product-description/product-description.component';
import { SpecialOfferComponent } from './customer/special-offer/special-offer.component';
import { MyCartComponent } from './customer/my-cart/my-cart.component';
import { OrderComponent } from './customer/order/order.component';
import { MyOrderComponent } from './customer/my-order/my-order.component';
import { OrdersComponent } from './admin/orders/orders.component';

@NgModule({
  declarations: [
    AppComponent,
    AdminLoginComponent,
    AdminForgotPasswordComponent,
    DashboardComponent,
    AdminCategoryComponent,
    AdminProductComponent,
    AdminUpdateProductComponent,
    AdminAddUserComponent,
    AdminUserComponent,
    AdminUpdateUserComponent,
    CustomerDetailsComponent,
    LoginComponent,
    ForgotPasswordComponent,
    CustomerRegisterComponent,
    HomepageComponent,
    SliderComponent,
    ShopComponent,
    NewArrivalComponent,
    ProductDescriptionComponent,
    SpecialOfferComponent,
    MyCartComponent,
    OrderComponent,
    MyOrderComponent,
    OrdersComponent,    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
