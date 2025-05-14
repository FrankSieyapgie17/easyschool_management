/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { InscriptionBean } from '../models/inscription-bean';
import { PageInscriptionsDTO } from '../models/page-inscriptions-dto';
import { InscritptionCriteria } from '../models/inscritption-criteria';
import { ClassesDTO } from '../models/classes-dto';
import { InscriptionsDTO } from '../models/inscriptions-dto';
@Injectable({
  providedIn: 'root',
})
class InscriptionsApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/inscriptions/Client/create';
  static readonly findAllToSynchronsePath = '/easy_school/v1/inscriptions/Client/findAll';
  static readonly checkEleveAlreadyInscritPath = '/easy_school/v1/inscriptions/checkEleveAlreadyInscrit';
  static readonly findAllPath = '/easy_school/v1/inscriptions/findAll';
  static readonly getClassesWithNombreElevesPath = '/easy_school/v1/inscriptions/getClassesWithNombreEleves';
  static readonly savePath = '/easy_school/v1/inscriptions/save';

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
  createFromClientResponse(body?: InscriptionBean): __Observable<__StrictHttpResponse<InscriptionBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/inscriptions/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<InscriptionBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: InscriptionBean): __Observable<InscriptionBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as InscriptionBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronseResponse(body?: InscriptionBean): __Observable<__StrictHttpResponse<InscriptionBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/inscriptions/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<InscriptionBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronse(body?: InscriptionBean): __Observable<InscriptionBean> {
    return this.findAllToSynchronseResponse(body).pipe(
      __map(_r => _r.body as InscriptionBean)
    );
  }

  /**
   * @param params The `InscriptionsApiService.CheckEleveAlreadyInscritParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idEleve`:
   *
   * - `idAnneeAcademique`:
   */
  checkEleveAlreadyInscritResponse(params: InscriptionsApiService.CheckEleveAlreadyInscritParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idEleve != null) __params = __params.set('idEleve', params.idEleve.toString());
    if (params.idAnneeAcademique != null) __params = __params.set('idAnneeAcademique', params.idAnneeAcademique.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/inscriptions/checkEleveAlreadyInscrit`,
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
   * @param params The `InscriptionsApiService.CheckEleveAlreadyInscritParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idEleve`:
   *
   * - `idAnneeAcademique`:
   */
  checkEleveAlreadyInscrit(params: InscriptionsApiService.CheckEleveAlreadyInscritParams): __Observable<null> {
    return this.checkEleveAlreadyInscritResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: InscritptionCriteria): __Observable<__StrictHttpResponse<PageInscriptionsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/inscriptions/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PageInscriptionsDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: InscritptionCriteria): __Observable<PageInscriptionsDTO> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as PageInscriptionsDTO)
    );
  }

  /**
   * @param params The `InscriptionsApiService.GetClassesWithNombreElevesParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  getClassesWithNombreElevesResponse(params: InscriptionsApiService.GetClassesWithNombreElevesParams): __Observable<__StrictHttpResponse<Array<ClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idAnneeAcademique != null) __params = __params.set('idAnneeAcademique', params.idAnneeAcademique.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/inscriptions/getClassesWithNombreEleves`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ClassesDTO>>;
      })
    );
  }
  /**
   * @param params The `InscriptionsApiService.GetClassesWithNombreElevesParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  getClassesWithNombreEleves(params: InscriptionsApiService.GetClassesWithNombreElevesParams): __Observable<Array<ClassesDTO>> {
    return this.getClassesWithNombreElevesResponse(params).pipe(
      __map(_r => _r.body as Array<ClassesDTO>)
    );
  }

  /**
   * @param params The `InscriptionsApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: InscriptionsApiService.SaveParams): __Observable<__StrictHttpResponse<InscriptionsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/inscriptions/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<InscriptionsDTO>;
      })
    );
  }
  /**
   * @param params The `InscriptionsApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: InscriptionsApiService.SaveParams): __Observable<InscriptionsDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as InscriptionsDTO)
    );
  }
}

module InscriptionsApiService {

  /**
   * Parameters for checkEleveAlreadyInscrit
   */
  export interface CheckEleveAlreadyInscritParams {
    language: string;
    idEtablissement: number;
    idEleve: number;
    idAnneeAcademique: number;
  }

  /**
   * Parameters for getClassesWithNombreEleves
   */
  export interface GetClassesWithNombreElevesParams {
    language: string;
    idEtablissement: number;
    idAnneeAcademique: number;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: InscriptionsDTO;
  }
}

export { InscriptionsApiService }
