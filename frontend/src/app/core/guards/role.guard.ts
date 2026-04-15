import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { catchError, map, of } from 'rxjs';

export function roleGuard(allowedRoles: string[]): CanActivateFn {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    return authService.getUser().pipe(
      map((res) => {
        const currentRole = res.user.role;
        if (allowedRoles.includes(currentRole)) {
          return true;
        }
        return router.createUrlTree(['']);
      }),
      catchError((err) => {
        return of(router.createUrlTree(['']));
      }),
    );
  };
}
