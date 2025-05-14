/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { LigneTransportsDTO } from '../models/ligne-transports-dto';
@Injectable({
  providedIn: 'root',
})
class LigneTransportsApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/ligne_transports/findAll';
  static readonly savePath = '/easy_school/v1/ligne_transports/save';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `LigneTransportsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: LigneTransportsApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<LigneTransportsDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/ligne_transports/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<LigneTransportsDTO>>;
      })
    );
  }
  /**
   * @param params The `LigneTransportsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: LigneTransportsApiService.FindAllParams): __Observable<Array<LigneTransportsDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<LigneTransportsDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: LigneTransportsDTO): __Observable<__StrictHttpResponse<LigneTransportsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/ligne_transports/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<LigneTransportsDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: LigneTransportsDTO): __Observable<LigneTransportsDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as LigneTransportsDTO)
    );
  }
}

module LigneTransportsApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    libelle?: string;
  }
}

export { LigneTransportsApiService }
