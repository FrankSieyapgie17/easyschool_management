/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { PageScolariteEtudiantsDTO } from '../models/page-scolarite-etudiants-dto';
import { ScolariteEtudiantCriteria } from '../models/scolarite-etudiant-criteria';
import { PaiementsScolariteEtudiantDTO } from '../models/paiements-scolarite-etudiant-dto';
@Injectable({
  providedIn: 'root',
})
class ScolariteEtudiantApiService extends __BaseService {
  static readonly findAllScolariteEtudiantPath = '/easy_school/v1/scolarite_etudiant/findAll';
  static readonly getPaiementsScolariteEtudiantPath = '/easy_school/v1/scolarite_etudiant/getPaiementsScolarite';
  static readonly payScolariteEtudiantPath = '/easy_school/v1/scolarite_etudiant/payScolarite';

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
  findAllScolariteEtudiantResponse(body?: ScolariteEtudiantCriteria): __Observable<__StrictHttpResponse<PageScolariteEtudiantsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/scolarite_etudiant/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PageScolariteEtudiantsDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllScolariteEtudiant(body?: ScolariteEtudiantCriteria): __Observable<PageScolariteEtudiantsDTO> {
    return this.findAllScolariteEtudiantResponse(body).pipe(
      __map(_r => _r.body as PageScolariteEtudiantsDTO)
    );
  }

  /**
   * @param params The `ScolariteEtudiantApiService.GetPaiementsScolariteEtudiantParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  getPaiementsScolariteEtudiantResponse(params: ScolariteEtudiantApiService.GetPaiementsScolariteEtudiantParams): __Observable<__StrictHttpResponse<PaiementsScolariteEtudiantDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/scolarite_etudiant/getPaiementsScolarite`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PaiementsScolariteEtudiantDTO>;
      })
    );
  }
  /**
   * @param params The `ScolariteEtudiantApiService.GetPaiementsScolariteEtudiantParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  getPaiementsScolariteEtudiant(params: ScolariteEtudiantApiService.GetPaiementsScolariteEtudiantParams): __Observable<PaiementsScolariteEtudiantDTO> {
    return this.getPaiementsScolariteEtudiantResponse(params).pipe(
      __map(_r => _r.body as PaiementsScolariteEtudiantDTO)
    );
  }

  /**
   * @param params The `ScolariteEtudiantApiService.PayScolariteEtudiantParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  payScolariteEtudiantResponse(params: ScolariteEtudiantApiService.PayScolariteEtudiantParams): __Observable<__StrictHttpResponse<PaiementsScolariteEtudiantDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/scolarite_etudiant/payScolarite`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PaiementsScolariteEtudiantDTO>;
      })
    );
  }
  /**
   * @param params The `ScolariteEtudiantApiService.PayScolariteEtudiantParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  payScolariteEtudiant(params: ScolariteEtudiantApiService.PayScolariteEtudiantParams): __Observable<PaiementsScolariteEtudiantDTO> {
    return this.payScolariteEtudiantResponse(params).pipe(
      __map(_r => _r.body as PaiementsScolariteEtudiantDTO)
    );
  }
}

module ScolariteEtudiantApiService {

  /**
   * Parameters for getPaiementsScolariteEtudiant
   */
  export interface GetPaiementsScolariteEtudiantParams {
    language: string;
    body?: PaiementsScolariteEtudiantDTO;
  }

  /**
   * Parameters for payScolariteEtudiant
   */
  export interface PayScolariteEtudiantParams {
    language: string;
    body?: PaiementsScolariteEtudiantDTO;
  }
}

export { ScolariteEtudiantApiService }
