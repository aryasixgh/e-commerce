import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';
import { Login } from '../../auth.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  errorMessage: string = '';

  loginBody: Login = { email: '', password: '' };

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}
  onLogin() {
    this.authService.login(this.loginBody).subscribe({
      next: (res) => {
        if (res.data.user.role === 'ADMIN') {
          this.router.navigate(['/admin/product-dashboard']);
        }else{
          this.router.navigate([''])
        }
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      },
    });
  }
}
