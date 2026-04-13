import { CanActivateFn } from '@angular/router';

export const roleGuard =
  (allowedRoles: string[]): CanActivateFn =>
  (route, state) => {
    return true;
  };
