import { CommonModule } from '@angular/common';
import { EmployeesService } from '../../services/employees.service';
import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidatorsService } from '../../services/validators.service';
import swal from 'sweetalert';
import { CardsService } from '../../services/cards.service';

@Component({
  selector: 'app-form-cards',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-cards.component.html',
  styleUrl: './form-cards.component.scss'
})
export class FormCardsComponent {
  public fb = inject(FormBuilder);

  public employeesService = inject(EmployeesService);
  public validatorsService = inject(ValidatorsService);
  public cardsService = inject(CardsService);

  public cerrarModal = output<void>();
  public card = input.required();

  public idTarjeta: number = 0;
  public buttonTitle: string = 'Crear';

  public myForm: FormGroup = this.fb.group({
    number: ['', [Validators.required, Validators.maxLength(12), Validators.minLength(12)]],
    status: ['', [Validators.required]],
    id_empleado: ['', [Validators.required]],
  })
  cards: any;

  constructor() {
    effect(() => {
      console.log("Entrando a effect")
      this.employeesService.setAllEmployees();
      if (this.card()) {
        // console.log("Entrando a condicional effect")
        this.idTarjeta=this.cardsService.getIdCard();
        this.myForm.patchValue(this.cardsService.getDataCard());
        this.buttonTitle = 'Actualizar';
      }
    })
  }

  onSubmit(): void {
    if (this.myForm.invalid) {
      return this.myForm.markAllAsTouched();
    }
    const action=this.idTarjeta 
    ? this.cardsService.updateCard(this.idTarjeta, this.myForm.value)
    : this.cardsService.addCard(this.myForm.value);

    action.subscribe({
      next:({ data, message, error })=> {
        swal("Mensaje", message, error ? "error": "success");
        if(error) return;

        this.cardsService.cardsListSignal.update(cards =>
          this.idTarjeta
            ? cards.map(cards => cards.id === this.idTarjeta ? data : this.cards)
            : [...cards, data]
        );
        this.resetForm();
      },
      error:(err) => {
        let { message } = err;
        swal("Mensaje", message, "error");
      }
    })
  }
  

  isValidField(field: string): boolean | null {
    return this.validatorsService.isValidField(this.myForm, field);
  }

  getFieldError(field: string): string | null {
    return this.validatorsService.getFieldError(this.myForm, field);
  }

  cerrar() {
    console.log("Entrando a cerrar Formulario");
    this.cardsService.setIdCard(0);
    this.resetForm();
    console.log("Entrando a cerrar emit");
    this.cerrarModal.emit();
  }

  resetForm() {
    // console.log("Entrando a reset form");

    this.buttonTitle = "Crear";
    this.idTarjeta = 0;
    this.myForm.reset({
      number: '',
      status: '',
      id_empleado: ''
    });
  }

}
