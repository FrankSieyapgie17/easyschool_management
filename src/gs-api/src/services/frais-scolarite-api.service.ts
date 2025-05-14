/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { FraisScolariteListDTO } from '../models/frais-scolarite-list-dto';
import { FraisScolariteCopyDTO } from '../models/frais-scolarite-copy-dto';
import { FraisScolariteCreateDTO } from '../models/frais-scolarite-create-dto';
import { FraisScolaritesCriteria } from '../models/frais-scolarites-criteria';
import { ClassesDTO } from '../models/classes-dto';
import { FraisScolariteMontantDTO } from '../models/frais-scolarite-montant-dto';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { FraisScolariteUpdateDTO } from '../models/frais-scolarite-update-dto';
@Injectable({
  providedIn: 'root',
})
class FraisScolariteApiService extends __BaseService {
  static readonly copyByAnneeAcademiquePath = '/easy_school/v1/fraisScolarite/copyByAnneeAcademique';
  static readonly createPath = '/easy_school/v1/fraisScolarite/create';
  static readonly deletePath = '/easy_school/v1/fraisScolarite/delete';
  static readonly findAllPath = '/easy_school/v1/fraisScolarite/findAll';
  static readonly findAllByClassePath = '/easy_school/v1/fraisScolarite/findAllByClasse';
  static readonly findAllClassesWithoutScolaritePath = '/easy_school/v1/fraisScolarite/findAllClassesWithoutScolarite';
  static readonly findByIdPath = '/easy_school/v1/fraisScolarite/findById';
  static readonly getMontantScolariteByClassePath = '/easy_school/v1/fraisScolarite/getMontantScolariteByClasse';
  static readonly imprimerListesScolaritePath = '/easy_school/v1/fraisScolarite/imprimerListesScolarite';
  static readonly updatePath = '/easy_school/v1/fraisScolarite/update';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `FraisScolariteApiService.CopyByAnneeAcademiqueParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  copyByAnneeAcademiqueResponse(params: FraisScolariteApiService.CopyByAnneeAcademiqueParams): __Observable<__StrictHttpResponse<Array<FraisScolariteListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/fraisScolarite/copyByAnneeAcademique`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<FraisScolariteListDTO>>;
      })
    );
  }
  /**
   * @param params The `FraisScolariteApiService.CopyByAnneeAcademiqueParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  copyByAnneeAcademique(params: FraisScolariteApiService.CopyByAnneeAcademiqueParams): __Observable<Array<FraisScolariteListDTO>> {
    return this.copyByAnneeAcademiqueResponse(params).pipe(
      __map(_r => _r.body as Array<FraisScolariteListDTO>)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.CreateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  createResponse(params: FraisScolariteApiService.CreateParams): __Observable<__StrictHttpResponse<Array<FraisScolariteListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/fraisScolarite/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<FraisScolariteListDTO>>;
      })
    );
  }
  /**
   * @param params The `FraisScolariteApiService.CreateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  create(params: FraisScolariteApiService.CreateParams): __Observable<Array<FraisScolariteListDTO>> {
    return this.createResponse(params).pipe(
      __map(_r => _r.body as Array<FraisScolariteListDTO>)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  deleteResponse(params: FraisScolariteApiService.DeleteParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    (params.id || []).forEach(val => {if (val != null) __params = __params.append('id', val.toString())});
    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/fraisScolarite/delete`,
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
   * @param params The `FraisScolariteApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  delete(params: FraisScolariteApiService.DeleteParams): __Observable<null> {
    return this.deleteResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: FraisScolaritesCriteria): __Observable<__StrictHttpResponse<Array<FraisScolariteListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/fraisScolarite/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<FraisScolariteListDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: FraisScolaritesCriteria): __Observable<Array<FraisScolariteListDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<FraisScolariteListDTO>)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.FindAllByClasseParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  findAllByClasseResponse(params: FraisScolariteApiService.FindAllByClasseParams): __Observable<__StrictHttpResponse<Array<FraisScolariteListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    if (params.idAnneeAcademique != null) __params = __params.set('idAnneeAcademique', params.idAnneeAcademique.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/fraisScolarite/findAllByClasse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<FraisScolariteListDTO>>;
      })
    );
  }
  /**
   * @param params The `FraisScolariteApiService.FindAllByClasseParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  findAllByClasse(params: FraisScolariteApiService.FindAllByClasseParams): __Observable<Array<FraisScolariteListDTO>> {
    return this.findAllByClasseResponse(params).pipe(
      __map(_r => _r.body as Array<FraisScolariteListDTO>)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.FindAllClassesWithoutScolariteParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  findAllClassesWithoutScolariteResponse(params: FraisScolariteApiService.FindAllClassesWithoutScolariteParams): __Observable<__StrictHttpResponse<Array<ClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idAnneeAcademique != null) __params = __params.set('idAnneeAcademique', params.idAnneeAcademique.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/fraisScolarite/findAllClassesWithoutScolarite`,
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
   * @param params The `FraisScolariteApiService.FindAllClassesWithoutScolariteParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  findAllClassesWithoutScolarite(params: FraisScolariteApiService.FindAllClassesWithoutScolariteParams): __Observable<Array<ClassesDTO>> {
    return this.findAllClassesWithoutScolariteResponse(params).pipe(
      __map(_r => _r.body as Array<ClassesDTO>)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.FindByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  findByIdResponse(params: FraisScolariteApiService.FindByIdParams): __Observable<__StrictHttpResponse<FraisScolariteListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/fraisScolarite/findById`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<FraisScolariteListDTO>;
      })
    );
  }
  /**
   * @param params The `FraisScolariteApiService.FindByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  findById(params: FraisScolariteApiService.FindByIdParams): __Observable<FraisScolariteListDTO> {
    return this.findByIdResponse(params).pipe(
      __map(_r => _r.body as FraisScolariteListDTO)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.GetMontantScolariteByClasseParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  getMontantScolariteByClasseResponse(params: FraisScolariteApiService.GetMontantScolariteByClasseParams): __Observable<__StrictHttpResponse<FraisScolariteMontantDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    if (params.idAnneeAcademique != null) __params = __params.set('idAnneeAcademique', params.idAnneeAcademique.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/fraisScolarite/getMontantScolariteByClasse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<FraisScolariteMontantDTO>;
      })
    );
  }
  /**
   * @param params The `FraisScolariteApiService.GetMontantScolariteByClasseParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  getMontantScolariteByClasse(params: FraisScolariteApiService.GetMontantScolariteByClasseParams): __Observable<FraisScolariteMontantDTO> {
    return this.getMontantScolariteByClasseResponse(params).pipe(
      __map(_r => _r.body as FraisScolariteMontantDTO)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.ImprimerListesScolariteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  imprimerListesScolariteResponse(params: FraisScolariteApiService.ImprimerListesScolariteParams): __Observable<__StrictHttpResponse<Array<ReportingPrinterBean>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idAnneeAcademique != null) __params = __params.set('idAnneeAcademique', params.idAnneeAcademique.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/fraisScolarite/imprimerListesScolarite`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ReportingPrinterBean>>;
      })
    );
  }
  /**
   * @param params The `FraisScolariteApiService.ImprimerListesScolariteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idAnneeAcademique`:
   *
   * @return successful operation
   */
  imprimerListesScolarite(params: FraisScolariteApiService.ImprimerListesScolariteParams): __Observable<Array<ReportingPrinterBean>> {
    return this.imprimerListesScolariteResponse(params).pipe(
      __map(_r => _r.body as Array<ReportingPrinterBean>)
    );
  }

  /**
   * @param params The `FraisScolariteApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: FraisScolariteApiService.UpdateParams): __Observable<__StrictHttpResponse<Array<FraisScolariteListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/fraisScolarite/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<FraisScolariteListDTO>>;
      })
    );
  }
  /**
   * @param params The `FraisScolariteApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: FraisScolariteApiService.UpdateParams): __Observable<Array<FraisScolariteListDTO>> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as Array<FraisScolariteListDTO>)
    );
  }
}

module FraisScolariteApiService {

  /**
   * Parameters for copyByAnneeAcademique
   */
  export interface CopyByAnneeAcademiqueParams {
    language: string;
    body?: FraisScolariteCopyDTO;
  }

  /**
   * Parameters for create
   */
  export interface CreateParams {
    language: string;
    body?: FraisScolariteCreateDTO;
  }

  /**
   * Parameters for delete
   */
  export interface DeleteParams {
    language: string;
    id: Array<number>;
  }

  /**
   * Parameters for findAllByClasse
   */
  export interface FindAllByClasseParams {
    language: string;
    idEtablissement: number;
    idClasse: number;
    idAnneeAcademique: number;
  }

  /**
   * Parameters for findAllClassesWithoutScolarite
   */
  export interface FindAllClassesWithoutScolariteParams {
    idEtablissement: number;
    idAnneeAcademique: number;
  }

  /**
   * Parameters for findById
   */
  export interface FindByIdParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for getMontantScolariteByClasse
   */
  export interface GetMontantScolariteByClasseParams {
    idEtablissement: number;
    idClasse: number;
    idAnneeAcademique: number;
  }

  /**
   * Parameters for imprimerListesScolarite
   */
  export interface ImprimerListesScolariteParams {
    language: string;
    idEtablissement: number;
    idAnneeAcademique: number;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: FraisScolariteUpdateDTO;
  }
}

export { FraisScolariteApiService }
