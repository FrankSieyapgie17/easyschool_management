/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { CahierDeTexteDto } from '../models/cahier-de-texte-dto';
import { CahierDeTexteCriteria } from '../models/cahier-de-texte-criteria';
@Injectable({
  providedIn: 'root',
})
class CahierDeTexteService extends __BaseService {
  static readonly addCahierDeTexteToPersonnelPath = '/easy_school/v1/cahier_de_texte/add_cahier_de_texte';
  static readonly listOfPersonnelCahierDeTextePath = '/easy_school/v1/cahier_de_texte/list_teacher_cahier_de_texte';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `CahierDeTexteService.AddCahierDeTexteToPersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  addCahierDeTexteToPersonnelResponse(params: CahierDeTexteService.AddCahierDeTexteToPersonnelParams): __Observable<__StrictHttpResponse<CahierDeTexteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/cahier_de_texte/add_cahier_de_texte`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CahierDeTexteDto>;
      })
    );
  }
  /**
   * @param params The `CahierDeTexteService.AddCahierDeTexteToPersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  addCahierDeTexteToPersonnel(params: CahierDeTexteService.AddCahierDeTexteToPersonnelParams): __Observable<CahierDeTexteDto> {
    return this.addCahierDeTexteToPersonnelResponse(params).pipe(
      __map(_r => _r.body as CahierDeTexteDto)
    );
  }

  /**
   * @param params The `CahierDeTexteService.ListOfPersonnelCahierDeTexteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  listOfPersonnelCahierDeTexteResponse(params: CahierDeTexteService.ListOfPersonnelCahierDeTexteParams): __Observable<__StrictHttpResponse<Array<CahierDeTexteDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/cahier_de_texte/list_teacher_cahier_de_texte`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<CahierDeTexteDto>>;
      })
    );
  }
  /**
   * @param params The `CahierDeTexteService.ListOfPersonnelCahierDeTexteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  listOfPersonnelCahierDeTexte(params: CahierDeTexteService.ListOfPersonnelCahierDeTexteParams): __Observable<Array<CahierDeTexteDto>> {
    return this.listOfPersonnelCahierDeTexteResponse(params).pipe(
      __map(_r => _r.body as Array<CahierDeTexteDto>)
    );
  }
}

module CahierDeTexteService {

  /**
   * Parameters for addCahierDeTexteToPersonnel
   */
  export interface AddCahierDeTexteToPersonnelParams {
    language: string;
    body?: CahierDeTexteDto;
  }

  /**
   * Parameters for listOfPersonnelCahierDeTexte
   */
  export interface ListOfPersonnelCahierDeTexteParams {
    language: string;
    body?: CahierDeTexteCriteria;
  }
}

export { CahierDeTexteService }
