/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { AppreciationsNotesDTO } from '../models/appreciations-notes-dto';
@Injectable({
  providedIn: 'root',
})
class AppreciationsNotesApiService extends __BaseService {
  static readonly deletePath = '/easy_school/v1/appreciations_notes/delete/{id}/{language}';
  static readonly findAllPath = '/easy_school/v1/appreciations_notes/findAll';
  static readonly savePath = '/easy_school/v1/appreciations_notes/save';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `AppreciationsNotesApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  deleteResponse(params: AppreciationsNotesApiService.DeleteParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/appreciations_notes/delete/${encodeURIComponent(String(params.id))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `AppreciationsNotesApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  delete(params: AppreciationsNotesApiService.DeleteParams): __Observable<null> {
    return this.deleteResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `AppreciationsNotesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: AppreciationsNotesApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<AppreciationsNotesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/appreciations_notes/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<AppreciationsNotesDTO>>;
      })
    );
  }
  /**
   * @param params The `AppreciationsNotesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: AppreciationsNotesApiService.FindAllParams): __Observable<Array<AppreciationsNotesDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<AppreciationsNotesDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: AppreciationsNotesDTO): __Observable<__StrictHttpResponse<AppreciationsNotesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/appreciations_notes/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AppreciationsNotesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: AppreciationsNotesDTO): __Observable<AppreciationsNotesDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as AppreciationsNotesDTO)
    );
  }
}

module AppreciationsNotesApiService {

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
    libelle?: string;
  }
}

export { AppreciationsNotesApiService }
