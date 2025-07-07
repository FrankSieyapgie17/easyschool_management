/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { StockageDto } from '../models/stockage-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1stockageService extends __BaseService {
  static readonly obtenirIdStockPath = '/gestion_stock_1/stockages/getIdStockage/{id}';
  static readonly getByQuantiteStockPath = '/gestion_stock_1/stockages/getQuanStockage';
  static readonly stockageListPath = '/gestion_stock_1/stockages/listeStockage';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param id undefined
   * @return successful operation
   */
  obtenirIdStockResponse(id: number): __Observable<__StrictHttpResponse<StockageDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/stockages/getIdStockage/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<StockageDto>;
      })
    );
  }
  /**
   * @param id undefined
   * @return successful operation
   */
  obtenirIdStock(id: number): __Observable<StockageDto> {
    return this.obtenirIdStockResponse(id).pipe(
      __map(_r => _r.body as StockageDto)
    );
  }

  /**
   * @return successful operation
   */
  getByQuantiteStockResponse(): __Observable<__StrictHttpResponse<StockageDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/stockages/getQuanStockage`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<StockageDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  getByQuantiteStock(): __Observable<StockageDto> {
    return this.getByQuantiteStockResponse().pipe(
      __map(_r => _r.body as StockageDto)
    );
  }

  /**
   * @return successful operation
   */
  stockageListResponse(): __Observable<__StrictHttpResponse<Array<StockageDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/stockages/listeStockage`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<StockageDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  stockageList(): __Observable<Array<StockageDto>> {
    return this.stockageListResponse().pipe(
      __map(_r => _r.body as Array<StockageDto>)
    );
  }
}

module GestionStock1stockageService {
}

export { GestionStock1stockageService }
