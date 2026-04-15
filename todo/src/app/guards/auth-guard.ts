import { inject } from '@angular/core';
import { Auth, user } from '@angular/fire/auth';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { map, take } from 'rxjs';

export const authGuard: CanActivateFn = (
  next: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const auth = inject(Auth);
  const route = inject(Router);
  return user(auth).pipe(
    take(1),
    map((currentUser) => {
      console.log('auth status: ', currentUser);
      if (!currentUser) {
        return route.createUrlTree(['/login']);
      }
      return true;
    })
  );
};
