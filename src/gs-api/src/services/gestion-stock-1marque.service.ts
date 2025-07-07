/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { MarqueDto } from '../models/marque-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1marqueService extends __BaseService {
  static readonly addMarquePath = '/gestion_stock_1/marque/createMarque';
  static readonly deleteMarquePath = '/gestion_stock_1/marque/deleteMarque';
  static readonly findByIdMarquePath = '/gestion_stock_1/marque/findByIdMarque/{id}';
  static readonly findByNomMarquePath = '/gestion_stock_1/marque/findByNomMarque';
  static readonly findAllMarquePath = '/gestion_stock_1/marque/listeMarque';
  static readonly updateMarquePath = '/gestion_stock_1/marque/updateMarque';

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
  addMarqueResponse(body?: MarqueDto): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/marque/createMarque`,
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
   * @param body undefined
   * @return successful operation
   */
  addMarque(body?: MarqueDto): __Observable<string> {
    return this.addMarqueResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param id undefined
   * @return successful operation
   */
  deleteMarqueResponse(id: number): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (id != null) __params = __params.set('id', id.toString());
    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/marque/deleteMarque`,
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
  deleteMarque(id: number): __Observable<string> {
    return this.deleteMarqueResponse(id).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param id undefined
   * @return successful operation
   */
  findByIdMarqueResponse(id: number): __Observable<__StrictHttpResponse<MarqueDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/marque/findByIdMarque/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MarqueDto>;
      })
    );
  }
  /**
   * @param id undefined
   * @return successful operation
   */
  findByIdMarque(id: number): __Observable<MarqueDto> {
    return this.findByIdMarqueResponse(id).pipe(
      __map(_r => _r.body as MarqueDto)
    );
  }

  /**
   * @param nom undefined
   * @return successful operation
   */
  findByNomMarqueResponse(nom: string): __Observable<__StrictHttpResponse<MarqueDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (nom != null) __params = __params.set('nom', nom.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/marque/findByNomMarque`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MarqueDto>;
      })
    );
  }
  /**
   * @param nom undefined
   * @return successful operation
   */
  findByNomMarque(nom: string): __Observable<MarqueDto> {
    return this.findByNomMarqueResponse(nom).pipe(
      __map(_r => _r.body as MarqueDto)
    );
  }

  /**
   * @return successful operation
   */
  findAllMarqueResponse(): __Observable<__StrictHttpResponse<Array<MarqueDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/marque/listeMarque`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<MarqueDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findAllMarque(): __Observable<Array<MarqueDto>> {
    return this.findAllMarqueResponse().pipe(
      __map(_r => _r.body as Array<MarqueDto>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  updateMarqueResponse(body?: MarqueDto): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/gestion_stock_1/marque/updateMarque`,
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
   * @param body undefined
   * @return successful operation
   */
  updateMarque(body?: MarqueDto): __Observable<string> {
    return this.updateMarqueResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }
}

module GestionStock1marqueService {
}

export { GestionStock1marqueService }
