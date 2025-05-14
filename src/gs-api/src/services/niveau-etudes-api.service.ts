/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { NiveauEtudesDTO } from '../models/niveau-etudes-dto';
@Injectable({
  providedIn: 'root',
})
class NiveauEtudesApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/niveau_etudes/findAll';
  static readonly savePath = '/easy_school/v1/niveau_etudes/save/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `NiveauEtudesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `typeRecherche`:
   *
   * - `ordreApartirDe`:
   *
   * - `numeroniveau`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: NiveauEtudesApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<NiveauEtudesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.typeRecherche != null) __params = __params.set('typeRecherche', params.typeRecherche.toString());
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    if (params.numeroniveau != null) __params = __params.set('numeroniveau', params.numeroniveau.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/niveau_etudes/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<NiveauEtudesDTO>>;
      })
    );
  }
  /**
   * @param params The `NiveauEtudesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `typeRecherche`:
   *
   * - `ordreApartirDe`:
   *
   * - `numeroniveau`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: NiveauEtudesApiService.FindAllParams): __Observable<Array<NiveauEtudesDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<NiveauEtudesDTO>)
    );
  }

  /**
   * @param params The `NiveauEtudesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: NiveauEtudesApiService.SaveParams): __Observable<__StrictHttpResponse<NiveauEtudesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/niveau_etudes/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<NiveauEtudesDTO>;
      })
    );
  }
  /**
   * @param params The `NiveauEtudesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: NiveauEtudesApiService.SaveParams): __Observable<NiveauEtudesDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as NiveauEtudesDTO)
    );
  }
}

module NiveauEtudesApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    typeRecherche?: string;
    ordreApartirDe?: string;
    numeroniveau?: number;
    libelle?: string;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: NiveauEtudesDTO;
  }
}

export { NiveauEtudesApiService }
