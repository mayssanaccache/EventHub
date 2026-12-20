import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categorie, Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements, TriEvenementsType } from '../../pipes/tri-evenements';

@Component({
  imports: [CarteEvenement, FiltreEvenements, FormsModule, TriEvenements],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  protected readonly evenements = inject(Evenements);
  protected readonly favoris = signal<Evenement[]>([]);
  protected readonly recherche = signal('');
  protected readonly categorie = signal<Categorie | ''>('');
  protected readonly tri = signal<TriEvenementsType>('dateAsc');

  ajouterFavori(evenement: Evenement): void {
    this.favoris.update((liste) =>
      liste.some((favori) => favori.id === evenement.id) ? liste : [...liste, evenement],
    );
  }
}
