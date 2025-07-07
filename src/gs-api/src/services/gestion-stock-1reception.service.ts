/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ReceptionDto } from '../models/reception-dto';
import { ProduitRecuDto } from '../models/produit-recu-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1receptionService extends __BaseService {
  static readonly addProdToReceptionPath = '/gestion_stock_1/receptions/addProdToReception/{idRecep}';
  static readonly deleteReceptionPath = '/gestion_stock_1/receptions/delete/{id}';
  static readonly receptionListPath = '/gestion_stock_1/receptions/liste';
  static readonly updateQtProdToRecepPath = '/gestion_stock_1/receptions/reception/{idRecep}/{ProdId}/{newQte}';
  static readonly removeProdToReceptionPath = '/gestion_stock_1/receptions/removeProductToReception/{idRecep}/{prodId}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `GestionStock1receptionService.AddProdToReceptionParams` containing the following parameters:
   *
   * - `idRecep`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  addProdToReceptionResponse(params: GestionStock1receptionService.AddProdToReceptionParams): __Observable<__StrictHttpResponse<ReceptionDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/receptions/addProdToReception/${encodeURIComponent(String(params.idRecep))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReceptionDto>;
      })
    );
  }
  /**
   * @param params The `GestionStock1receptionService.AddProdToReceptionParams` containing the following parameters:
   *
   * - `idRecep`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  addProdToReception(params: GestionStock1receptionService.AddProdToReceptionParams): __Observable<ReceptionDto> {
    return this.addProdToReceptionResponse(params).pipe(
      __map(_r => _r.body as ReceptionDto)
    );
  }

  /**
   * @param id undefined
   */
  deleteReceptionResponse(id: number): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/receptions/delete/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<null>;
      })
    );
  }
  /**
   * @param id undefined
   */
  deleteReception(id: number): __Observable<null> {
    return this.deleteReceptionResponse(id).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @return successful operation
   */
  receptionListResponse(): __Observable<__StrictHttpResponse<Array<ReceptionDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/receptions/liste`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ReceptionDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  receptionList(): __Observable<Array<ReceptionDto>> {
    return this.receptionListResponse().pipe(
      __map(_r => _r.body as Array<ReceptionDto>)
    );
  }

  /**
   * @param params The `GestionStock1receptionService.UpdateQtProdToRecepParams` containing the following parameters:
   *
   * - `newQte`:
   *
   * - `idRecep`:
   *
   * - `ProdId`:
   *
   * @return successful operation
   */
  updateQtProdToRecepResponse(params: GestionStock1receptionService.UpdateQtProdToRecepParams): __Observable<__StrictHttpResponse<ReceptionDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;



    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/receptions/reception/${encodeURIComponent(String(params.idRecep))}/${encodeURIComponent(String(params.ProdId))}/${encodeURIComponent(String(params.newQte))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReceptionDto>;
      })
    );
  }
  /**
   * @param params The `GestionStock1receptionService.UpdateQtProdToRecepParams` containing the following parameters:
   *
   * - `newQte`:
   *
   * - `idRecep`:
   *
   * - `ProdId`:
   *
   * @return successful operation
   */
  updateQtProdToRecep(params: GestionStock1receptionService.UpdateQtProdToRecepParams): __Observable<ReceptionDto> {
    return this.updateQtProdToRecepResponse(params).pipe(
      __map(_r => _r.body as ReceptionDto)
    );
  }

  /**
   * @param params The `GestionStock1receptionService.RemoveProdToReceptionParams` containing the following parameters:
   *
   * - `prodId`:
   *
   * - `idRecep`:
   *
   * @return successful operation
   */
  removeProdToReceptionResponse(params: GestionStock1receptionService.RemoveProdToReceptionParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/receptions/removeProductToReception/${encodeURIComponent(String(params.idRecep))}/${encodeURIComponent(String(params.prodId))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<string>;
      })
    );
  }
  /**
   * @param params The `GestionStock1receptionService.RemoveProdToReceptionParams` containing the following parameters:
   *
   * - `prodId`:
   *
   * - `idRecep`:
   *
   * @return successful operation
   */
  removeProdToReception(params: GestionStock1receptionService.RemoveProdToReceptionParams): __Observable<string> {
    return this.removeProdToReceptionResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }
}

module GestionStock1receptionService {

  /**
   * Parameters for addProdToReception
   */
  export interface AddProdToReceptionParams {
    idRecep: number;
    body?: ProduitRecuDto;
  }

  /**
   * Parameters for updateQtProdToRecep
   */
  export interface UpdateQtProdToRecepParams {
    newQte: number;
    idRecep: number;
    ProdId: number;
  }

  /**
   * Parameters for removeProdToReception
   */
  export interface RemoveProdToReceptionParams {
    prodId: number;
    idRecep: number;
  }
}

export { GestionStock1receptionService }
