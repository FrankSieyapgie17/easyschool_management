/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { EleveBean } from '../models/eleve-bean';
import { ElevesDTO } from '../models/eleves-dto';
import { CreateCompteElevesDto } from '../models/create-compte-eleves-dto';
import { PageElevesDTO } from '../models/page-eleves-dto';
import { ElevesCriteria } from '../models/eleves-criteria';
import { EleveSaveExcelDTO } from '../models/eleve-save-excel-dto';
@Injectable({
  providedIn: 'root',
})
class ElevesApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/eleves/Client/create';
  static readonly findAllToSynchronsePath = '/easy_school/v1/eleves/Client/findAll';
  static readonly changeStatusPath = '/easy_school/v1/eleves/changeStatus';
  static readonly updatecreateAccountPath = '/easy_school/v1/eleves/createAccount';
  static readonly findAllPath = '/easy_school/v1/eleves/findAll';
  static readonly findEleveInscritInAgivenClassePath = '/easy_school/v1/eleves/findEleveInscritInAgivenClasse';
  static readonly savePath = '/easy_school/v1/eleves/save';
  static readonly saveEleveFromExcelPath = '/easy_school/v1/eleves/saveEleveFromExcel';
  static readonly updatePath = '/easy_school/v1/eleves/update';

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
  createFromClientResponse(body?: EleveBean): __Observable<__StrictHttpResponse<EleveBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/eleves/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EleveBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: EleveBean): __Observable<EleveBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as EleveBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronseResponse(body?: EleveBean): __Observable<__StrictHttpResponse<EleveBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/eleves/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EleveBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronse(body?: EleveBean): __Observable<EleveBean> {
    return this.findAllToSynchronseResponse(body).pipe(
      __map(_r => _r.body as EleveBean)
    );
  }

  /**
   * @param params The `ElevesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: ElevesApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<ElevesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/eleves/changeStatus`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesDTO>;
      })
    );
  }
  /**
   * @param params The `ElevesApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatus(params: ElevesApiService.ChangeStatusParams): __Observable<ElevesDTO> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as ElevesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  updatecreateAccountResponse(body?: CreateCompteElevesDto): __Observable<__StrictHttpResponse<ElevesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/eleves/createAccount`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  updatecreateAccount(body?: CreateCompteElevesDto): __Observable<ElevesDTO> {
    return this.updatecreateAccountResponse(body).pipe(
      __map(_r => _r.body as ElevesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: ElevesCriteria): __Observable<__StrictHttpResponse<PageElevesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/eleves/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PageElevesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: ElevesCriteria): __Observable<PageElevesDTO> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as PageElevesDTO)
    );
  }

  /**
   * @param params The `ElevesApiService.FindEleveInscritInAgivenClasseParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClass`:
   *
   * - `idAnnee`:
   *
   * @return successful operation
   */
  findEleveInscritInAgivenClasseResponse(params: ElevesApiService.FindEleveInscritInAgivenClasseParams): __Observable<__StrictHttpResponse<Array<ElevesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClass != null) __params = __params.set('idClass', params.idClass.toString());
    if (params.idAnnee != null) __params = __params.set('idAnnee', params.idAnnee.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/eleves/findEleveInscritInAgivenClasse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ElevesDTO>>;
      })
    );
  }
  /**
   * @param params The `ElevesApiService.FindEleveInscritInAgivenClasseParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClass`:
   *
   * - `idAnnee`:
   *
   * @return successful operation
   */
  findEleveInscritInAgivenClasse(params: ElevesApiService.FindEleveInscritInAgivenClasseParams): __Observable<Array<ElevesDTO>> {
    return this.findEleveInscritInAgivenClasseResponse(params).pipe(
      __map(_r => _r.body as Array<ElevesDTO>)
    );
  }

  /**
   * @param params The `ElevesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: ElevesApiService.SaveParams): __Observable<__StrictHttpResponse<ElevesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/eleves/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesDTO>;
      })
    );
  }
  /**
   * @param params The `ElevesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: ElevesApiService.SaveParams): __Observable<ElevesDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as ElevesDTO)
    );
  }

  /**
   * @param body undefined
   */
  saveEleveFromExcelResponse(body?: EleveSaveExcelDTO): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/eleves/saveEleveFromExcel`,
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
  saveEleveFromExcel(body?: EleveSaveExcelDTO): __Observable<null> {
    return this.saveEleveFromExcelResponse(body).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `ElevesApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: ElevesApiService.UpdateParams): __Observable<__StrictHttpResponse<ElevesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/eleves/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesDTO>;
      })
    );
  }
  /**
   * @param params The `ElevesApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: ElevesApiService.UpdateParams): __Observable<ElevesDTO> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as ElevesDTO)
    );
  }
}

module ElevesApiService {

  /**
   * Parameters for changeStatus
   */
  export interface ChangeStatusParams {
    language: string;
    id: number;
  }

  /**
   * Parameters for findEleveInscritInAgivenClasse
   */
  export interface FindEleveInscritInAgivenClasseParams {
    idEtablissement: number;
    idClass: number;
    idAnnee: number;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: ElevesDTO;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: ElevesDTO;
  }
}

export { ElevesApiService }
