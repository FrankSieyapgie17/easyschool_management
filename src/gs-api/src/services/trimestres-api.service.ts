/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { TrimestreDTO } from '../models/trimestre-dto';
import { TrimestresCriteria } from '../models/trimestres-criteria';
@Injectable({
  providedIn: 'root',
})
class TrimestresApiService extends __BaseService {
  static readonly changeStatusPath = '/easy_school/v1/trimestres/changeStatus';
  static readonly findAllPath = '/easy_school/v1/trimestres/findAll';
  static readonly updatePath = '/easy_school/v1/trimestres/update/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `TrimestresApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `operation`:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: TrimestresApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<TrimestreDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.operation != null) __params = __params.set('operation', params.operation.toString());
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/trimestres/changeStatus`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<TrimestreDTO>;
      })
    );
  }
  /**
   * @param params The `TrimestresApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `operation`:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatus(params: TrimestresApiService.ChangeStatusParams): __Observable<TrimestreDTO> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as TrimestreDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: TrimestresCriteria): __Observable<__StrictHttpResponse<Array<TrimestreDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/trimestres/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<TrimestreDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: TrimestresCriteria): __Observable<Array<TrimestreDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<TrimestreDTO>)
    );
  }

  /**
   * @param params The `TrimestresApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: TrimestresApiService.UpdateParams): __Observable<__StrictHttpResponse<TrimestreDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/trimestres/update/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<TrimestreDTO>;
      })
    );
  }
  /**
   * @param params The `TrimestresApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: TrimestresApiService.UpdateParams): __Observable<TrimestreDTO> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as TrimestreDTO)
    );
  }
}

module TrimestresApiService {

  /**
   * Parameters for changeStatus
   */
  export interface ChangeStatusParams {
    operation: string;
    language: string;
    id: number;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: TrimestreDTO;
  }
}

export { TrimestresApiService }
