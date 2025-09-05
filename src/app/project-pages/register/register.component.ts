import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegistrationServiceService } from '../../service/registration-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../model/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {

  userEmail: string = '';

  constructor(
    private fb: FormBuilder,
    private userService: RegistrationServiceService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.userEmail = params['query'];
      this.signupForm.patchValue({ userEmail: this.userEmail }); 
    });
  }

  signupForm: FormGroup = this.fb.group({
    userName: ['', Validators.required],
    userEmail: [''], // userEmail will be updated in ngOnInit
    userPassword: ['', [
      Validators.required,
      Validators.minLength(6),
      Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\\-=\\[\\]{};:\'"\\\\|,.<>\\/?]).{6,}$')
    ]],
    userAddress: ['', Validators.required],
    userPhone: ['', Validators.pattern('^\\d{10}$')]
  });

  onSignUp(): void {
    if (this.signupForm.valid) {
      const user = new User(
        this.signupForm.value.userName,
        this.signupForm.value.userEmail,
        this.signupForm.value.userPassword,
        this.signupForm.value.userAddress,
      );
      
      // Store user data in local storage
      localStorage.setItem('user', JSON.stringify(user));

      this.userService.addUser(user).subscribe(
        response => {
          console.log("User signed up successfully", response);
          this.signupForm.reset(); // Clear the form
          this.router.navigate(['/login']);
        },
        error => {
          console.error("Error signing up user", error);
        }
      );
    }
  }
}
