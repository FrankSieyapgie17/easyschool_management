import { Injectable } from '@angular/core';
import {environment} from "../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {RolesDto} from "../gs-api/src/models/roles-dto";

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/roles`;

  constructor(private http: HttpClient) {}

  getAllRoles(): Observable<RolesDto[]> {
    return this.http.get<RolesDto[]>(`${this.apiUrl}/listeRole`);
  }

  createRole(role: RolesDto): Observable<RolesDto> {
    return this.http.post<RolesDto>(`${this.apiUrl}/creerRole`, role);
  }

  deleteRole(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteRole/${id}`);
  }
}
