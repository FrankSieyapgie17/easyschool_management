/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { AssiduitePersonnelDto } from '../models/assiduite-personnel-dto';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { AssiduitePersonnelCriteria } from '../models/assiduite-personnel-criteria';
@Injectable({
  providedIn: 'root',
})
class AssiduitePersonnelService extends __BaseService {
  static readonly ajouterAssiduitePersonnelPath = '/easy_school/v1/assiduite_personnel/ajouterAssiduitePersonnel';
  static readonly deleteAssiduitePersonnelPath = '/easy_school/v1/assiduite_personnel/deleteAssiduitePersonnel';
  static readonly exportAllAssiduitePersonnelInExcelFilePath = '/easy_school/v1/assiduite_personnel/exportAllAssiduitePersonnelInExcelFile';
  static readonly findAllAssiduitePersonnelPath = '/easy_school/v1/assiduite_personnel/findAllAssiduitePersonnel';
  static readonly findAssiduitePersonnelByIdPath = '/easy_school/v1/assiduite_personnel/findAssiduitePersonnelById';
  static readonly justifierAssiduitePersonnelPath = '/easy_school/v1/assiduite_personnel/justifierAssiduitePersonnel';
  static readonly modifierAssiduitePersonnelPath = '/easy_school/v1/assiduite_personnel/modifierAssiduitePersonnel';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `AssiduitePersonnelService.AjouterAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  ajouterAssiduitePersonnelResponse(params: AssiduitePersonnelService.AjouterAssiduitePersonnelParams): __Observable<__StrictHttpResponse<AssiduitePersonnelDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/assiduite_personnel/ajouterAssiduitePersonnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AssiduitePersonnelDto>;
      })
    );
  }
  /**
   * @param params The `AssiduitePersonnelService.AjouterAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  ajouterAssiduitePersonnel(params: AssiduitePersonnelService.AjouterAssiduitePersonnelParams): __Observable<AssiduitePersonnelDto> {
    return this.ajouterAssiduitePersonnelResponse(params).pipe(
      __map(_r => _r.body as AssiduitePersonnelDto)
    );
  }

