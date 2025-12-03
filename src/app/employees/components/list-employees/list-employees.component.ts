import { Component, ViewChild, inject, TemplateRef, signal, WritableSignal, effect } from '@angular/core';
import { ModalDismissReasons, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { EmployeesService } from '../../services/employees.service';
import { EmployeeInterface } from '../../interfaces/employees-interfaces';
import { FormEmployeesComponent } from '../form-employees/form-employees.component';

@Component({
  selector: 'app-list-employees',
  imports: [FormEmployeesComponent], 
  templateUrl: './list-employees.component.html',
  styleUrl: './list-employees.component.scss'
})

export class ListEmployeesComponent {
  @ViewChild('contentEmpleado', { static: false }) modalEmpleadoContent?: TemplateRef<any>; 
  private modalRef?: NgbModalRef; 
  
  public employeesService = inject(EmployeesService);
  public empleados: EmployeeInterface[] = [];
  public empleado: any; 
  
  private modalService = inject(NgbModal);
  closeResult: WritableSignal<string> = signal('');

  constructor() {
    this.employeesService.setAllEmployees();
    effect(() => {
      this.empleados = this.employeesService.employeesListSignal();
    });
  }

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      (result) => {
        this.closeResult.set(`Closed with: ${result}`);
      },
      (reason) => {
        this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
      },
    );
  }
  
  private getDismissReason(reason: any): string {
    switch (reason) {
      case ModalDismissReasons.ESC:
        return 'by pressing ESC';
      case ModalDismissReasons.BACKDROP_CLICK:
        return 'by clicking on a backdrop';
      default:
        return `with: ${reason}`;
    }
  }

  mostrarModal(id: number) {
    console.log("Mostrar modal")
    if (!this.modalEmpleadoContent) {
      console.error("La plantilla del modal '#contentEmpleado' no se encontró.");
      return;
    }
    
    console.log(`Buscando empleado con ID: ${id}`);
    this.modalRef = this.modalService.open(this.modalEmpleadoContent, { size: 'lg', ariaLabelledBy: 'modal-title' });

    this.employeesService.getEmployeeById(id).subscribe({
        next: (respuesta) => {
          let { data: empleado } = respuesta;
          this.employeesService.setDataEmployee(empleado);
          this.empleado = empleado; 
        },
        error: (err) => {
          console.error("Error al obtener el empleado:", err);
          this.modalRef?.dismiss();
        }
     
    });
      this.empleado = Number(Math.random() * 100);

  }

  crearEmpleadoModal(id: number) {
    this.employeesService.setIdEmployee(0)
    this.modalRef = this.modalService.open(this.modalEmpleadoContent, { size: 'lg', ariaLabelledBy: 'modal-title' });
  }

  
  deleteEmployee(id: number): void {
    this.employeesService.deleteEmployee(id).subscribe({
      next: (response) => {
        console.log('Empleado borrado con éxito', response);
      },
      error: (err) => {
        console.error('Error al borrar el empleado:', err);
      }
    });
  }

  cerrarModal() {
    console.log("Cerrar modal")
    this.modalRef?.close('Empleado guardado');
    this.employeesService.setIdEmployee(0)
    this.empleado=0;
  }
}