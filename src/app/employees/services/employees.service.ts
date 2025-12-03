import { Injectable, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { EmployeeInterface, EmployeeListMinResponse, EmployeeListResponse, EmployeeMinInterface, EmployeeResponse } from '../interfaces/employees-interfaces';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})

export class EmployeesService {
  private apiUrl = environment.apiUrl
  private http = inject(HttpClient);
  public idEmployee:number=0;
  public employeesListSignal = signal<EmployeeInterface[]>([]);
  public employeesListForCard: EmployeeMinInterface[] = [];
  public dataEmployee: EmployeeInterface = {} as EmployeeInterface;
  
  setIdEmployee(id:number):void{
    this.idEmployee=id;
  }

  getIdEmployee():number{
    return this.idEmployee;
  }

  getDataEmployee(): EmployeeInterface {
    return this.dataEmployee;
  }

  getAllEmployees(): Observable<EmployeeListResponse> {
    return this.http.get<EmployeeListResponse>(`${this.apiUrl}/empleados`);
  }  

  getEmployeeById(id:number){
    return this.http.get<EmployeeResponse>(`${this.apiUrl}/empleados/${id}`);
  }

  setDataEmployee(data: EmployeeInterface): void {
    this.setIdEmployee(data.id);
    this.dataEmployee = data;
  }

  setAllEmployees() {
    this.getAllEmployees().subscribe(
      (respuesta) => {
        let { data: empleados } = respuesta
        this.employeesListSignal.set(empleados);
      });
  }

  // setAllEmployeeForCard() {
  //   this.employeesListForCard = [];
  //   this.getEmployeesByCard().subscribe(
  //     async (respuesta) => {
  //       let data = await respuesta.data;
  //       data.forEach((element: any) => {
  //         this.employeesListForCard.push(element)
  //       });
  //     });
  // }

  addEmployee(formEmpleado: EmployeeInterface): Observable<EmployeeResponse> {
    return this.http.post<EmployeeResponse>(`${this.apiUrl}/empleados`, formEmpleado);
  }

  updateEmployee(id: number, formData: EmployeeResponse) {
    return this.http.put<EmployeeResponse>(`${this.apiUrl}/empleados/${id}`, formData);

  }
  
  deleteEmployee(id:number):Observable<EmployeeListResponse>{
    return this.http.delete<EmployeeListResponse>(`${this.apiUrl}/empleados/${id}`);
  }

  // getEmployeesByCard(): Observable<EmployeeListMinResponse> {
  //   return this.http.get<EmployeeListMinResponse>(`${this.apiUrl}/employeesByCard`);
  // }

}
