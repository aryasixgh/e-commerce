import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { AuthService } from './auth/auth.service';
import { AsyncPipe } from '@angular/common';
import { RoleDirective } from './core/directives/role.directive';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, AsyncPipe, RoleDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'frontend';

  constructor(public authService: AuthService) {}

  onLogout() {
    this.authService.logout().subscribe();
  }
}
