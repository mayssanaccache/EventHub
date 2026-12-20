import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';
import { ecrireStockage, lireStockage } from './stockage';

const CLE_STOCKAGE = 'eventhub.reservations';
const RESERVATIONS_INITIALES: Reservation[] = [];

function estReservation(valeur: unknown): valeur is Reservation {
  if (typeof valeur !== 'object' || valeur === null) {
    return false;
  }

  const reservation = valeur as Record<string, unknown>;
  return (
    typeof reservation['id'] === 'number' &&
    typeof reservation['evenementId'] === 'number' &&
    typeof reservation['email'] === 'string' &&
    typeof reservation['nbPlaces'] === 'number' &&
    typeof reservation['telephone'] === 'string' &&
    reservation['dateReservation'] instanceof Date &&
    !Number.isNaN(reservation['dateReservation'].getTime())
  );
}

function lireReservations(valeur: unknown): Reservation[] {
  if (!Array.isArray(valeur) || !valeur.every(estReservation)) {
    throw new Error('Les réservations enregistrées sont invalides.');
  }
  return valeur;
}

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);
  private readonly _liste = signal(
    lireStockage(CLE_STOCKAGE, RESERVATIONS_INITIALES, lireReservations),
  );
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
    this.sauvegarder();
    return true;
  }

  annuler(id: number): void {
    const reservation = this._liste().find((element) => element.id === id);
    if (!reservation) {
      return;
    }

    this._liste.update((liste) => liste.filter((element) => element.id !== id));
    this.sauvegarder();
    this.evenements.libererPlaces(reservation.evenementId, reservation.nbPlaces);
  }

  private sauvegarder(): void {
    ecrireStockage(CLE_STOCKAGE, this._liste());
  }
}
