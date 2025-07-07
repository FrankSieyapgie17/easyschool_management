/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ProduitsDto } from '../models/produits-dto';
import { CmdClientDto } from '../models/cmd-client-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1produitService extends __BaseService {
  static readonly createProduitPath = '/gestion_stock_1/produits/createProduit';
  static readonly deletePath = '/gestion_stock_1/produits/deleteProduit/{id}';
  static readonly findByCodePath = '/gestion_stock_1/produits/getCodeProduit/{code}';
  static readonly historiqueCmdClientPath = '/gestion_stock_1/produits/listeCmdClient/{idProd}';
  static readonly findAllProduitsPath = '/gestion_stock_1/produits/listeProduit';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  createProduitResponse(body?: ProduitsDto): __Observable<__StrictHttpResponse<ProduitsDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/produits/createProduit`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ProduitsDto>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createProduit(body?: ProduitsDto): __Observable<ProduitsDto> {
    return this.createProduitResponse(body).pipe(
      __map(_r => _r.body as ProduitsDto)
    );
  }

  /**
   * @param id undefined
   * @return successful operation
   */
  deleteResponse(id: number): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/produits/deleteProduit/${encodeURIComponent(String(id))}`,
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
   * @param id undefined
   * @return successful operation
   */
  delete(id: number): __Observable<string> {
    return this.deleteResponse(id).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param code undefined
   * @return successful operation
   */
  findByCodeResponse(code: string): __Observable<__StrictHttpResponse<ProduitsDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/produits/getCodeProduit/${encodeURIComponent(String(code))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ProduitsDto>;
      })
    );
  }
  /**
   * @param code undefined
   * @return successful operation
   */
  findByCode(code: string): __Observable<ProduitsDto> {
    return this.findByCodeResponse(code).pipe(
      __map(_r => _r.body as ProduitsDto)
    );
  }

  /**
   * @param idProd undefined
   * @return successful operation
   */
  historiqueCmdClientResponse(idProd: number): __Observable<__StrictHttpResponse<Array<CmdClientDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/produits/listeCmdClient/${encodeURIComponent(String(idProd))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<CmdClientDto>>;
      })
    );
  }
  /**
   * @param idProd undefined
   * @return successful operation
   */
  historiqueCmdClient(idProd: number): __Observable<Array<CmdClientDto>> {
    return this.historiqueCmdClientResponse(idProd).pipe(
      __map(_r => _r.body as Array<CmdClientDto>)
    );
  }

  /**
   * @return successful operation
   */
  findAllProduitsResponse(): __Observable<__StrictHttpResponse<Array<ProduitsDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/produits/listeProduit`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ProduitsDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findAllProduits(): __Observable<Array<ProduitsDto>> {
    return this.findAllProduitsResponse().pipe(
      __map(_r => _r.body as Array<ProduitsDto>)
    );
  }
}

module GestionStock1produitService {
}

export { GestionStock1produitService }
