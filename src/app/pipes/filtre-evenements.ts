import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements',
  standalone: true,
})
export class FiltreEvenements implements PipeTransform {
  transform(
    evenements: Evenement[],
    recherche: string,
    categorie: Categorie | '',
  ): Evenement[] {
    const terme = recherche.trim().toLocaleLowerCase();

    return evenements.filter((evenement) => {
      const correspondAuTexte =
        evenement.titre.toLocaleLowerCase().includes(terme) ||
        evenement.club.toLocaleLowerCase().includes(terme);
      return correspondAuTexte && (!categorie || evenement.categorie === categorie);
    });
  }
}
