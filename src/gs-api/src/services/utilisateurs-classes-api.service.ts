/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { AssignationUtilisateursClassesDTO } from '../models/assignation-utilisateurs-classes-dto';
import { UtilisateursClassesDTO } from '../models/utilisateurs-classes-dto';
import { UtilisateursClassesCriteria } from '../models/utilisateurs-classes-criteria';
@Injectable({
  providedIn: 'root',
})
class UtilisateursClassesApiService extends __BaseService {
  static readonly createPath = '/easy_school/v1/utilisateurs_classes/create';
  static readonly deletePath = '/easy_school/v1/utilisateurs_classes/delete';
  static readonly findAllPath = '/easy_school/v1/utilisateurs_classes/findAll';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `UtilisateursClassesApiService.CreateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  createResponse(params: UtilisateursClassesApiService.CreateParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/utilisateurs_classes/create`,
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
   * @param params The `UtilisateursClassesApiService.CreateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  create(params: UtilisateursClassesApiService.CreateParams): __Observable<string> {
    return this.createResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param params The `UtilisateursClassesApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `ids`:
   *
   * @return successful operation
   */
  deleteResponse(params: UtilisateursClassesApiService.DeleteParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    (params.ids || []).forEach(val => {if (val != null) __params = __params.append('ids', val.toString())});
    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/utilisateurs_classes/delete`,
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
   * @param params The `UtilisateursClassesApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `ids`:
   *
   * @return successful operation
   */
  delete(params: UtilisateursClassesApiService.DeleteParams): __Observable<string> {
    return this.deleteResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: UtilisateursClassesCriteria): __Observable<__StrictHttpResponse<Array<UtilisateursClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/utilisateurs_classes/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<UtilisateursClassesDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: UtilisateursClassesCriteria): __Observable<Array<UtilisateursClassesDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<UtilisateursClassesDTO>)
    );
  }
}

module UtilisateursClassesApiService {

  /**
   * Parameters for create
   */
  export interface CreateParams {
    language: string;
    body?: AssignationUtilisateursClassesDTO;
  }

  /**
   * Parameters for delete
   */
  export interface DeleteParams {
    language: string;
    ids: Array<number>;
  }
}

export { UtilisateursClassesApiService }
