import { Injectable } from '@angular/core';
import {environment} from "../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {ReceptionDto} from "../gs-api/src/models/reception-dto";
import {ProduitRecuDto} from "../gs-api/src/models/produit-recu-dto";

@Injectable({
  providedIn: 'root'
})
export class ReceptionService {

  private apiUrl: string = `${environment.configs.backend}/receptions`;

  constructor(private http: HttpClient) {}

  getAllReceptions(): Observable<ReceptionDto[]> {
    return this.http.get<ReceptionDto[]>(`${this.apiUrl}/liste`);
  }

  deleteReception(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  createReception(reception: ReceptionDto): Observable<ReceptionDto> {
    return this.http.post<ReceptionDto>(`${this.apiUrl}/create`, reception);
  }

  getReceptionById(id: number): Observable<ReceptionDto> {
    return this.http.get<ReceptionDto>(`${this.apiUrl}/get/${id}`);
  }

  addProductToReception(idRecep: number, produit: ProduitRecuDto): Observable<ReceptionDto> {
    return this.http.patch<ReceptionDto>(`${this.apiUrl}/addProdToReception/${idRecep}`, produit);
  }

  removeProductFromReception(idRecep: number, prodId: number): Observable<string> {
    return this.http.patch(`${this.apiUrl}/removeProductToReception/${idRecep}/${prodId}`, null, { responseType: 'text' });
  }

  updateProductQuantityInReception(idRecep: number, prodId: number, newQte: number): Observable<ReceptionDto> {
    return this.http.patch<ReceptionDto>(`${this.apiUrl}/reception/${idRecep}/${prodId}/${newQte}`, null);
  }
}
