import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-mes-reservations',
  styleUrl: './mes-reservations.css',
  templateUrl: './mes-reservations.html',
})
export class MesReservations {
  private readonly session = inject(Session);
  protected readonly evenements = inject(Evenements);
  protected readonly reservations = inject(Reservations);
  protected readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return email
      ? this.reservations.liste().filter((reservation) => reservation.email === email)
      : [];
  });

  annuler(id: number): void {
    this.reservations.annuler(id);
  }
}
