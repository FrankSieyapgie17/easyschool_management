/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { SantionsDTO } from '../models/santions-dto';
@Injectable({
  providedIn: 'root',
})
class SantionsApiService extends __BaseService {
  static readonly deletePath = '/easy_school/v1/santions/delete/{id}/{language}';
  static readonly findAllPath = '/easy_school/v1/santions/findAll';
  static readonly savePath = '/easy_school/v1/santions/save';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `SantionsApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  deleteResponse(params: SantionsApiService.DeleteParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/santions/delete/${encodeURIComponent(String(params.id))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `SantionsApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  delete(params: SantionsApiService.DeleteParams): __Observable<null> {
    return this.deleteResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `SantionsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * @return successful operation
   */
  findAllResponse(params: SantionsApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<SantionsDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/santions/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<SantionsDTO>>;
      })
    );
  }
  /**
   * @param params The `SantionsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * @return successful operation
   */
  findAll(params: SantionsApiService.FindAllParams): __Observable<Array<SantionsDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<SantionsDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: SantionsDTO): __Observable<__StrictHttpResponse<SantionsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/santions/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<SantionsDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: SantionsDTO): __Observable<SantionsDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as SantionsDTO)
    );
  }
}

module SantionsApiService {

  /**
   * Parameters for delete
   */
  export interface DeleteParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    ordreApartirDe?: string;
  }
}

export { SantionsApiService }
