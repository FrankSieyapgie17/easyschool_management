/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { CyclesDTO } from '../models/cycles-dto';
@Injectable({
  providedIn: 'root',
})
class CyclesApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/cycles/findAll';
  static readonly savePath = '/easy_school/v1/cycles/save/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `CyclesApiService.FindAllParams` containing the following parameters:
   *
   * - `ordreApartirDe`:
   *
   * - `libelle`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  findAllResponse(params: CyclesApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<CyclesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/cycles/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<CyclesDTO>>;
      })
    );
  }
  /**
   * @param params The `CyclesApiService.FindAllParams` containing the following parameters:
   *
   * - `ordreApartirDe`:
   *
   * - `libelle`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  findAll(params: CyclesApiService.FindAllParams): __Observable<Array<CyclesDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<CyclesDTO>)
    );
  }

  /**
   * @param params The `CyclesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: CyclesApiService.SaveParams): __Observable<__StrictHttpResponse<CyclesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/cycles/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CyclesDTO>;
      })
    );
  }
  /**
   * @param params The `CyclesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: CyclesApiService.SaveParams): __Observable<CyclesDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as CyclesDTO)
    );
  }
}

module CyclesApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    ordreApartirDe?: string;
    libelle?: string;
    idEtablissement?: number;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: CyclesDTO;
  }
}

export { CyclesApiService }
