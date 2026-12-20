# EventHub

EventHub est une SPA Angular 22 destinée à consulter les événements des clubs étudiants, réserver des places et publier de nouveaux événements. L’application utilise des composants standalone et le mode zoneless. Elle ne contacte aucun serveur : les comptes sont simulés et les données restent dans le navigateur.

## Installation et lancement

Prérequis : Node.js compatible avec Angular CLI 22 et npm.

```bash
npm install
npm start
```

Ouvrir ensuite `http://localhost:4200`. Il est également possible de lancer le serveur avec `npx ng serve`.

Pour compiler ou lancer les tests :

```bash
npm run build
npm test -- --watch=false
```

## Comptes de démonstration

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| Étudiant | `etudiant@iset.tn` | `etudiant123` |
| Organisateur | `club@iset.tn` | `club123` |

L’authentification est simulée côté client : elle ne constitue pas un mécanisme de sécurité.

## État des exigences fonctionnelles

| Exigence | État | Résumé |
|---|---|---|
| EF-01 | Réalisée | En-tête, navigation, état de session, compteur et pied de page différé |
| EF-02 | Réalisée | Liste, cartes, catégories, favoris et événements terminés |
| EF-03 | Réalisée | Recherche, filtres, tri et pipes d’état des places |
| EF-04 | Réalisée | Détail, capacité, disponibilité et cas introuvable |
| EF-05 | Réalisée | Connexion réactive, guards et retour après authentification |
| EF-06 | Réalisée | Réservation réactive et validateurs personnalisés |
| EF-07 | Réalisée | Réservations personnelles, annulation et libération des places |
| EF-08 | Réalisée | Création d’événement et validation de date future |
| EF-09 | Réalisée | Page 404 avec retour à la liste |

## Bonus réalisés

- Persistance dans `localStorage` pour la session, les événements et les réservations. Les dates sont reconverties en objets `Date` au chargement.
- Mise en page responsive avec CSS écrit à la main.

## Difficultés rencontrées

- Le test initial généré par Angular attendait l’écran d’exemple et ne fournissait pas de routeur. Le test a été adapté à l’en-tête EventHub et configure désormais `provideRouter`.
- La capacité disponible doit être contrôlée à la fois dans le formulaire et au moment de la réservation afin d’éviter de dépasser le nombre de places.
- Les données de date sérialisées par `localStorage` doivent être restaurées en objets `Date` pour que les pipes et les comparaisons restent fiables.

## Captures d’écran

Les emplacements pour les captures à ajouter manuellement sont indiqués dans [`docs/README.md`](./docs/README.md).
