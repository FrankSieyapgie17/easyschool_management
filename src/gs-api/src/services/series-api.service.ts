/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { SeriesDTO } from '../models/series-dto';
@Injectable({
  providedIn: 'root',
})
class SeriesApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/series/findAll';
  static readonly savePath = '/easy_school/v1/series/save/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `SeriesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreAPartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: SeriesApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<SeriesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreAPartirDe != null) __params = __params.set('ordreAPartirDe', params.ordreAPartirDe.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/series/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<SeriesDTO>>;
      })
    );
  }
  /**
   * @param params The `SeriesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreAPartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: SeriesApiService.FindAllParams): __Observable<Array<SeriesDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<SeriesDTO>)
    );
  }

  /**
   * @param params The `SeriesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: SeriesApiService.SaveParams): __Observable<__StrictHttpResponse<SeriesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/series/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<SeriesDTO>;
      })
    );
  }
  /**
   * @param params The `SeriesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: SeriesApiService.SaveParams): __Observable<SeriesDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as SeriesDTO)
    );
  }
}

module SeriesApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    ordreAPartirDe?: string;
    libelle?: string;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: SeriesDTO;
  }
}

export { SeriesApiService }
