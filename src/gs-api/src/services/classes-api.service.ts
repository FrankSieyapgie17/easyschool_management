/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ClassBean } from '../models/class-bean';
import { ClassesDTO } from '../models/classes-dto';
import { ClasseCopyDTO } from '../models/classe-copy-dto';
import { ClassesCreateDTO } from '../models/classes-create-dto';
import { ClassesCriteria } from '../models/classes-criteria';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { ClasseEnseignantDTO } from '../models/classe-enseignant-dto';
import { ClassesUpdateDTO } from '../models/classes-update-dto';
@Injectable({
  providedIn: 'root',
})
class ClassesApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/classes/Client/create';
  static readonly findAllToSynchronsePath = '/easy_school/v1/classes/Client/findAll';
  static readonly changeStatusPath = '/easy_school/v1/classes/changeStatus';
  static readonly copyPath = '/easy_school/v1/classes/copy/{idClasse}';
  static readonly createPath = '/easy_school/v1/classes/create';
  static readonly findAllPath = '/easy_school/v1/classes/findAll';
  static readonly findByIdPath = '/easy_school/v1/classes/findById';
  static readonly imprimerFicheMatierePath = '/easy_school/v1/classes/imprimerFicheClasses/{idEtablissement}/{nameFile}/{language}';
  static readonly setHeadTeacherPath = '/easy_school/v1/classes/setHeadTeacher';
  static readonly updatePath = '/easy_school/v1/classes/update';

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
  createFromClientResponse(body?: ClassBean): __Observable<__StrictHttpResponse<ClassBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/classes/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClassBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: ClassBean): __Observable<ClassBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as ClassBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronseResponse(body?: ClassBean): __Observable<__StrictHttpResponse<ClassBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/classes/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClassBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronse(body?: ClassBean): __Observable<ClassBean> {
    return this.findAllToSynchronseResponse(body).pipe(
      __map(_r => _r.body as ClassBean)
    );
  }

  /**
   * @param params The `ClassesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: ClassesApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<ClassesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/classes/changeStatus`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClassesDTO>;
      })
    );
  }
  /**
   * @param params The `ClassesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatus(params: ClassesApiService.ChangeStatusParams): __Observable<ClassesDTO> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as ClassesDTO)
    );
  }

  /**
   * @param params The `ClassesApiService.CopyParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  copyResponse(params: ClassesApiService.CopyParams): __Observable<__StrictHttpResponse<ClassesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/classes/copy/${encodeURIComponent(String(params.idClasse))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClassesDTO>;
      })
    );
  }
  /**
   * @param params The `ClassesApiService.CopyParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  copy(params: ClassesApiService.CopyParams): __Observable<ClassesDTO> {
    return this.copyResponse(params).pipe(
      __map(_r => _r.body as ClassesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  createResponse(body?: ClassesCreateDTO): __Observable<__StrictHttpResponse<ClassesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/classes/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClassesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  create(body?: ClassesCreateDTO): __Observable<ClassesDTO> {
    return this.createResponse(body).pipe(
      __map(_r => _r.body as ClassesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: ClassesCriteria): __Observable<__StrictHttpResponse<Array<ClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/classes/findAll`,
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
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: ClassesCriteria): __Observable<Array<ClassesDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<ClassesDTO>)
    );
  }

  /**
   * @param params The `ClassesApiService.FindByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  findByIdResponse(params: ClassesApiService.FindByIdParams): __Observable<__StrictHttpResponse<ClassesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/classes/findById`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClassesDTO>;
      })
    );
  }
  /**
   * @param params The `ClassesApiService.FindByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  findById(params: ClassesApiService.FindByIdParams): __Observable<ClassesDTO> {
    return this.findByIdResponse(params).pipe(
      __map(_r => _r.body as ClassesDTO)
    );
  }

  /**
   * @param params The `ClassesApiService.ImprimerFicheMatiereParams` containing the following parameters:
   *
   * - `nameFile`:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerFicheMatiereResponse(params: ClassesApiService.ImprimerFicheMatiereParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;



    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/classes/imprimerFicheClasses/${encodeURIComponent(String(params.idEtablissement))}/${encodeURIComponent(String(params.nameFile))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `ClassesApiService.ImprimerFicheMatiereParams` containing the following parameters:
   *
   * - `nameFile`:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerFicheMatiere(params: ClassesApiService.ImprimerFicheMatiereParams): __Observable<ReportingPrinterBean> {
    return this.imprimerFicheMatiereResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `ClassesApiService.SetHeadTeacherParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  setHeadTeacherResponse(params: ClassesApiService.SetHeadTeacherParams): __Observable<__StrictHttpResponse<Array<ClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/classes/setHeadTeacher`,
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
   * @param params The `ClassesApiService.SetHeadTeacherParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  setHeadTeacher(params: ClassesApiService.SetHeadTeacherParams): __Observable<Array<ClassesDTO>> {
    return this.setHeadTeacherResponse(params).pipe(
      __map(_r => _r.body as Array<ClassesDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  updateResponse(body?: ClassesUpdateDTO): __Observable<__StrictHttpResponse<ClassesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/classes/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClassesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  update(body?: ClassesUpdateDTO): __Observable<ClassesDTO> {
    return this.updateResponse(body).pipe(
      __map(_r => _r.body as ClassesDTO)
    );
  }
}

module ClassesApiService {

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
    idClasse: number;
    body?: ClasseCopyDTO;
  }

  /**
   * Parameters for findById
   */
  export interface FindByIdParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for imprimerFicheMatiere
   */
  export interface ImprimerFicheMatiereParams {
    nameFile: string;
    language: string;
    idEtablissement: number;
  }

  /**
   * Parameters for setHeadTeacher
   */
  export interface SetHeadTeacherParams {
    language: string;
    body?: ClasseEnseignantDTO;
  }
}

export { ClassesApiService }
