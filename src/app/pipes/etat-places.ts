import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'etatPlaces',
  standalone: true,
})
export class EtatPlaces implements PipeTransform {
  transform(placesRestantes: number, seuil = 5): string {
    if (placesRestantes <= 0) {
      return 'Complet';
    }
    if (placesRestantes === 1) {
      return 'Dernière place !';
    }
    if (placesRestantes <= seuil) {
      return `Plus que ${placesRestantes} places`;
    }
    return `${placesRestantes} places disponibles`;
  }
}
