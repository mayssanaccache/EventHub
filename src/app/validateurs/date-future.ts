import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const date = new Date(String(control.value ?? ''));
    return Number.isNaN(date.getTime()) || date.getTime() <= Date.now()
      ? { dateFuture: true }
      : null;
  };
}
