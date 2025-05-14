/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { FamilleMatieresDTO } from '../models/famille-matieres-dto';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
@Injectable({
  providedIn: 'root',
})
class FamilleMatieresApiService extends __BaseService {
  static readonly deletePath = '/easy_school/v1/famille_matieres/delete/{id}/{language}';
  static readonly findAllPath = '/easy_school/v1/famille_matieres/findAll';
  static readonly imprimerFicheDisciplineExcelPath = '/easy_school/v1/famille_matieres/imprimerFicheDisciplineExcel/{idEtablissement}/{language}';
  static readonly savePath = '/easy_school/v1/famille_matieres/save/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `FamilleMatieresApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  deleteResponse(params: FamilleMatieresApiService.DeleteParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/famille_matieres/delete/${encodeURIComponent(String(params.id))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `FamilleMatieresApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  delete(params: FamilleMatieresApiService.DeleteParams): __Observable<null> {
    return this.deleteResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `FamilleMatieresApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `nomfamille`:
   *
   * @return successful operation
   */
  findAllResponse(params: FamilleMatieresApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<FamilleMatieresDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    if (params.nomfamille != null) __params = __params.set('nomfamille', params.nomfamille.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/famille_matieres/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<FamilleMatieresDTO>>;
      })
    );
  }
  /**
   * @param params The `FamilleMatieresApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `nomfamille`:
   *
   * @return successful operation
   */
  findAll(params: FamilleMatieresApiService.FindAllParams): __Observable<Array<FamilleMatieresDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<FamilleMatieresDTO>)
    );
  }

  /**
   * @param params The `FamilleMatieresApiService.ImprimerFicheDisciplineExcelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerFicheDisciplineExcelResponse(params: FamilleMatieresApiService.ImprimerFicheDisciplineExcelParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/famille_matieres/imprimerFicheDisciplineExcel/${encodeURIComponent(String(params.idEtablissement))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `FamilleMatieresApiService.ImprimerFicheDisciplineExcelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerFicheDisciplineExcel(params: FamilleMatieresApiService.ImprimerFicheDisciplineExcelParams): __Observable<ReportingPrinterBean> {
    return this.imprimerFicheDisciplineExcelResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `FamilleMatieresApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: FamilleMatieresApiService.SaveParams): __Observable<__StrictHttpResponse<FamilleMatieresDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/famille_matieres/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<FamilleMatieresDTO>;
      })
    );
  }
  /**
   * @param params The `FamilleMatieresApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: FamilleMatieresApiService.SaveParams): __Observable<FamilleMatieresDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as FamilleMatieresDTO)
    );
  }
}

module FamilleMatieresApiService {

  /**
   * Parameters for delete
   */
  export interface DeleteParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    ordreApartirDe?: string;
    nomfamille?: string;
  }

  /**
   * Parameters for imprimerFicheDisciplineExcel
   */
  export interface ImprimerFicheDisciplineExcelParams {
    language: string;
    idEtablissement: number;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: FamilleMatieresDTO;
  }
}

export { FamilleMatieresApiService }
