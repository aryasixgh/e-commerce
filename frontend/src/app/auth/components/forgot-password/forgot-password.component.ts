import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, FormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {
  email: string = '';

  errorMessage: string = '';
  otp: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSendOtp() {
    this.authService.forgotPassword(this.email).subscribe({
      next: (res) => {
        this.otp = res.data.otp;
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      },
    });
  }

  onResetPassword() {
    this.authService.emailToReset = this.email;
    this.router.navigate(['/auth/reset-password']);
  }
}
