import { BootstrapOptions, Component } from '@angular/core';
import { AuthService } from '../../auth.service';
import { ResetPassword } from '../../auth.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  imports: [FormsModule, CommonModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css',
})
export class ResetPasswordComponent {
  resetBody: ResetPassword;

  errorMessage: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  passwordType: string = 'password';
  confirmPasswordType: string = 'password';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {
    this.resetBody = {
      email: this.authService.emailToReset,
      otp: '',
      password: '',
      confirmPassword: '',
    };
    console.log('This is the reset body', this.resetBody);
  }

  onShowPassword() {
    this.showPassword = !this.showPassword;
    if (this.showPassword) {
      this.passwordType = 'text';
    } else {
      this.passwordType = 'password';
    }
  }

  onShowConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
    if (this.showConfirmPassword) {
      this.confirmPasswordType = 'text';
    } else {
      this.confirmPasswordType = 'password';
    }
  }

  onResetPassword() {
    this.authService.resetPassword(this.resetBody).subscribe({
      next: (res) => {
        console.log(res.message);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      },
    });
  }
}
