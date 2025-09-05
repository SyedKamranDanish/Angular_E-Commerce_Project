import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './project-pages/login/login.component';
import { RegisterComponent } from './project-pages/register/register.component';
import { HomeComponent } from './project-pages/home/home.component';
import { PasswordUpdateComponent } from './project-pages/password-update/password-update.component';
import { ProductDetailsComponent } from './project-pages/product-details/product-details.component';
import { PaymentsComponent } from './project-pages/payments/payments.component';
const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: HomeComponent },
  { path: 'password-update', component: PasswordUpdateComponent },
  { path: 'product-details', component: ProductDetailsComponent},
  { path: 'payments', component: PaymentsComponent},
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
