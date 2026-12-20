import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = () => {
  const router = inject(Router);
  return inject(Session).role() === 'organisateur'
    ? true
    : router.createUrlTree(['/evenements']);
};
