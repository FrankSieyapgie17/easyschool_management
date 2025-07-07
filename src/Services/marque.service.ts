import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {environment} from "../environments/environment";
import {Observable} from "rxjs";
import {MarqueDto} from "../gs-api/src/models/marque-dto";
import {MarqueCriteria} from "../gs-api/src/models/MarqueCriteria";

@Injectable({
  providedIn: 'root'
})
export class MarqueService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/marque` ;
  constructor(private http: HttpClient) { }

  getMarqueById(id: number): Observable<MarqueDto> {
    return this.http.get(`${this.apiUrl}/findByIdMarque/${id}`);
  }

  getAllMarque(): Observable<MarqueDto[]> {
    return this.http.get<MarqueDto[]>(`${this.apiUrl}/listeMarque`);
  }

  deleteMarque(id: number): Observable<string> {
    const params = new HttpParams().set('id', id.toString());

    return this.http.delete(`${this.apiUrl}/deleteMarque`, {
      params,
      responseType: 'text'
    });
  }

  createMarque(marque: MarqueDto): Observable<string> {
    return this.http.post(`${this.apiUrl}/createMarque`, marque, {
      responseType: 'text'
    });
  }

  findByCriteria(criteria: MarqueCriteria): Observable<MarqueDto[]> {
    return this.http.post<MarqueDto[]>(
      `${this.apiUrl}/findByCriteria`,
      criteria
    );
  }

}
