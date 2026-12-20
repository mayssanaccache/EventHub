import { Component, inject, signal } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';

@Component({
  imports: [CarteEvenement],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  protected readonly evenements = inject(Evenements);
  protected readonly favoris = signal<Evenement[]>([]);

  ajouterFavori(evenement: Evenement): void {
    this.favoris.update((liste) =>
      liste.some((favori) => favori.id === evenement.id) ? liste : [...liste, evenement],
    );
  }
}
