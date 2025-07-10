import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {FournisseurDto} from "../gs-api/src/models/fournisseur-dto";
import {environment} from "../environments/environment";
import {FournisseurCriteria} from "../gs-api/src/models/FournisseurCriteria";
import {FournisseurRapportDto} from "../gs-api/src/models/fournisseur-rapport-dto";

@Injectable({
  providedIn: 'root'
})
export class StockService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/fournisseurs`;
  constructor(private http: HttpClient) {}

  getAllFournisseurs(): Observable<FournisseurDto[]> {
    return this.http.get<FournisseurDto[]>(`${this.apiUrl}/listeFourisseur`);
  }

  getFournisseurByEmail(email: string): Observable<FournisseurDto> {
    return this.http.get<FournisseurDto>(`${this.apiUrl}/getEmailFourisseur/${email}`);
  }

  getFournisseurByNom(nom: string): Observable<FournisseurDto> {
    return this.http.get<FournisseurDto>(`${this.apiUrl}/getNomFourisseur/${nom}`);
  }

  createFournisseur(fournisseur: FournisseurDto): Observable<string> {
    return this.http.post(`${this.apiUrl}/createFourisseur`, fournisseur, { responseType: 'text' });
  }

  updateFournisseur(fournisseur: FournisseurDto): Observable<string> {
    return this.http.put(`${this.apiUrl}/updateFourisseur`, fournisseur, { responseType: 'text' });
  }

  deleteFournisseur(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteFourisseur/${id}`);
  }

  // GET /getIdFourisseur/{id}
  getFournisseurById(id: number): Observable<FournisseurDto> {
    return this.http.get<FournisseurDto>(`${this.apiUrl}/getIdFourisseur/${id}`);
  }

  findByCriteria(criteria: FournisseurCriteria): Observable<FournisseurDto[]> {
    return this.http.post<FournisseurDto[]>(`${this.apiUrl}/findByCriteria`, criteria);
  }

  genererRapport(nom?: string): Observable<FournisseurRapportDto[]> {
    const params = nom ? new HttpParams().set('nom', nom) : new HttpParams();
    return this.http.get<FournisseurRapportDto[]>(`${this.apiUrl}/getRapport'`, { params });
  }
}
