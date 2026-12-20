import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  imports: [BadgeCategorie, DatePipe, EtatPlaces, RouterLink],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail {
  readonly id = input.required<string>();
  protected readonly evenements = inject(Evenements);
  protected readonly reservations = inject(Reservations);
  protected readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  protected readonly termine = computed(() => {
    const evenement = this.evenement();
    return !!evenement && evenement.date.getTime() < Date.now();
  });
  protected readonly pourcentage = computed(() => {
    const evenement = this.evenement();
    return evenement ? (evenement.placesReservees / evenement.capacite) * 100 : 0;
  });
}
