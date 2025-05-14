/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { GroupeMatieresDTO } from '../models/groupe-matieres-dto';
@Injectable({
  providedIn: 'root',
})
class GroupeMatieresApiService extends __BaseService {
  static readonly changeStatusPath = '/easy_school/v1/groupe_matieres/changeStatus';
  static readonly deletePath = '/easy_school/v1/groupe_matieres/delete/{id}/{language}';
  static readonly findAllPath = '/easy_school/v1/groupe_matieres/findAll';
  static readonly savePath = '/easy_school/v1/groupe_matieres/save/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `GroupeMatieresApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatusResponse(params: GroupeMatieresApiService.ChangeStatusParams): __Observable<__StrictHttpResponse<GroupeMatieresDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.id != null) __params = __params.set('id', params.id.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/groupe_matieres/changeStatus`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<GroupeMatieresDTO>;
      })
    );
  }
  /**
   * @param params The `GroupeMatieresApiService.ChangeStatusParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   *
   * @return successful operation
   */
  changeStatus(params: GroupeMatieresApiService.ChangeStatusParams): __Observable<GroupeMatieresDTO> {
    return this.changeStatusResponse(params).pipe(
      __map(_r => _r.body as GroupeMatieresDTO)
    );
  }

  /**
   * @param params The `GroupeMatieresApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  deleteResponse(params: GroupeMatieresApiService.DeleteParams): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/groupe_matieres/delete/${encodeURIComponent(String(params.id))}/${encodeURIComponent(String(params.language))}`,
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
   * @param params The `GroupeMatieresApiService.DeleteParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `id`:
   */
  delete(params: GroupeMatieresApiService.DeleteParams): __Observable<null> {
    return this.deleteResponse(params).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param params The `GroupeMatieresApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `active`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllResponse(params: GroupeMatieresApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<GroupeMatieresDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.active != null) __params = __params.set('active', params.active.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/groupe_matieres/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<GroupeMatieresDTO>>;
      })
    );
  }
  /**
   * @param params The `GroupeMatieresApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `active`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAll(params: GroupeMatieresApiService.FindAllParams): __Observable<Array<GroupeMatieresDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<GroupeMatieresDTO>)
    );
  }

  /**
   * @param params The `GroupeMatieresApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: GroupeMatieresApiService.SaveParams): __Observable<__StrictHttpResponse<GroupeMatieresDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/groupe_matieres/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<GroupeMatieresDTO>;
      })
    );
  }
  /**
   * @param params The `GroupeMatieresApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: GroupeMatieresApiService.SaveParams): __Observable<GroupeMatieresDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as GroupeMatieresDTO)
    );
  }
}

module GroupeMatieresApiService {

  /**
   * Parameters for changeStatus
   */
  export interface ChangeStatusParams {
    language: string;
    id: number;
  }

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
    active: boolean;
    libelle?: string;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: GroupeMatieresDTO;
  }
}

export { GroupeMatieresApiService }
