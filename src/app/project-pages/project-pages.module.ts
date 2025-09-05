import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjectPagesRoutingModule } from './project-pages-routing.module';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { PasswordUpdateComponent } from './password-update/password-update.component';
import { HomeComponent } from './home/home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { PaymentsComponent } from './payments/payments.component';


@NgModule({
  declarations: [
    LoginComponent,
    RegisterComponent,
    PasswordUpdateComponent,
    ProductDetailsComponent,
    HomeComponent,
    ProductDetailsComponent,
    PaymentsComponent
  ],
  imports: [
    CommonModule,
    ProjectPagesRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    LoginComponent,
    RegisterComponent,
    PasswordUpdateComponent,
    ProductDetailsComponent,
    HomeComponent
  ]
})
export class ProjectPagesModule { }
