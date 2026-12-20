import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full', title: 'Accueil | EventHub' },
  { path: 'evenements', component: Liste, title: 'Événements | EventHub' },
  {
    path: 'evenements/:id/reserver',
    loadComponent: () =>
      import('./pages/reservation/reservation').then((module) => module.Reservation),
    title: 'Réserver | EventHub',
  },
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then((module) => module.Detail),
    title: 'Détail de l’événement | EventHub',
  },
  {
    path: 'mes-reservations',
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((module) => module.MesReservations),
    title: 'Mes réservations | EventHub',
  },
  {
    path: 'organisateur/nouveau',
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then(
        (module) => module.NouvelEvenement,
      ),
    title: 'Nouvel événement | EventHub',
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then((module) => module.Connexion),
    title: 'Connexion | EventHub',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/introuvable/introuvable').then((module) => module.Introuvable),
    title: 'Page introuvable | EventHub',
  },
];
