/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { FiliereDTO } from '../models/filiere-dto';
@Injectable({
  providedIn: 'root',
})
class FilieresApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/filieres/findAll';
  static readonly savePath = '/easy_school/v1/filieres/save/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `FilieresApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: FilieresApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<FiliereDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/filieres/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<FiliereDTO>>;
      })
    );
  }
  /**
   * @param params The `FilieresApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: FilieresApiService.FindAllParams): __Observable<Array<FiliereDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<FiliereDTO>)
    );
  }

  /**
   * @param params The `FilieresApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: FilieresApiService.SaveParams): __Observable<__StrictHttpResponse<FiliereDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/filieres/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<FiliereDTO>;
      })
    );
  }
  /**
   * @param params The `FilieresApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: FilieresApiService.SaveParams): __Observable<FiliereDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as FiliereDTO)
    );
  }
}

module FilieresApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    ordreApartirDe?: string;
    libelle?: string;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: FiliereDTO;
  }
}

export { FilieresApiService }
