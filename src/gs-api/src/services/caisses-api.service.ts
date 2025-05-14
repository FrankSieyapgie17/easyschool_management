/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { CaisseBean } from '../models/caisse-bean';
import { CaissesDTO } from '../models/caisses-dto';
import { CaissesCriteria } from '../models/caisses-criteria';
@Injectable({
  providedIn: 'root',
})
class CaissesApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/caisses/Client/create';
  static readonly findAllToSynchronsePath = '/easy_school/v1/caisses/Client/findAll';
  static readonly closeCaissePath = '/easy_school/v1/caisses/closeCaisse';
  static readonly findAllCaissePath = '/easy_school/v1/caisses/findAllCaisse';
  static readonly findOpenCaissePath = '/easy_school/v1/caisses/findOpenCaisse';
  static readonly openCaissePath = '/easy_school/v1/caisses/openCaisse';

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
  createFromClientResponse(body?: CaisseBean): __Observable<__StrictHttpResponse<CaisseBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/caisses/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CaisseBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: CaisseBean): __Observable<CaisseBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as CaisseBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronseResponse(body?: CaisseBean): __Observable<__StrictHttpResponse<CaisseBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/caisses/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CaisseBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronse(body?: CaisseBean): __Observable<CaisseBean> {
    return this.findAllToSynchronseResponse(body).pipe(
      __map(_r => _r.body as CaisseBean)
    );
  }

  /**
   * @param params The `CaissesApiService.CloseCaisseParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissment`:
   *
   * @return successful operation
   */
  closeCaisseResponse(params: CaissesApiService.CloseCaisseParams): __Observable<__StrictHttpResponse<CaissesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idEtablissment != null) __params = __params.set('idEtablissment', params.idEtablissment.toString());
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/caisses/closeCaisse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CaissesDTO>;
      })
    );
  }
  /**
   * @param params The `CaissesApiService.CloseCaisseParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissment`:
   *
   * @return successful operation
   */
  closeCaisse(params: CaissesApiService.CloseCaisseParams): __Observable<CaissesDTO> {
    return this.closeCaisseResponse(params).pipe(
      __map(_r => _r.body as CaissesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllCaisseResponse(body?: CaissesCriteria): __Observable<__StrictHttpResponse<Array<CaissesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/caisses/findAllCaisse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<CaissesDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllCaisse(body?: CaissesCriteria): __Observable<Array<CaissesDTO>> {
    return this.findAllCaisseResponse(body).pipe(
      __map(_r => _r.body as Array<CaissesDTO>)
    );
  }

  /**
   * @param idEtablissment undefined
   * @return successful operation
   */
  findOpenCaisseResponse(idEtablissment: number): __Observable<__StrictHttpResponse<CaissesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (idEtablissment != null) __params = __params.set('idEtablissment', idEtablissment.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/caisses/findOpenCaisse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CaissesDTO>;
      })
    );
  }
  /**
   * @param idEtablissment undefined
   * @return successful operation
   */
  findOpenCaisse(idEtablissment: number): __Observable<CaissesDTO> {
    return this.findOpenCaisseResponse(idEtablissment).pipe(
      __map(_r => _r.body as CaissesDTO)
    );
  }

  /**
   * @param params The `CaissesApiService.OpenCaisseParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  openCaisseResponse(params: CaissesApiService.OpenCaisseParams): __Observable<__StrictHttpResponse<CaissesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/caisses/openCaisse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CaissesDTO>;
      })
    );
  }
  /**
   * @param params The `CaissesApiService.OpenCaisseParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  openCaisse(params: CaissesApiService.OpenCaisseParams): __Observable<CaissesDTO> {
    return this.openCaisseResponse(params).pipe(
      __map(_r => _r.body as CaissesDTO)
    );
  }
}

module CaissesApiService {

  /**
   * Parameters for closeCaisse
   */
  export interface CloseCaisseParams {
    language: string;
    idEtablissment: number;
  }

  /**
   * Parameters for openCaisse
   */
  export interface OpenCaisseParams {
    language: string;
    body?: CaissesDTO;
  }
}

export { CaissesApiService }
