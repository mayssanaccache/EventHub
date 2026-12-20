import { Component, OnInit, computed, inject, input } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-reservation',
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation implements OnInit {
  readonly id = input.required<string>();
  private readonly formBuilder = inject(FormBuilder);
  protected readonly evenements = inject(Evenements);
  protected readonly reservations = inject(Reservations);
  protected readonly session = inject(Session);
  protected readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  protected readonly termine = computed(() => {
    const evenement = this.evenement();
    return !!evenement && evenement.date.getTime() < Date.now();
  });
  protected formulaire!: FormGroup<{
    nom: FormControl<string>;
    telephone: FormControl<string>;
    nbPlaces: FormControl<number>;
    reglement: FormControl<boolean>;
  }>;
  protected confirme = false;
  protected erreurPlaces = false;

  ngOnInit(): void {
    const evenement = this.evenement();
    if (!evenement) {
      return;
    }

    const restantes = evenement.capacite - evenement.placesReservees;
    this.formulaire = this.formBuilder.nonNullable.group({
      nom: [this.session.utilisateur()?.nom ?? '', [Validators.required, nomComplet()]],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
      nbPlaces: [
        1,
        [
          Validators.required,
          Validators.min(1),
          Validators.max(4),
          placesDisponibles(restantes),
        ],
      ],
      reglement: [false, Validators.requiredTrue],
    });
  }

  reserver(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const evenement = this.evenement();
    const utilisateur = this.session.utilisateur();
    if (!evenement || !utilisateur) {
      return;
    }

    const { nbPlaces, telephone } = this.formulaire.getRawValue();
    this.confirme = this.reservations.ajouter({
      evenementId: evenement.id,
      email: utilisateur.email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    });
    this.erreurPlaces = !this.confirme;
  }
}
