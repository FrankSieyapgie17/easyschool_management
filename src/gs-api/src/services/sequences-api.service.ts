/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { SequencesDTO } from '../models/sequences-dto';
import { SequencesCriteria } from '../models/sequences-criteria';
@Injectable({
  providedIn: 'root',
})
class SequencesApiService extends __BaseService {
  static readonly changeStatusPath = '/easy_school/v1/sequences/changeStatus';
  static readonly createSequencePath = '/easy_school/v1/sequences/createSequence';
  static readonly findAllPath = '/easy_school/v1/sequences/findAll';
  static readonly findAllByEtablissementAndAnneeAcademiquePath = '/easy_school/v1/sequences/findAllByEtablissementAndAnneeAcademique/{idEtablissement}';
  static readonly updateSequencePath = '/easy_school/v1/sequences/updateSequence';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `SequencesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `operation`:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: SequencesApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<SequencesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.operation != null) __params = __params.set('operation', params.operation.toString());
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/sequences/changeStatus`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<SequencesDTO>;
      })
    );
  }
  /**
   * @param params The `SequencesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `operation`:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatus(params: SequencesApiService.ChangeStatusParams): __Observable<SequencesDTO> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as SequencesDTO)
    );
  }

  /**
   * @param params The `SequencesApiService.CreateSequenceParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  createSequenceResponse(params: SequencesApiService.CreateSequenceParams): __Observable<__StrictHttpResponse<SequencesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/sequences/createSequence`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<SequencesDTO>;
      })
    );
  }
  /**
   * @param params The `SequencesApiService.CreateSequenceParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  createSequence(params: SequencesApiService.CreateSequenceParams): __Observable<SequencesDTO> {
    return this.createSequenceResponse(params).pipe(
      __map(_r => _r.body as SequencesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: SequencesCriteria): __Observable<__StrictHttpResponse<Array<SequencesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/sequences/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<SequencesDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: SequencesCriteria): __Observable<Array<SequencesDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<SequencesDTO>)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  findAllByEtablissementAndAnneeAcademiqueResponse(idEtablissement: number): __Observable<__StrictHttpResponse<Array<SequencesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/sequences/findAllByEtablissementAndAnneeAcademique/${encodeURIComponent(String(idEtablissement))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<SequencesDTO>>;
      })
    );
  }
  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  findAllByEtablissementAndAnneeAcademique(idEtablissement: number): __Observable<Array<SequencesDTO>> {
    return this.findAllByEtablissementAndAnneeAcademiqueResponse(idEtablissement).pipe(
      __map(_r => _r.body as Array<SequencesDTO>)
    );
  }

  /**
   * @param params The `SequencesApiService.UpdateSequenceParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateSequenceResponse(params: SequencesApiService.UpdateSequenceParams): __Observable<__StrictHttpResponse<SequencesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/sequences/updateSequence`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<SequencesDTO>;
      })
    );
  }
  /**
   * @param params The `SequencesApiService.UpdateSequenceParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateSequence(params: SequencesApiService.UpdateSequenceParams): __Observable<SequencesDTO> {
    return this.updateSequenceResponse(params).pipe(
      __map(_r => _r.body as SequencesDTO)
    );
  }
}

module SequencesApiService {

  /**
   * Parameters for changeStatus
   */
  export interface ChangeStatusParams {
    operation: string;
    language: string;
    id: number;
  }

  /**
   * Parameters for createSequence
   */
  export interface CreateSequenceParams {
    language: string;
    body?: SequencesDTO;
  }

  /**
   * Parameters for updateSequence
   */
  export interface UpdateSequenceParams {
    language: string;
    body?: SequencesDTO;
  }
}

export { SequencesApiService }
