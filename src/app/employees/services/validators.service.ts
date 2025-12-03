import { Injectable } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, ValidationErrors } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidatorsService {
  private patternErrorMessages: Record<string, string> = {
    number: 'El número de telefono debe tener 12 caracteres',
  };

  menssages (errors: any, field:string):string | null{
    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'El campo es requerido';
        case 'maxlength':
          return `Maximo ${errors['maxlength'].requiredLength} caracteres.`;
        case 'minlength':
          return `Minimo ${errors['minlength'].requiredLength} caracteres.`;
      }
    }
    return null;
  }

  public isValidField(form: FormGroup, field: string): boolean | null {
    return form.controls[field].errors && form.controls[field].touched;
  }

  getFieldError(control: AbstractControl | FormGroup, field?: string): string | null {
    const targetControl = control instanceof FormGroup ? control.controls[field || ''] : control;
    return targetControl?.errors ? this.menssages(targetControl.errors, field || '') : null;
  }

}