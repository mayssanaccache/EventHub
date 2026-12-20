import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  imports: [BadgeCategorie, DatePipe, RouterLink],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly favori = output<Evenement>();
  protected readonly termine = computed(() => this.evenement().date.getTime() < Date.now());
}
