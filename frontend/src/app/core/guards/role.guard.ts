import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

export function roleGuard(allowedRoles: string[]): CanActivateFn {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    let currentRole: string | null = '';

    authService.getUser().subscribe({
      next: (res) => {
        currentRole = res.user.role;
      },
      error: (err) => {
        console.log(err.error.message);
        currentRole = '';
      },
    });

    if (allowedRoles.includes(currentRole)) {
      return true;
    }

    return router.createUrlTree(['']);
  };
}
