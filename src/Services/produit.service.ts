import {Injectable} from '@angular/core';
import {environment} from "../environments/environment";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from 'rxjs';
import {ProduitsDto} from "../gs-api/src/models/produits-dto";
import {VenteDto} from "../gs-api/src/models/vente-dto";
import {CmdClientDto} from "../gs-api/src/models/cmd-client-dto";
import {ProduitCriteria} from "../gs-api/src/models/ProduitCriteria";

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/produits`;

  constructor(private http: HttpClient) {}

  createProduit(produit: ProduitsDto): Observable<ProduitsDto> {
    return this.http.post<ProduitsDto>(`${this.apiUrl}/createProduit`, produit);
  }

  updateProduit(produit: ProduitsDto): Observable<string> {
    return this.http.put(`${this.apiUrl}/updateProduit`, produit, { responseType: 'text' });
  }

  getAllProduits(): Observable<ProduitsDto[]> {
    return this.http.get<ProduitsDto[]>(`${this.apiUrl}/listeProduit`);
  }

  getProduitById(id: number): Observable<ProduitsDto> {
    return this.http.get<ProduitsDto>(`${this.apiUrl}/lireProduit/${id}`);
  }

  getProduitByCode(code: string): Observable<ProduitsDto> {
    return this.http.get<ProduitsDto>(`${this.apiUrl}/getCodeProduit/${code}`);
  }

  deleteProduit(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/deleteProduit/${id}`, { responseType: 'text' });
  }

  getHistoriqueVente(idProd: number): Observable<VenteDto[]> {
    return this.http.get<VenteDto[]>(`${this.apiUrl}/listeVenteProduit/${idProd}`);
  }

  getHistoriqueCmdClient(idProd: number): Observable<CmdClientDto[]> {
    return this.http.get<CmdClientDto[]>(`${this.apiUrl}/listeCmdClient/${idProd}`);
  }

  getProduitsByCategorie(idCat: number): Observable<ProduitsDto[]> {
    return this.http.get<ProduitsDto[]>(`${this.apiUrl}/listeProduitsByCat/${idCat}`);
  }

  getProduitsByMarque(nomMarque: string): Observable<ProduitsDto[]> {
    const params = new HttpParams().set('nomMarque', nomMarque);
    return this.http.get<ProduitsDto[]>(`${this.apiUrl}/findProduitByMarque`, { params });
  }

  findByCriteria(criteria: ProduitCriteria): Observable<ProduitsDto[]> {
    return this.http.post<ProduitsDto[]>(`${this.apiUrl}/findByCriteria`, criteria);
  }
}
