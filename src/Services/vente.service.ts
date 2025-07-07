import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../environments/environment";
import {VenteDto} from "../gs-api/src/models/vente-dto";
import {Observable} from "rxjs";
import {LigneVenteDto} from "../gs-api/src/models/ligne-vente-dto";
import {VenteCriteria} from "../gs-api/src/models/vente-criteria";

@Injectable({
  providedIn: 'root'
})
export class VenteService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/ventes`;
  constructor(private http: HttpClient) { }

  getAllVentes(): Observable<VenteDto[]> {
    return this.http.get<VenteDto[]>(`${this.apiUrl}/list`);
  }

  getVenteByDate(date: string): Observable<VenteDto> {
    return this.http.get<VenteDto>(`${this.apiUrl}/getDateVente/${date}`);
  }

  getVentesByStatut(statut: string): Observable<VenteDto[]> {
    return this.http.get<VenteDto[]>(`${this.apiUrl}/getStatutVente/${statut}`);
  }

  createVente(vente: VenteDto): Observable<string> {
    return this.http.post(`${this.apiUrl}/createVente`, vente, { responseType: 'text' });
  }

  deleteVente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteVente/${id}`);
  }

  getVenteById(id: number): Observable<VenteDto> {
    return this.http.get<VenteDto>(`${this.apiUrl}/getIdVente/${id}`);
  }

  updateClientVente(idVente: number, idClient: number): Observable<VenteDto> {
    return this.http.patch<VenteDto>(`${this.apiUrl}/update/clientVente/${idVente}/${idClient}`, null);
  }

  updateQuantiteLigneVente(idVente: number, idLigne: number, quantite: number): Observable<VenteDto> {
    return this.http.patch<VenteDto>(`${this.apiUrl}/update/quantiteVente/${idVente}/${idLigne}/${quantite}`, null);
  }

  updateProduitLigneVente(idVente: number, idLigne: number, idProduit: number): Observable<VenteDto> {
    return this.http.patch<VenteDto>(`${this.apiUrl}/update/produitVente/${idVente}/${idLigne}/${idProduit}`, null);
  }

  deleteLigneVente(idVente: number, idLigne: number): Observable<VenteDto> {
    return this.http.patch<VenteDto>(`${this.apiUrl}/delProduitVente/${idVente}/${idLigne}`, null);
  }

  updateStatutVente(idVente: number, statut: string): Observable<VenteDto> {
    return this.http.patch<VenteDto>(`${this.apiUrl}/update/statusVente/${idVente}/${statut}`, null);
  }

  getLignesVente(idVente: number): Observable<LigneVenteDto[]> {
    return this.http.get<LigneVenteDto[]>(`${this.apiUrl}/all/ligneVente/${idVente}`);
  }

  findByCriteria(criteria: VenteCriteria): Observable<VenteDto[]> {
    return this.http.post<VenteDto[]>(`${this.apiUrl}/findByCriteria`, criteria);
  }

}
