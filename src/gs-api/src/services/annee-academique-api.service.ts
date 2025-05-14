/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { AnneeAcademiquesDTO } from '../models/annee-academiques-dto';
import { PageAnneeAcademiquesDTO } from '../models/page-annee-academiques-dto';
import { CreateAnneeAcademiqueDTO } from '../models/create-annee-academique-dto';
import { UpdateAnneeAcademiqueDTO } from '../models/update-annee-academique-dto';
@Injectable({
  providedIn: 'root',
})
class AnneeAcademiqueApiService extends __BaseService {
  static readonly changeStatutPath = '/easy_school/v1/annee_academique/changeStatut/{idAnneeAcademique}/{language}';
  static readonly findAllPath = '/easy_school/v1/annee_academique/findAll';
  static readonly findAllByIdEtablissementPath = '/easy_school/v1/annee_academique/findByIdEtablissement/{idEtablissement}';
  static readonly findByIdEtablissementPath = '/easy_school/v1/annee_academique/findByIdEtablissement/{idEtablissement}/{language}';
  static readonly findCurrentAcademicYearByIdEtablissementPath = '/easy_school/v1/annee_academique/findCurrentYearByIdEtablissement/{idEtablissement}/{language}';
  static readonly savePath = '/easy_school/v1/annee_academique/save/{language}';
  static readonly updatePath = '/easy_school/v1/annee_academique/update/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `AnneeAcademiqueApiService.ChangeStatutParams` containing the following parameters:
   *
   * - `operation`:
   *
   * - `language`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  changeStatutResponse(params: AnneeAcademiqueApiService.ChangeStatutParams): __Observable<__StrictHttpResponse<AnneeAcademiquesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.operation != null) __params = __params.set('operation', params.operation.toString());


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/annee_academique/changeStatut/${encodeURIComponent(String(params.idAnneeAcademique))}/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AnneeAcademiquesDTO>;
      })
    );
  }
  /**
   * @param params The `AnneeAcademiqueApiService.ChangeStatutParams` containing the following parameters:
   *
   * - `operation`:
   *
   * - `language`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  changeStatut(params: AnneeAcademiqueApiService.ChangeStatutParams): __Observable<AnneeAcademiquesDTO> {
    return this.changeStatutResponse(params).pipe(
      __map(_r => _r.body as AnneeAcademiquesDTO)
    );
  }

  /**
   * @param params The `AnneeAcademiqueApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `page`:
   *
   * - `ordreAPartirDe`:
   *
   * - `maxResult`:
   *
   * - `libelle`:
   *
   * - `active`:
   *
   * @return successful operation
   */
  findAllResponse(params: AnneeAcademiqueApiService.FindAllParams): __Observable<__StrictHttpResponse<PageAnneeAcademiquesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.page != null) __params = __params.set('page', params.page.toString());
    if (params.ordreAPartirDe != null) __params = __params.set('ordreAPartirDe', params.ordreAPartirDe.toString());
    if (params.maxResult != null) __params = __params.set('maxResult', params.maxResult.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    if (params.active != null) __params = __params.set('active', params.active.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/annee_academique/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PageAnneeAcademiquesDTO>;
      })
    );
  }
  /**
   * @param params The `AnneeAcademiqueApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `page`:
   *
   * - `ordreAPartirDe`:
   *
   * - `maxResult`:
   *
   * - `libelle`:
   *
   * - `active`:
   *
   * @return successful operation
   */
  findAll(params: AnneeAcademiqueApiService.FindAllParams): __Observable<PageAnneeAcademiquesDTO> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as PageAnneeAcademiquesDTO)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  findAllByIdEtablissementResponse(idEtablissement: number): __Observable<__StrictHttpResponse<Array<AnneeAcademiquesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/annee_academique/findByIdEtablissement/${encodeURIComponent(String(idEtablissement))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<AnneeAcademiquesDTO>>;
      })
    );
  }
  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  findAllByIdEtablissement(idEtablissement: number): __Observable<Array<AnneeAcademiquesDTO>> {
    return this.findAllByIdEtablissementResponse(idEtablissement).pipe(
      __map(_r => _r.body as Array<AnneeAcademiquesDTO>)
    );
  }

  /**
   * @param params The `AnneeAcademiqueApiService.FindByIdEtablissementParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  findByIdEtablissementResponse(params: AnneeAcademiqueApiService.FindByIdEtablissementParams): __Observable<__StrictHttpResponse<AnneeAcademiquesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/annee_academique/findByIdEtablissement/${encodeURIComponent(String(params.idEtablissement))}/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AnneeAcademiquesDTO>;
      })
    );
  }
  /**
   * @param params The `AnneeAcademiqueApiService.FindByIdEtablissementParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  findByIdEtablissement(params: AnneeAcademiqueApiService.FindByIdEtablissementParams): __Observable<AnneeAcademiquesDTO> {
    return this.findByIdEtablissementResponse(params).pipe(
      __map(_r => _r.body as AnneeAcademiquesDTO)
    );
  }

  /**
   * @param params The `AnneeAcademiqueApiService.FindCurrentAcademicYearByIdEtablissementParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  findCurrentAcademicYearByIdEtablissementResponse(params: AnneeAcademiqueApiService.FindCurrentAcademicYearByIdEtablissementParams): __Observable<__StrictHttpResponse<AnneeAcademiquesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/annee_academique/findCurrentYearByIdEtablissement/${encodeURIComponent(String(params.idEtablissement))}/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AnneeAcademiquesDTO>;
      })
    );
  }
  /**
   * @param params The `AnneeAcademiqueApiService.FindCurrentAcademicYearByIdEtablissementParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  findCurrentAcademicYearByIdEtablissement(params: AnneeAcademiqueApiService.FindCurrentAcademicYearByIdEtablissementParams): __Observable<AnneeAcademiquesDTO> {
    return this.findCurrentAcademicYearByIdEtablissementResponse(params).pipe(
      __map(_r => _r.body as AnneeAcademiquesDTO)
    );
  }

  /**
   * @param params The `AnneeAcademiqueApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: AnneeAcademiqueApiService.SaveParams): __Observable<__StrictHttpResponse<AnneeAcademiquesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/annee_academique/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AnneeAcademiquesDTO>;
      })
    );
  }
  /**
   * @param params The `AnneeAcademiqueApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: AnneeAcademiqueApiService.SaveParams): __Observable<AnneeAcademiquesDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as AnneeAcademiquesDTO)
    );
  }

  /**
   * @param params The `AnneeAcademiqueApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: AnneeAcademiqueApiService.UpdateParams): __Observable<__StrictHttpResponse<AnneeAcademiquesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/annee_academique/update/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AnneeAcademiquesDTO>;
      })
    );
  }
  /**
   * @param params The `AnneeAcademiqueApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: AnneeAcademiqueApiService.UpdateParams): __Observable<AnneeAcademiquesDTO> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as AnneeAcademiquesDTO)
    );
  }
}

module AnneeAcademiqueApiService {

  /**
   * Parameters for changeStatut
   */
  export interface ChangeStatutParams {
    operation: string;
    language: string;
    idAnneeAcademique: number;
  }

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    page?: number;
    ordreAPartirDe?: string;
    maxResult?: number;
    libelle?: string;
    active?: boolean;
  }

  /**
   * Parameters for findByIdEtablissement
   */
  export interface FindByIdEtablissementParams {
    language: string;
    idEtablissement: number;
  }

  /**
   * Parameters for findCurrentAcademicYearByIdEtablissement
   */
  export interface FindCurrentAcademicYearByIdEtablissementParams {
    language: string;
    idEtablissement: number;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: CreateAnneeAcademiqueDTO;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: UpdateAnneeAcademiqueDTO;
  }
}

export { AnneeAcademiqueApiService }
