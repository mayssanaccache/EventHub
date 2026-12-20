import { Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Categorie, Evenement } from '../modeles/evenement';
import { ecrireStockage, lireStockage } from './stockage';

const CLE_STOCKAGE = 'eventhub.evenements';
const CATEGORIES: readonly string[] = ['atelier', 'conference', 'competition', 'sortie'];

function estCategorie(valeur: unknown): valeur is Categorie {
  return typeof valeur === 'string' && CATEGORIES.includes(valeur);
}

function estEvenement(valeur: unknown): valeur is Evenement {
  if (typeof valeur !== 'object' || valeur === null) {
    return false;
  }

  const evenement = valeur as Record<string, unknown>;
  return (
    typeof evenement['id'] === 'number' &&
    typeof evenement['titre'] === 'string' &&
    typeof evenement['description'] === 'string' &&
    estCategorie(evenement['categorie']) &&
    typeof evenement['club'] === 'string' &&
    evenement['date'] instanceof Date &&
    !Number.isNaN(evenement['date'].getTime()) &&
    typeof evenement['lieu'] === 'string' &&
    typeof evenement['capacite'] === 'number' &&
    typeof evenement['placesReservees'] === 'number' &&
    typeof evenement['gratuit'] === 'boolean'
  );
}

function lireEvenements(valeur: unknown): Evenement[] {
  if (!Array.isArray(valeur) || !valeur.every(estEvenement)) {
    throw new Error('Les événements enregistrés sont invalides.');
  }
  return valeur;
}

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal(
    lireStockage(CLE_STOCKAGE, EVENEMENTS_INITIAUX, lireEvenements),
  );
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
    this.sauvegarder();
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
    this.sauvegarder();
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
    this.sauvegarder();
  }

  private sauvegarder(): void {
    ecrireStockage(CLE_STOCKAGE, this._liste());
  }
}
