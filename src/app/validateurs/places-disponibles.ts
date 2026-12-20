import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const demandees = Number(control.value);
    return demandees <= restantes ? null : { placesDisponibles: { restantes, demandees } };
  };
}
