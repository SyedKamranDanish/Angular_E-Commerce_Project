import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LogServiceService } from '../../service/log-service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private fb: FormBuilder, private loginService: LogServiceService, private router: Router) {
  }

  loginForm = new FormGroup({
    "userEmail": new FormControl("", [Validators.required,  Validators.pattern('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')]),
    "userPassword": new FormControl("", [
      Validators.required,
      Validators.minLength(6)
    ]),
  });
  
  onLogin() {
    const useremail = this.loginForm.get('userEmail')?.value ?? '';
    const userpassword = this.loginForm.get('userPassword')?.value!;
    
    console.log("UserEmail received from Form is :" + useremail + " Password Received from Form is :" + userpassword);
    
    // Retrieve the stored user data from local storage
    const storedUser = localStorage.getItem('user');
    
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.userEmail === useremail && user.userPassword === userpassword) {
        alert('Sign in successful!');
        this.router.navigate(['/home']);
      } else {
        alert('Invalid email or password.');
      }
    } else {
      alert('No registered user found. Please register first.');
    }
  }
}