  /**
   * @param params The `AssiduitePersonnelService.DeleteAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idAssiduitePersonel`:
   */
  deleteAssiduitePersonnelResponse(params: AssiduitePersonnelService.DeleteAssiduitePersonnelParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idAssiduitePersonel != null) __params = __params.set('idAssiduitePersonel', params.idAssiduitePersonel.toString());
    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/assiduite_personnel/deleteAssiduitePersonnel`,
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
   * @param params The `AssiduitePersonnelService.DeleteAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idAssiduitePersonel`:
   */
  deleteAssiduitePersonnel(params: AssiduitePersonnelService.DeleteAssiduitePersonnelParams): __Observable<null> {
    return this.deleteAssiduitePersonnelResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `AssiduitePersonnelService.ExportAllAssiduitePersonnelInExcelFileParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idPersonnnel`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  exportAllAssiduitePersonnelInExcelFileResponse(params: AssiduitePersonnelService.ExportAllAssiduitePersonnelInExcelFileParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idPersonnnel != null) __params = __params.set('idPersonnnel', params.idPersonnnel.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/assiduite_personnel/exportAllAssiduitePersonnelInExcelFile`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReportingPrinterBean>;
      })
    );
  }
  /**
   * @param params The `AssiduitePersonnelService.ExportAllAssiduitePersonnelInExcelFileParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idPersonnnel`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  exportAllAssiduitePersonnelInExcelFile(params: AssiduitePersonnelService.ExportAllAssiduitePersonnelInExcelFileParams): __Observable<ReportingPrinterBean> {
    return this.exportAllAssiduitePersonnelInExcelFileResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `AssiduitePersonnelService.FindAllAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  findAllAssiduitePersonnelResponse(params: AssiduitePersonnelService.FindAllAssiduitePersonnelParams): __Observable<__StrictHttpResponse<Array<AssiduitePersonnelDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/assiduite_personnel/findAllAssiduitePersonnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<AssiduitePersonnelDto>>;
      })
    );
  }
  /**
   * @param params The `AssiduitePersonnelService.FindAllAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  findAllAssiduitePersonnel(params: AssiduitePersonnelService.FindAllAssiduitePersonnelParams): __Observable<Array<AssiduitePersonnelDto>> {
    return this.findAllAssiduitePersonnelResponse(params).pipe(
      __map(_r => _r.body as Array<AssiduitePersonnelDto>)
    );
  }

  /**
   * @param params The `AssiduitePersonnelService.FindAssiduitePersonnelByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idAssiduitePersonel`:
   *
   * @return successful operation
   */
  findAssiduitePersonnelByIdResponse(params: AssiduitePersonnelService.FindAssiduitePersonnelByIdParams): __Observable<__StrictHttpResponse<AssiduitePersonnelDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idAssiduitePersonel != null) __params = __params.set('idAssiduitePersonel', params.idAssiduitePersonel.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/assiduite_personnel/findAssiduitePersonnelById`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AssiduitePersonnelDto>;
      })
    );
  }
  /**
   * @param params The `AssiduitePersonnelService.FindAssiduitePersonnelByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idAssiduitePersonel`:
   *
   * @return successful operation
   */
  findAssiduitePersonnelById(params: AssiduitePersonnelService.FindAssiduitePersonnelByIdParams): __Observable<AssiduitePersonnelDto> {
    return this.findAssiduitePersonnelByIdResponse(params).pipe(
      __map(_r => _r.body as AssiduitePersonnelDto)
    );
  }

  /**
   * @param params The `AssiduitePersonnelService.JustifierAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idAssiduitePersonel`:
   *
   * @return successful operation
   */
  justifierAssiduitePersonnelResponse(params: AssiduitePersonnelService.JustifierAssiduitePersonnelParams): __Observable<__StrictHttpResponse<AssiduitePersonnelDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idAssiduitePersonel != null) __params = __params.set('idAssiduitePersonel', params.idAssiduitePersonel.toString());
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/assiduite_personnel/justifierAssiduitePersonnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AssiduitePersonnelDto>;
      })
    );
  }
  /**
   * @param params The `AssiduitePersonnelService.JustifierAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idAssiduitePersonel`:
   *
   * @return successful operation
   */
  justifierAssiduitePersonnel(params: AssiduitePersonnelService.JustifierAssiduitePersonnelParams): __Observable<AssiduitePersonnelDto> {
    return this.justifierAssiduitePersonnelResponse(params).pipe(
      __map(_r => _r.body as AssiduitePersonnelDto)
    );
  }

  /**
   * @param params The `AssiduitePersonnelService.ModifierAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  modifierAssiduitePersonnelResponse(params: AssiduitePersonnelService.ModifierAssiduitePersonnelParams): __Observable<__StrictHttpResponse<AssiduitePersonnelDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/assiduite_personnel/modifierAssiduitePersonnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AssiduitePersonnelDto>;
      })
    );
  }
  /**
   * @param params The `AssiduitePersonnelService.ModifierAssiduitePersonnelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  modifierAssiduitePersonnel(params: AssiduitePersonnelService.ModifierAssiduitePersonnelParams): __Observable<AssiduitePersonnelDto> {
    return this.modifierAssiduitePersonnelResponse(params).pipe(
      __map(_r => _r.body as AssiduitePersonnelDto)
    );
  }
}

module AssiduitePersonnelService {

  /**
   * Parameters for ajouterAssiduitePersonnel
   */
  export interface AjouterAssiduitePersonnelParams {
    language: string;
    body?: AssiduitePersonnelDto;
  }

  /**
   * Parameters for deleteAssiduitePersonnel
   */
  export interface DeleteAssiduitePersonnelParams {
    language: string;
    idAssiduitePersonel: number;
  }

  /**
   * Parameters for exportAllAssiduitePersonnelInExcelFile
   */
  export interface ExportAllAssiduitePersonnelInExcelFileParams {
    language: string;
    idPersonnnel: number;
    idEtablissement: number;
  }

  /**
   * Parameters for findAllAssiduitePersonnel
   */
  export interface FindAllAssiduitePersonnelParams {
    language: string;
    body?: AssiduitePersonnelCriteria;
  }

  /**
   * Parameters for findAssiduitePersonnelById
   */
  export interface FindAssiduitePersonnelByIdParams {
    language: string;
    idAssiduitePersonel: number;
  }

  /**
   * Parameters for justifierAssiduitePersonnel
   */
  export interface JustifierAssiduitePersonnelParams {
    language: string;
    idAssiduitePersonel: number;
  }

  /**
   * Parameters for modifierAssiduitePersonnel
   */
  export interface ModifierAssiduitePersonnelParams {
    language: string;
    body?: AssiduitePersonnelDto;
  }
}

export { AssiduitePersonnelService }
