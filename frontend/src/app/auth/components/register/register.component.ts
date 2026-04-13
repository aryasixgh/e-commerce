import { CommonModule } from '@angular/common';
import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../auth.service';
import { Register } from '../../auth.model';
@Component({
  selector: 'app-register',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnChanges {
  registerBody: Register = { name: '', email: '', password: '' };

  passwordStrenght: number = 10;
  errorMessage: string = '';

  showPassword: boolean = false;
  passwordType: string = 'password';
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {}

  onShowPassword() {
    this.showPassword = !this.showPassword;
    if (this.showPassword) {
      this.passwordType = 'text';
    } else {
      this.passwordType = 'password';
    }
  }
  onPasswordChange(passsword: string) {
    this.errorMessage = '';
    this.passwordStrenght = 0;
    if (!passsword) {
      this.passwordStrenght = 0;
    }

    if (passsword.length >= 8) this.passwordStrenght += 30;
    if (/[A-Z]/.test(passsword)) this.passwordStrenght += 20;
    if (/[0-9]/.test(passsword)) this.passwordStrenght += 20;
    if (/[!@#$%^&*]/.test(passsword)) this.passwordStrenght += 30;
  }

  onRegister() {
    this.authService.register(this.registerBody).subscribe({
      next: (res) => {
        console.log(res.message);
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      },
    });
  }
}
