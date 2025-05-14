/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { PaiementScolaritesBean } from '../models/paiement-scolarites-bean';
import { PagePaiementScolaritesDTO } from '../models/page-paiement-scolarites-dto';
import { PaiementScolariteCriteria } from '../models/paiement-scolarite-criteria';
import { PaiementScolaritesDTO } from '../models/paiement-scolarites-dto';
import { PaiementScolaritesUpdateDTO } from '../models/paiement-scolarites-update-dto';
@Injectable({
  providedIn: 'root',
})
class PaiementScolariteApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/paiement_scolarite/Client/create';
  static readonly findAllToSynchronsePath = '/easy_school/v1/paiement_scolarite/Client/findAll';
  static readonly findAllPath = '/easy_school/v1/paiement_scolarite/findAll';
  static readonly findAllByElevePath = '/easy_school/v1/paiement_scolarite/findAllByEleve';
  static readonly updatePath = '/easy_school/v1/paiement_scolarite/update';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClientResponse(body?: PaiementScolaritesBean): __Observable<__StrictHttpResponse<PaiementScolaritesBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/paiement_scolarite/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PaiementScolaritesBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: PaiementScolaritesBean): __Observable<PaiementScolaritesBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as PaiementScolaritesBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronseResponse(body?: PaiementScolaritesBean): __Observable<__StrictHttpResponse<PaiementScolaritesBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/paiement_scolarite/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PaiementScolaritesBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronse(body?: PaiementScolaritesBean): __Observable<PaiementScolaritesBean> {
    return this.findAllToSynchronseResponse(body).pipe(
      __map(_r => _r.body as PaiementScolaritesBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: PaiementScolariteCriteria): __Observable<__StrictHttpResponse<PagePaiementScolaritesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/paiement_scolarite/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PagePaiementScolaritesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: PaiementScolariteCriteria): __Observable<PagePaiementScolaritesDTO> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as PagePaiementScolaritesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllByEleveResponse(body?: PaiementScolaritesDTO): __Observable<__StrictHttpResponse<Array<PaiementScolaritesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/paiement_scolarite/findAllByEleve`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<PaiementScolaritesDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllByEleve(body?: PaiementScolaritesDTO): __Observable<Array<PaiementScolaritesDTO>> {
    return this.findAllByEleveResponse(body).pipe(
      __map(_r => _r.body as Array<PaiementScolaritesDTO>)
    );
  }

  /**
   * @param params The `PaiementScolariteApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: PaiementScolariteApiService.UpdateParams): __Observable<__StrictHttpResponse<PaiementScolaritesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/paiement_scolarite/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PaiementScolaritesDTO>;
      })
    );
  }
  /**
   * @param params The `PaiementScolariteApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: PaiementScolariteApiService.UpdateParams): __Observable<PaiementScolaritesDTO> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as PaiementScolaritesDTO)
    );
  }
}

module PaiementScolariteApiService {

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: PaiementScolaritesUpdateDTO;
  }
}

export { PaiementScolariteApiService }
