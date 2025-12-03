import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeesService } from '../../services/employees.service';
import { ValidatorsService } from '../../services/validators.service';
import { CommonModule } from '@angular/common';
import swal from 'sweetalert';

@Component({
  selector: 'app-form-employees',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './form-employees.component.html',
  styleUrl: './form-employees.component.scss'
})

export class FormEmployeesComponent {
  public fb = inject(FormBuilder);
  public validatorsService = inject(ValidatorsService);
  public employeesService = inject(EmployeesService);

  public cerrarModal = output<void>();
  public empleado = input.required();

  public idEmpleado: number = 0;
  public buttonTitle: string = 'Crear';

  public myForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(50)]],
    correo: ['', [Validators.required]],
    telefono: ['', [Validators.required,Validators.maxLength(10)]],
  })

  constructor() {
    effect(()=> {
      console.log("Entrando a effect")
      if (this.empleado()) {
        console.log("Entrando a condicional effect")
        this.idEmpleado = this.employeesService.getIdEmployee();
        this.myForm.patchValue(this.employeesService.getDataEmployee());
        this.buttonTitle = 'Actualizar';
      }
    })
  }

onSubmit(): void {
    console.log(this.myForm.value);
    if (this.myForm.invalid) {
      return this.myForm.markAllAsTouched();
    }
    const action = this.idEmpleado
      ? this.employeesService.updateEmployee(this.idEmpleado, this.myForm.value)
      : this.employeesService.addEmployee(this.myForm.value);

    action.subscribe({
      next:({ data, message, error })=> {
        swal("Mensaje", message, error ? "error": "success");
        if(error) return;

        this.employeesService.employeesListSignal.update(employees =>
          this.idEmpleado
            ? employees.map(employees => employees.id === this.idEmpleado ? data : employees)
            : [...employees, data]
        );
        this.resetForm();
      },
      error:(err) => {
        let { message } = err;
        swal("Mensaje", message, "error");
      }
    })
  }

  isValidField( field: string ): boolean | null {
    return this.validatorsService.isValidField(this.myForm, field);
  }

  getFieldError( field: string ): string | null {
    return this.validatorsService.getFieldError(this.myForm, field);
  }

  cerrar() {
    console.log("Entrando a cerrar");
    this.employeesService.setIdEmployee(0)
    this.resetForm();
    this.cerrarModal.emit();
  }
  
  resetForm(){
    console.log("Entrando a reset form");

    this.buttonTitle = "Crear";
    this.idEmpleado = 0;
    this.myForm.reset({
       nombre: '',
       correo: '',
       telefono:''
    });
  }

}


