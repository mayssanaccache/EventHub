import { Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly liste = this._liste.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._liste().find((evenement) => evenement.id === id);
  }

  ajouter(evenement: Omit<Evenement, 'id' | 'placesReservees'>): Evenement {
    const nouvelEvenement: Evenement = {
      ...evenement,
      id: Math.max(0, ...this._liste().map((element) => element.id)) + 1,
      placesReservees: 0,
    };

    this._liste.update((liste) => [...liste, nouvelEvenement]);
    return nouvelEvenement;
  }

  reserverPlaces(id: number, nombre: number): boolean {
    const evenement = this.trouver(id);
    if (!evenement || nombre < 1 || evenement.placesReservees + nombre > evenement.capacite) {
      return false;
    }

    this._liste.update((liste) =>
      liste.map((element) =>
        element.id === id
          ? { ...element, placesReservees: element.placesReservees + nombre }
          : element,
      ),
    );
    return true;
  }

  libererPlaces(id: number, nombre: number): void {
    this._liste.update((liste) =>
      liste.map((element) =>
        element.id === id
          ? { ...element, placesReservees: Math.max(0, element.placesReservees - nombre) }
          : element,
      ),
    );
  }
}
