import { Component, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  readonly retour = input('');
  private readonly formBuilder = inject(FormBuilder);
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  protected readonly formulaire = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required],
  });
  protected identifiantsIncorrects = false;

  connecter(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();
    this.identifiantsIncorrects = !this.session.connecter(email, motDePasse);
    if (!this.identifiantsIncorrects) {
      void this.router.navigateByUrl(this.retour() || '/evenements');
    }
  }
}
