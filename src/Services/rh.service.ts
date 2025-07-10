import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../environments/environment";
import {Observable} from "rxjs";
import {EmployeDto} from "../gs-api/src/models/employe-dto";
import {ActivateEmployeeRequest, ContratDto} from "../gs-api/src/models/contrat-dto";
import {ɵElement, ɵFormGroupValue, ɵTypedOrUntyped} from "@angular/forms";

@Injectable({
  providedIn: 'root'
})
export class RhService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/ressource`;
  constructor(private http: HttpClient) { }

  createEmployee(employee: EmployeDto): Observable<EmployeDto> {
    return this.http.post<EmployeDto>(`${this.apiUrl}/create`, employee);
  }

  updateEmploye(employeDto: EmployeDto): Observable<string> {
    return this.http.put(`${this.apiUrl}/updateEmploye`, employeDto, { responseType: 'text' });
  }

  deleteEmploye(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteEmploye/${id}`);
  }

  getAllActiveEmployees(): Observable<EmployeDto[]> {
    return this.http.get<EmployeDto[]>(`${this.apiUrl}/allACtiveEmploye`);
  }

  getAllContrats(): Observable<ContratDto[]> {
    return this.http.get<ContratDto[]>(`${this.apiUrl}/getAllContrat`);
  }

  activateEmployeeWithContract(employeId: number, request: ɵTypedOrUntyped<{ [K in keyof ActivateEmployeeRequest]: ɵElement<ActivateEmployeeRequest[K], null> }, ɵFormGroupValue<{ [K in keyof ActivateEmployeeRequest]: ɵElement<ActivateEmployeeRequest[K], null> }>, any>): Observable<string> {
    return this.http.post(`${this.apiUrl}/employes/${employeId}/activate`, request, { responseType: 'text' });
  }
}
