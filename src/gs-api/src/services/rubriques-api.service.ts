/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { RubriquesDTO } from '../models/rubriques-dto';
@Injectable({
  providedIn: 'root',
})
class RubriquesApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/rubriques/findAll';
  static readonly savePath = '/easy_school/v1/rubriques/save';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `RubriquesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreAPartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: RubriquesApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<RubriquesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreAPartirDe != null) __params = __params.set('ordreAPartirDe', params.ordreAPartirDe.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/rubriques/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<RubriquesDTO>>;
      })
    );
  }
  /**
   * @param params The `RubriquesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreAPartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: RubriquesApiService.FindAllParams): __Observable<Array<RubriquesDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<RubriquesDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: RubriquesDTO): __Observable<__StrictHttpResponse<RubriquesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/rubriques/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<RubriquesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: RubriquesDTO): __Observable<RubriquesDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as RubriquesDTO)
    );
  }
}

module RubriquesApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    ordreAPartirDe?: string;
    libelle?: string;
  }
}

export { RubriquesApiService }
