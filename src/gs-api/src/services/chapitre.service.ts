/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ChapitresDto } from '../models/chapitres-dto';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { ChapitreCriteria } from '../models/chapitre-criteria';
@Injectable({
  providedIn: 'root',
})
class ChapitreService extends __BaseService {
  static readonly desactiverPath = '/easy_school/v1/chapitres/desactiver';
  static readonly exportAllChapitreOfClasseInExcelFilePath = '/easy_school/v1/chapitres/exportAllChapitreOfClasseInExcelFile';
  static readonly findAllPath = '/easy_school/v1/chapitres/findAll';
  static readonly addPath = '/easy_school/v1/chapitres/save';
  static readonly updatePath = '/easy_school/v1/chapitres/update';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `ChapitreService.DesactiverParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  desactiverResponse(params: ChapitreService.DesactiverParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/chapitres/desactiver`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<string>;
      })
    );
  }
  /**
   * @param params The `ChapitreService.DesactiverParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  desactiver(params: ChapitreService.DesactiverParams): __Observable<string> {
    return this.desactiverResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param params The `ChapitreService.ExportAllChapitreOfClasseInExcelFileParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  exportAllChapitreOfClasseInExcelFileResponse(params: ChapitreService.ExportAllChapitreOfClasseInExcelFileParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/chapitres/exportAllChapitreOfClasseInExcelFile`,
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
   * @param params The `ChapitreService.ExportAllChapitreOfClasseInExcelFileParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  exportAllChapitreOfClasseInExcelFile(params: ChapitreService.ExportAllChapitreOfClasseInExcelFileParams): __Observable<ReportingPrinterBean> {
    return this.exportAllChapitreOfClasseInExcelFileResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `ChapitreService.FindAllParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  findAllResponse(params: ChapitreService.FindAllParams): __Observable<__StrictHttpResponse<Array<ChapitresDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/chapitres/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ChapitresDto>>;
      })
    );
  }
  /**
   * @param params The `ChapitreService.FindAllParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  findAll(params: ChapitreService.FindAllParams): __Observable<Array<ChapitresDto>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<ChapitresDto>)
    );
  }

  /**
   * @param params The `ChapitreService.AddParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  addResponse(params: ChapitreService.AddParams): __Observable<__StrictHttpResponse<ChapitresDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/chapitres/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ChapitresDto>;
      })
    );
  }
  /**
   * @param params The `ChapitreService.AddParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  add(params: ChapitreService.AddParams): __Observable<ChapitresDto> {
    return this.addResponse(params).pipe(
      __map(_r => _r.body as ChapitresDto)
    );
  }

  /**
   * @param params The `ChapitreService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: ChapitreService.UpdateParams): __Observable<__StrictHttpResponse<ChapitresDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/chapitres/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ChapitresDto>;
      })
    );
  }
  /**
   * @param params The `ChapitreService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: ChapitreService.UpdateParams): __Observable<ChapitresDto> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as ChapitresDto)
    );
  }
}

module ChapitreService {

  /**
   * Parameters for desactiver
   */
  export interface DesactiverParams {
    langue: string;
    body?: Array<ChapitresDto>;
  }

  /**
   * Parameters for exportAllChapitreOfClasseInExcelFile
   */
  export interface ExportAllChapitreOfClasseInExcelFileParams {
    language: string;
    body?: ChapitreCriteria;
  }

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    language: string;
    body?: ChapitreCriteria;
  }

  /**
   * Parameters for add
   */
  export interface AddParams {
    language: string;
    body?: ChapitresDto;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: ChapitresDto;
  }
}

export { ChapitreService }
