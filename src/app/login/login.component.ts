import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {



  userName = '';
  rollNumber = '';
  constructor(private router: Router) {}

  login() {
    if(this.userName.trim()) {
      localStorage.setItem('userName', this.userName);
      this.router.navigate(['/quiz']);
    }
  }
}


