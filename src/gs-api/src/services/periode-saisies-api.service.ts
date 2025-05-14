/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { PeriodeSaisieBean } from '../models/periode-saisie-bean';
import { PeriodeSaisiesDTO } from '../models/periode-saisies-dto';
import { PeriodeSaisiesCriteria } from '../models/periode-saisies-criteria';
import { PeriodeSaisiesCreateDTO } from '../models/periode-saisies-create-dto';
import { PeriodeSaisieUpdateDTO } from '../models/periode-saisie-update-dto';
@Injectable({
  providedIn: 'root',
})
class PeriodeSaisiesApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/periode_saisies/Client/create';
  static readonly findAllForClientPath = '/easy_school/v1/periode_saisies/Client/findAll';
  static readonly changeStatusPath = '/easy_school/v1/periode_saisies/changeStatus';
  static readonly findAllPath = '/easy_school/v1/periode_saisies/findAll';
  static readonly savePath = '/easy_school/v1/periode_saisies/save/{language}';
  static readonly updatePath = '/easy_school/v1/periode_saisies/update';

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
  createFromClientResponse(body?: PeriodeSaisieBean): __Observable<__StrictHttpResponse<PeriodeSaisieBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/periode_saisies/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PeriodeSaisieBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: PeriodeSaisieBean): __Observable<PeriodeSaisieBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as PeriodeSaisieBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllForClientResponse(body?: PeriodeSaisieBean): __Observable<__StrictHttpResponse<PeriodeSaisieBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/periode_saisies/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PeriodeSaisieBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllForClient(body?: PeriodeSaisieBean): __Observable<PeriodeSaisieBean> {
    return this.findAllForClientResponse(body).pipe(
      __map(_r => _r.body as PeriodeSaisieBean)
    );
  }

  /**
   * @param params The `PeriodeSaisiesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idsPeriodes`:
   *
   * - `activate`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: PeriodeSaisiesApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<Array<PeriodeSaisiesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    (params.idsPeriodes || []).forEach(val => {if (val != null) __params = __params.append('idsPeriodes', val.toString())});
    if (params.activate != null) __params = __params.set('activate', params.activate.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/periode_saisies/changeStatus`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<PeriodeSaisiesDTO>>;
      })
    );
  }
  /**
   * @param params The `PeriodeSaisiesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idsPeriodes`:
   *
   * - `activate`:
   *
   * @return successful operation
   */
  changeStatus(params: PeriodeSaisiesApiService.ChangeStatusParams): __Observable<Array<PeriodeSaisiesDTO>> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as Array<PeriodeSaisiesDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: PeriodeSaisiesCriteria): __Observable<__StrictHttpResponse<Array<PeriodeSaisiesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/periode_saisies/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<PeriodeSaisiesDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: PeriodeSaisiesCriteria): __Observable<Array<PeriodeSaisiesDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<PeriodeSaisiesDTO>)
    );
  }

  /**
   * @param params The `PeriodeSaisiesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: PeriodeSaisiesApiService.SaveParams): __Observable<__StrictHttpResponse<PeriodeSaisiesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/periode_saisies/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PeriodeSaisiesDTO>;
      })
    );
  }
  /**
   * @param params The `PeriodeSaisiesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: PeriodeSaisiesApiService.SaveParams): __Observable<PeriodeSaisiesDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as PeriodeSaisiesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  updateResponse(body?: PeriodeSaisieUpdateDTO): __Observable<__StrictHttpResponse<PeriodeSaisiesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/periode_saisies/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PeriodeSaisiesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  update(body?: PeriodeSaisieUpdateDTO): __Observable<PeriodeSaisiesDTO> {
    return this.updateResponse(body).pipe(
      __map(_r => _r.body as PeriodeSaisiesDTO)
    );
  }
}

module PeriodeSaisiesApiService {

  /**
   * Parameters for changeStatus
   */
  export interface ChangeStatusParams {
    language: string;
    idsPeriodes: Array<number>;
    activate: boolean;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: PeriodeSaisiesCreateDTO;
  }
}

export { PeriodeSaisiesApiService }
