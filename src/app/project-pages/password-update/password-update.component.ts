import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-password-update',
  templateUrl: './password-update.component.html',
  styleUrls: ['./password-update.component.css']
})
export class PasswordUpdateComponent {
  updatePasswordForm: FormGroup;
  userEmail: string = '';
  emailExists: boolean = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.updatePasswordForm = this.fb.group({
      userEmail: ['', [Validators.required, Validators.email]],
      userPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatchValidator });
  }

  ngOnInit(): void {
    // Check if email exists in local storage
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (storedUser.userEmail) {
      this.emailExists = true;
      this.userEmail = storedUser.userEmail;
    }
  }

  passwordsMatchValidator(form: FormGroup) {
    const password = form.get('userPassword')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordsNotMatch: true };
  }

  onUpdatePassword() {
    if (this.updatePasswordForm.valid) {
      // Retrieve values from the form
      const newPassword = this.updatePasswordForm.value.userPassword;

      // Retrieve user from local storage
      let storedUser = JSON.parse(localStorage.getItem('user') || '{}');

      // Check if the email matches the stored email
      if (storedUser.userEmail === this.updatePasswordForm.value.userEmail) {
        // Update the password
        storedUser.userPassword = newPassword;
        localStorage.setItem('user', JSON.stringify(storedUser));
        alert('Password updated successfully!');
        this.router.navigate(['/login']);
      } else {
        alert('Email not found in local storage. Password not updated.');
      }
    }
  }
}
