import { Injectable } from '@angular/core';
import {environment} from "../environments/environment";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {ClientDto} from "../gs-api/src/models/client-dto";
import {ClientCriteria} from "../gs-api/src/models/ClientCriteria";

@Injectable({
  providedIn: 'root'
})
export class ClientService {
private apiUrl : string = `${environment.configs.backend}/gestion_stock_1/clients`;

  constructor(private http: HttpClient) { }


  getAllClients(): Observable<ClientDto[]> {
    return this.http.get<ClientDto[]>(`${this.apiUrl}/listeClient`);
  }

  getClientByEmail(email: string): Observable<ClientDto> {
    return this.http.get<ClientDto>(`${this.apiUrl}/getEamilClient/${email}`);
  }

  getClientByNom(nom: string): Observable<ClientDto> {
    return this.http.get<ClientDto>(`${this.apiUrl}/getNomClient/${nom}`);
  }

  createClient(client: ClientDto): Observable<string> {
    return this.http.post(`${this.apiUrl}/creerClient`, client, { responseType: 'text' });
  }

  updateClient(client: ClientDto): Observable<string> {
    return this.http.put(`${this.apiUrl}/updateClient`, client, { responseType: 'text' });
  }

  deleteClient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteClient/${id}`);
  }

  getClientById(id: number): Observable<ClientDto> {
    return this.http.get<ClientDto>(`${this.apiUrl}/getIdClient/${id}`);
  }

  findByCriteria(criteria: ClientCriteria): Observable<ClientDto[]> {
    return this.http.post<ClientDto[]>(`${this.apiUrl}/findByCriteria`, criteria);
  }
}
