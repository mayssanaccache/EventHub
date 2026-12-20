import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  protected readonly session = inject(Session);
  protected readonly reservations = inject(Reservations);
  private readonly router = inject(Router);

  deconnecter(): void {
    this.session.deconnecter();
    void this.router.navigateByUrl('/');
  }
}
