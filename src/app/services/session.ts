import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);

  connecter(email: string, motDePasse: string): boolean {
    const comptes: Record<string, { motDePasse: string; utilisateur: Utilisateur }> = {
      'etudiant@iset.tn': {
        motDePasse: 'etudiant123',
        utilisateur: {
          email: 'etudiant@iset.tn',
          nom: 'Ahmed Ben Salah',
          role: 'etudiant',
        },
      },
      'club@iset.tn': {
        motDePasse: 'club123',
        utilisateur: {
          email: 'club@iset.tn',
          nom: 'Club Robotique ISET',
          role: 'organisateur',
        },
      },
    };
    const compte = comptes[email.toLowerCase()];

    if (!compte || compte.motDePasse !== motDePasse) {
      return false;
    }

    this._utilisateur.set(compte.utilisateur);
    return true;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}
