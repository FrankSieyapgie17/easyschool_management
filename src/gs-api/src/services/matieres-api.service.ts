/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { MatiereBean } from '../models/matiere-bean';
import { MatiereListDTO } from '../models/matiere-list-dto';
import { MatiereCopieDTO } from '../models/matiere-copie-dto';
import { MatiereCreateDTO } from '../models/matiere-create-dto';
import { MatieresCriteria } from '../models/matieres-criteria';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { MatiereSaveExcelDTO } from '../models/matiere-save-excel-dto';
import { MatiereUpdateDTO } from '../models/matiere-update-dto';
@Injectable({
  providedIn: 'root',
})
class MatieresApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/matieres/Client/create';
  static readonly findAllToSynchronsePath = '/easy_school/v1/matieres/Client/findAll';
  static readonly changeStatusPath = '/easy_school/v1/matieres/changeStatus/{id}/{language}';
  static readonly copyPath = '/easy_school/v1/matieres/copy/{language}';
  static readonly createPath = '/easy_school/v1/matieres/create/{language}';
  static readonly desactiverPath = '/easy_school/v1/matieres/desactiver/{id}/{language}';
  static readonly findAllPath = '/easy_school/v1/matieres/findAll';
  static readonly findAllByClassePath = '/easy_school/v1/matieres/findAllByClasse/{idClasse}';
  static readonly imprimerFicheMatierePath = '/easy_school/v1/matieres/imprimerFicheMatiere/{idEtablissement}';
  static readonly imprimerFicheMatiereClassePath = '/easy_school/v1/matieres/imprimerFicheMatiereClasse/{idClasse}';
  static readonly imprimerFicheMatiereExcelPath = '/easy_school/v1/matieres/imprimerFicheMatiereExcel/{idEtablissement}/{language}';
  static readonly saveMatiereFromExcelPath = '/easy_school/v1/matieres/saveMatiereFromExcel';
  static readonly updatePath = '/easy_school/v1/matieres/update/{language}';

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
  createFromClientResponse(body?: MatiereBean): __Observable<__StrictHttpResponse<MatiereBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/matieres/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MatiereBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: MatiereBean): __Observable<MatiereBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as MatiereBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronseResponse(body?: MatiereBean): __Observable<__StrictHttpResponse<MatiereBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/matieres/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MatiereBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronse(body?: MatiereBean): __Observable<MatiereBean> {
    return this.findAllToSynchronseResponse(body).pipe(
      __map(_r => _r.body as MatiereBean)
    );
  }

  /**
   * @param params The `MatieresApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: MatieresApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<MatiereListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/matieres/changeStatus/${encodeURIComponent(String(params.id))}/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MatiereListDTO>;
      })
    );
  }
  /**
   * @param params The `MatieresApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatus(params: MatieresApiService.ChangeStatusParams): __Observable<MatiereListDTO> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as MatiereListDTO)
    );
  }

  /**
   * @param params The `MatieresApiService.CopyParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  copyResponse(params: MatieresApiService.CopyParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/matieres/copy/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `MatieresApiService.CopyParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  copy(params: MatieresApiService.CopyParams): __Observable<string> {
    return this.copyResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param params The `MatieresApiService.CreateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  createResponse(params: MatieresApiService.CreateParams): __Observable<__StrictHttpResponse<Array<MatiereListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/matieres/create/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<MatiereListDTO>>;
      })
    );
  }
  /**
   * @param params The `MatieresApiService.CreateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  create(params: MatieresApiService.CreateParams): __Observable<Array<MatiereListDTO>> {
    return this.createResponse(params).pipe(
      __map(_r => _r.body as Array<MatiereListDTO>)
    );
  }

  /**
   * @param params The `MatieresApiService.DesactiverParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  desactiverResponse(params: MatieresApiService.DesactiverParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/matieres/desactiver/${encodeURIComponent(String(params.id))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `MatieresApiService.DesactiverParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  desactiver(params: MatieresApiService.DesactiverParams): __Observable<null> {
    return this.desactiverResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: MatieresCriteria): __Observable<__StrictHttpResponse<Array<MatiereListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/matieres/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<MatiereListDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: MatieresCriteria): __Observable<Array<MatiereListDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<MatiereListDTO>)
    );
  }

  /**
   * @param params The `MatieresApiService.FindAllByClasseParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `laanguage`:
   *
   * @return successful operation
   */
  findAllByClasseResponse(params: MatieresApiService.FindAllByClasseParams): __Observable<__StrictHttpResponse<Array<MatiereListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    if (params.laanguage != null) __params = __params.set('laanguage', params.laanguage.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/matieres/findAllByClasse/${encodeURIComponent(String(params.idClasse))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<MatiereListDTO>>;
      })
    );
  }
  /**
   * @param params The `MatieresApiService.FindAllByClasseParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `laanguage`:
   *
   * @return successful operation
   */
  findAllByClasse(params: MatieresApiService.FindAllByClasseParams): __Observable<Array<MatiereListDTO>> {
    return this.findAllByClasseResponse(params).pipe(
      __map(_r => _r.body as Array<MatiereListDTO>)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerFicheMatiereResponse(idEtablissement: number): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/matieres/imprimerFicheMatiere/${encodeURIComponent(String(idEtablissement))}`,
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
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerFicheMatiere(idEtablissement: number): __Observable<ReportingPrinterBean> {
    return this.imprimerFicheMatiereResponse(idEtablissement).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `MatieresApiService.ImprimerFicheMatiereClasseParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `laanguage`:
   *
   * @return successful operation
   */
  imprimerFicheMatiereClasseResponse(params: MatieresApiService.ImprimerFicheMatiereClasseParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    if (params.laanguage != null) __params = __params.set('laanguage', params.laanguage.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/matieres/imprimerFicheMatiereClasse/${encodeURIComponent(String(params.idClasse))}`,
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
   * @param params The `MatieresApiService.ImprimerFicheMatiereClasseParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `laanguage`:
   *
   * @return successful operation
   */
  imprimerFicheMatiereClasse(params: MatieresApiService.ImprimerFicheMatiereClasseParams): __Observable<ReportingPrinterBean> {
    return this.imprimerFicheMatiereClasseResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `MatieresApiService.ImprimerFicheMatiereExcelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerFicheMatiereExcelResponse(params: MatieresApiService.ImprimerFicheMatiereExcelParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/matieres/imprimerFicheMatiereExcel/${encodeURIComponent(String(params.idEtablissement))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `MatieresApiService.ImprimerFicheMatiereExcelParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerFicheMatiereExcel(params: MatieresApiService.ImprimerFicheMatiereExcelParams): __Observable<ReportingPrinterBean> {
    return this.imprimerFicheMatiereExcelResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param body undefined
   */
  saveMatiereFromExcelResponse(body?: MatiereSaveExcelDTO): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/matieres/saveMatiereFromExcel`,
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
   * @param body undefined
   */
  saveMatiereFromExcel(body?: MatiereSaveExcelDTO): __Observable<null> {
    return this.saveMatiereFromExcelResponse(body).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `MatieresApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: MatieresApiService.UpdateParams): __Observable<__StrictHttpResponse<MatiereListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/matieres/update/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MatiereListDTO>;
      })
    );
  }
  /**
   * @param params The `MatieresApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: MatieresApiService.UpdateParams): __Observable<MatiereListDTO> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as MatiereListDTO)
    );
  }
}

module MatieresApiService {

  /**
   * Parameters for changeStatus
   */
  export interface ChangeStatusParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for copy
   */
  export interface CopyParams {
    language: string;
    body?: MatiereCopieDTO;
  }

  /**
   * Parameters for create
   */
  export interface CreateParams {
    language: string;
    body?: MatiereCreateDTO;
  }

  /**
   * Parameters for desactiver
   */
  export interface DesactiverParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for findAllByClasse
   */
  export interface FindAllByClasseParams {
    idClasse: number;
    laanguage?: string;
  }

  /**
   * Parameters for imprimerFicheMatiereClasse
   */
  export interface ImprimerFicheMatiereClasseParams {
    idClasse: number;
    laanguage?: string;
  }

  /**
   * Parameters for imprimerFicheMatiereExcel
   */
  export interface ImprimerFicheMatiereExcelParams {
    language: string;
    idEtablissement: number;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: MatiereUpdateDTO;
  }
}

export { MatieresApiService }
