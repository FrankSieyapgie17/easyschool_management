/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { MentionsDTO } from '../models/mentions-dto';
@Injectable({
  providedIn: 'root',
})
class MentionsApiService extends __BaseService {
  static readonly deletePath = '/easy_school/v1/mentions/delete/{id}/{language}';
  static readonly findAllPath = '/easy_school/v1/mentions/findAll';
  static readonly savePath = '/easy_school/v1/mentions/save';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `MentionsApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  deleteResponse(params: MentionsApiService.DeleteParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/mentions/delete/${encodeURIComponent(String(params.id))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `MentionsApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  delete(params: MentionsApiService.DeleteParams): __Observable<null> {
    return this.deleteResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `MentionsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * @return successful operation
   */
  findAllResponse(params: MentionsApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<MentionsDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/mentions/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<MentionsDTO>>;
      })
    );
  }
  /**
   * @param params The `MentionsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * @return successful operation
   */
  findAll(params: MentionsApiService.FindAllParams): __Observable<Array<MentionsDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<MentionsDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: MentionsDTO): __Observable<__StrictHttpResponse<MentionsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/mentions/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MentionsDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: MentionsDTO): __Observable<MentionsDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as MentionsDTO)
    );
  }
}

module MentionsApiService {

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

export { MentionsApiService }
