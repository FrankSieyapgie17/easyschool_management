/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { EtablissementDTO } from '../models/etablissement-dto';
import { EtablissementsCreateDTO } from '../models/etablissements-create-dto';
import { EtablissementsUpdateDTO } from '../models/etablissements-update-dto';
@Injectable({
  providedIn: 'root',
})
class EtablissementApiService extends __BaseService {
  static readonly changeStatusPath = '/easy_school/v1/etablissement/changeStatus';
  static readonly findAllPath = '/easy_school/v1/etablissement/findAll';
  static readonly findByIdPath = '/easy_school/v1/etablissement/findById/{id}';
  static readonly savePath = '/easy_school/v1/etablissement/save';
  static readonly updatePath = '/easy_school/v1/etablissement/update';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `EtablissementApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: EtablissementApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<EtablissementDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/etablissement/changeStatus`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EtablissementDTO>;
      })
    );
  }
  /**
   * @param params The `EtablissementApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatus(params: EtablissementApiService.ChangeStatusParams): __Observable<EtablissementDTO> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as EtablissementDTO)
    );
  }

  /**
   * @return successful operation
   */
  findAllResponse(): __Observable<__StrictHttpResponse<Array<EtablissementDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/etablissement/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<EtablissementDTO>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findAll(): __Observable<Array<EtablissementDTO>> {
    return this.findAllResponse().pipe(
      __map(_r => _r.body as Array<EtablissementDTO>)
    );
  }

  /**
   * @param id undefined
   * @return successful operation
   */
  findByIdResponse(id: number): __Observable<__StrictHttpResponse<EtablissementDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/etablissement/findById/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EtablissementDTO>;
      })
    );
  }
  /**
   * @param id undefined
   * @return successful operation
   */
  findById(id: number): __Observable<EtablissementDTO> {
    return this.findByIdResponse(id).pipe(
      __map(_r => _r.body as EtablissementDTO)
    );
  }

  /**
   * @param params The `EtablissementApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: EtablissementApiService.SaveParams): __Observable<__StrictHttpResponse<EtablissementDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/etablissement/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EtablissementDTO>;
      })
    );
  }
  /**
   * @param params The `EtablissementApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: EtablissementApiService.SaveParams): __Observable<EtablissementDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as EtablissementDTO)
    );
  }

  /**
   * @param params The `EtablissementApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: EtablissementApiService.UpdateParams): __Observable<__StrictHttpResponse<EtablissementDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/etablissement/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EtablissementDTO>;
      })
    );
  }
  /**
   * @param params The `EtablissementApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: EtablissementApiService.UpdateParams): __Observable<EtablissementDTO> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as EtablissementDTO)
    );
  }
}

module EtablissementApiService {

  /**
   * Parameters for changeStatus
   */
  export interface ChangeStatusParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: EtablissementsCreateDTO;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: EtablissementsUpdateDTO;
  }
}

export { EtablissementApiService }
