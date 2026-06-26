import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent as AdminLoginComponent, LoginComponent } from './admin/login/login.component';
import { ForgotPasswordComponent as AdminForgotPasswordComponent } from './admin/forgot-password/forgot-password.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { CategoryComponent as AdminCategoryComponent } from './admin/category/category.component';
import { ProductComponent as AdminProductComponent } from './admin/product/product.component';
import { UpdateComponent as AdminUpdateProductComponent } from './admin/product/update/update.component';
import { UserComponent as AdminUserComponent } from './admin/User/user.component';
import { UpdateComponent as AdminUpdateUserComponent } from './admin/User/update/update.component';
import { AddComponent as AdminAddUserComponent } from './admin/User/add/add.component';
import { CustomerDetailsComponent as AdminCustomerDetailsComponent } from './admin/customer-details/customer-details.component';
import { OrdersComponent } from './admin/orders/orders.component';
import { LoginComponent as CustomerLoginComponent } from './customer/login/login.component';
import { ForgotPasswordComponent as CustomerForgotPasswordComponent } from './customer/forgot-password/forgot-password.component';
import { RegisterComponent as CustomerRegisterComponent } from './customer/register/register.component'; 
import { HomepageComponent } from './customer/homepage/homepage.component';
import { ShopComponent } from './customer/shop/shop.component';
import { NewArrivalComponent } from './customer/new-arrival/new-arrival.component';
import { SpecialOfferComponent } from './customer/special-offer/special-offer.component';
import { ProductDescriptionComponent } from './customer/product-description/product-description.component';
import { MyCartComponent } from './customer/my-cart/my-cart.component';
import { OrderComponent } from './customer/order/order.component';
import { MyOrderComponent } from './customer/my-order/my-order.component';

const routes: Routes = [
  {path:'adminLogin', component:AdminLoginComponent},
  {path:'adminForgotPassword', component:AdminForgotPasswordComponent},
  {path:'Dashboard/:id', component:DashboardComponent},
  {path:'adminCategory', component:AdminCategoryComponent},
  {path:'adminProduct', component:AdminProductComponent},
  {path:'adminUpdateProduct/:id', component:AdminUpdateProductComponent},
  {path:'adminUser', component:AdminUserComponent},
  {path:'adminEditUser', component:AdminUpdateUserComponent },
  {path:'adminAddUser', component:AdminAddUserComponent},
  {path:'adminCustomer', component:AdminCustomerDetailsComponent},
  {path:'orderDetails', component:OrdersComponent},
  {path:'login', component:CustomerLoginComponent},
  {path:'forgotPassword', component:CustomerForgotPasswordComponent},
  {path:'register', component:CustomerRegisterComponent},
  {path:'homepage', component:HomepageComponent},
  {path:'shop', component:ShopComponent},
  {path:'newArrival', component:NewArrivalComponent},
  {path:'specialOffer', component:SpecialOfferComponent},
  {path:'productDescription/:id', component:ProductDescriptionComponent},
  {path:'myCart', component:MyCartComponent},
  {path:'order', component:OrderComponent},
  {path:'myOrder', component:MyOrderComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
