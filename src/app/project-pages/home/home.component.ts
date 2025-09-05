import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  constructor(private router: Router) {}

  redirectToProductDetails() {
    console.log("clicked product");
    
    this.router.navigate(['/product-details']);
  }
  redirectToHome() {
    console.log("clicked home");
    this.router.navigate(['/home']);
  }

}
