/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { MotifsExcluxionsDTO } from '../models/motifs-excluxions-dto';
@Injectable({
  providedIn: 'root',
})
class MotifsExclusionsApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/motifs_exclusions/findAll';
  static readonly savePath = '/easy_school/v1/motifs_exclusions/save';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `MotifsExclusionsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: MotifsExclusionsApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<MotifsExcluxionsDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/motifs_exclusions/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<MotifsExcluxionsDTO>>;
      })
    );
  }
  /**
   * @param params The `MotifsExclusionsApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: MotifsExclusionsApiService.FindAllParams): __Observable<Array<MotifsExcluxionsDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<MotifsExcluxionsDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: MotifsExcluxionsDTO): __Observable<__StrictHttpResponse<MotifsExcluxionsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/motifs_exclusions/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MotifsExcluxionsDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: MotifsExcluxionsDTO): __Observable<MotifsExcluxionsDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as MotifsExcluxionsDTO)
    );
  }
}

module MotifsExclusionsApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    libelle?: string;
  }
}

export { MotifsExclusionsApiService }
