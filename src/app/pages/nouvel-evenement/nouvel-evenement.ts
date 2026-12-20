import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nouvel-evenement',
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  private readonly formBuilder = inject(FormBuilder);
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);
  protected readonly formulaire: FormGroup<{
    titre: FormControl<string>;
    description: FormControl<string>;
    categorie: FormControl<Categorie>;
    club: FormControl<string>;
    lieu: FormControl<string>;
    date: FormControl<string>;
    capacite: FormControl<number>;
    gratuit: FormControl<boolean>;
  }> = this.formBuilder.nonNullable.group({
    titre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    categorie: ['atelier' as Categorie, Validators.required],
    club: ['', Validators.required],
    lieu: ['', Validators.required],
    date: ['', [Validators.required, dateFuture()]],
    capacite: [5, [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)]],
    gratuit: [false],
  });

  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();
    const nouvelEvenement = this.evenements.ajouter({
      ...valeurs,
      date: new Date(valeurs.date),
      capacite: Number(valeurs.capacite),
    });
    void this.router.navigate(['/evenements', nouvelEvenement.id]);
  }
}
