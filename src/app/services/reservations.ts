import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);
  private readonly _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();
  readonly nombre = computed(() => {
    const email = this.session.utilisateur()?.email;
    return email ? this._liste().filter((reservation) => reservation.email === email).length : 0;
  });

  aDejaReserve(evenementId: number): boolean {
    const email = this.session.utilisateur()?.email;
    return !!email && this._liste().some(
      (reservation) => reservation.evenementId === evenementId && reservation.email === email,
    );
  }

  ajouter(reservation: Omit<Reservation, 'id'>): boolean {
    if (!this.evenements.reserverPlaces(reservation.evenementId, reservation.nbPlaces)) {
      return false;
    }

    const nouvelleReservation: Reservation = {
      ...reservation,
      id: Math.max(0, ...this._liste().map((element) => element.id)) + 1,
    };
    this._liste.update((liste) => [...liste, nouvelleReservation]);
    return true;
  }

  annuler(id: number): void {
    const reservation = this._liste().find((element) => element.id === id);
    if (!reservation) {
      return;
    }

    this._liste.update((liste) => liste.filter((element) => element.id !== id));
    this.evenements.libererPlaces(reservation.evenementId, reservation.nbPlaces);
  }
}
