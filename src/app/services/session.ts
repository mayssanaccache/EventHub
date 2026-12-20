import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';
import { ecrireStockage, lireStockage, supprimerStockage } from './stockage';

const CLE_STOCKAGE = 'eventhub.utilisateur';

function lireUtilisateur(valeur: unknown): Utilisateur | null {
  if (valeur === null) {
    return null;
  }
  if (typeof valeur !== 'object') {
    throw new Error('L’utilisateur enregistré est invalide.');
  }

  const utilisateur = valeur as Record<string, unknown>;
  const role = utilisateur['role'];
  if (
    typeof utilisateur['email'] !== 'string' ||
    typeof utilisateur['nom'] !== 'string' ||
    (role !== 'etudiant' && role !== 'organisateur')
  ) {
    throw new Error('L’utilisateur enregistré est invalide.');
  }

  return {
    email: utilisateur['email'],
    nom: utilisateur['nom'],
    role,
  };
}

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly _utilisateur = signal(
    lireStockage(CLE_STOCKAGE, null, lireUtilisateur),
  );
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
    ecrireStockage(CLE_STOCKAGE, compte.utilisateur);
    return true;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
    supprimerStockage(CLE_STOCKAGE);
  }
}
