import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {StockageDto} from "../gs-api/src/models/stockage-dto";
import {Observable} from "rxjs";
import {environment} from "../environments/environment";
import {StockCriteria} from "../gs-api/src/models/stock-criteria";

@Injectable({
  providedIn: 'root'
})
export class StockageService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/stockages`;
  constructor(private http: HttpClient) { }

  getAllStockages(): Observable<StockageDto[]> {
    return this.http.get<StockageDto[]>(`${this.apiUrl}/listeStockage`);
  }

  getStockageByQuantite(quantite: number): Observable<StockageDto> {
    const params = new HttpParams().set('quantite', quantite.toString());
    return this.http.get<StockageDto>(`${this.apiUrl}/getQuanStockage`, { params });
  }

  getStockageById(id: number): Observable<StockageDto> {
    return this.http.get<StockageDto>(`${this.apiUrl}/getIdStockage/${id}`);
  }

  addStock(stock: StockageDto): Observable<StockageDto> {
    return this.http.post<StockageDto>(`${this.apiUrl}/addStock`, stock);
  }

  removeStock(stock: StockageDto): Observable<StockageDto> {
    return this.http.post<StockageDto>(`${this.apiUrl}/removeStock`, stock);
  }

  addCorrection(stock: StockageDto): Observable<StockageDto> {
    return this.http.post<StockageDto>(`${this.apiUrl}/addCorrection`, stock);
  }

  movCorrection(stock: StockageDto): Observable<StockageDto> {
    return this.http.post<StockageDto>(`${this.apiUrl}/movCorrection`, stock);
  }

  getStockByProduitId(idProd: number): Observable<string> {
    return this.http.get(`${this.apiUrl}/stockproduit/${idProd}`, { responseType: 'text' });
  }


  findByCriteria(criteria: StockCriteria): Observable<StockageDto[]> {
    return this.http.post<StockageDto[]>(`${this.apiUrl}/findAllByCriteria`, criteria);
  }
}
