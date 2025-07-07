import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {CategorieDto} from "../gs-api/src/models/categorie-dto";
import {environment} from "../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class CategorieService {

  private apiUrl = `${environment.configs.backend}/gestion_stock_1/categorie`

  constructor( private http: HttpClient) {}

  getAllCategories(): Observable<CategorieDto[]> {
    return this.http.get<CategorieDto[]>(`${this.apiUrl}/listeCategorie`);
  }

  createCategorie(categorie: CategorieDto): Observable<CategorieDto> {
    return this.http.post<CategorieDto>(`${this.apiUrl}/createCategorie`, categorie);
  }

  updateCategorie(categorie: CategorieDto): Observable<string> {
    return this.http.put(`${this.apiUrl}/updateCategorie`, categorie, { responseType: 'text' });
  }

  getCategorieByNom(nom: string): Observable<CategorieDto> {
    return this.http.get<CategorieDto>(`${this.apiUrl}/nameCategorie`, {
      params: { nom }
    });
  }

  getCategorieById(id: number): Observable<CategorieDto> {
    return this.http.get<CategorieDto>(`${this.apiUrl}/getIdCategorie/${id}`);
  }

  deleteCategorie(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteCategorie/${id}`);
  }

  findByAgent(agent: string): Observable<CategorieDto[]> {
    const params = new HttpParams().set('agent', agent);
    return this.http.get<CategorieDto[]>(`${this.apiUrl}/getByAgent`, { params });
  }
}
