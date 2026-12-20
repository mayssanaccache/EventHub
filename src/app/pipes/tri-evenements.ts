import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type TriEvenementsType = 'dateAsc' | 'dateDesc' | 'places';

@Pipe({
  name: 'triEvenements',
  standalone: true,
})
export class TriEvenements implements PipeTransform {
  transform(evenements: Evenement[], tri: TriEvenementsType): Evenement[] {
    return [...evenements].sort((a, b) => {
      if (tri === 'dateDesc') {
        return b.date.getTime() - a.date.getTime();
      }
      if (tri === 'places') {
        return a.capacite - a.placesReservees - (b.capacite - b.placesReservees);
      }
      return a.date.getTime() - b.date.getTime();
    });
  }
}
