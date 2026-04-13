import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { runInContext } from 'node:vm';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isUserLoggedIn()) {
    return true;
  }
  return router.createUrlTree(['/auth/login']);
};
