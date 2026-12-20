export function lireStockage<T>(
  cle: string,
  valeurParDefaut: T,
  convertir: (valeur: unknown) => T,
): T {
  try {
    const contenu = localStorage.getItem(cle);
    if (contenu === null) {
      return valeurParDefaut;
    }

    const valeur: unknown = JSON.parse(contenu, (propriete, element: unknown) =>
      propriete === 'date' || propriete === 'dateReservation'
        ? new Date(String(element))
        : element,
    );
    return convertir(valeur);
  } catch (erreur) {
    console.error(`Impossible de charger la valeur « ${cle} » depuis localStorage.`, erreur);
    return valeurParDefaut;
  }
}

export function ecrireStockage(cle: string, valeur: unknown): void {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch (erreur) {
    console.error(`Impossible d’enregistrer la valeur « ${cle} » dans localStorage.`, erreur);
  }
}

export function supprimerStockage(cle: string): void {
  try {
    localStorage.removeItem(cle);
  } catch (erreur) {
    console.error(`Impossible de supprimer la valeur « ${cle} » de localStorage.`, erreur);
  }
}
