/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { PointagePersonnelDto } from '../models/pointage-personnel-dto';
import { PointagePersonnelCriteria } from '../models/pointage-personnel-criteria';
@Injectable({
  providedIn: 'root',
})
class PointagePersonnelApiService extends __BaseService {
  static readonly addPointagePersonnelPath = '/easy_school/v1/pointage_personnel/add';
  static readonly listPointagePersonnelPath = '/easy_school/v1/pointage_personnel/list';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `PointagePersonnelApiService.AddPointagePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  addPointagePersonnelResponse(params: PointagePersonnelApiService.AddPointagePersonnelParams): __Observable<__StrictHttpResponse<PointagePersonnelDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/pointage_personnel/add`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PointagePersonnelDto>;
      })
    );
  }
  /**
   * @param params The `PointagePersonnelApiService.AddPointagePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  addPointagePersonnel(params: PointagePersonnelApiService.AddPointagePersonnelParams): __Observable<PointagePersonnelDto> {
    return this.addPointagePersonnelResponse(params).pipe(
      __map(_r => _r.body as PointagePersonnelDto)
    );
  }

  /**
   * @param params The `PointagePersonnelApiService.ListPointagePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  listPointagePersonnelResponse(params: PointagePersonnelApiService.ListPointagePersonnelParams): __Observable<__StrictHttpResponse<Array<PointagePersonnelDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/pointage_personnel/list`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<PointagePersonnelDto>>;
      })
    );
  }
  /**
   * @param params The `PointagePersonnelApiService.ListPointagePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  listPointagePersonnel(params: PointagePersonnelApiService.ListPointagePersonnelParams): __Observable<Array<PointagePersonnelDto>> {
    return this.listPointagePersonnelResponse(params).pipe(
      __map(_r => _r.body as Array<PointagePersonnelDto>)
    );
  }
}

module PointagePersonnelApiService {

  /**
   * Parameters for addPointagePersonnel
   */
  export interface AddPointagePersonnelParams {
    language: string;
    body?: PointagePersonnelDto;
  }

  /**
   * Parameters for listPointagePersonnel
   */
  export interface ListPointagePersonnelParams {
    language: string;
    body?: PointagePersonnelCriteria;
  }
}

export { PointagePersonnelApiService }
