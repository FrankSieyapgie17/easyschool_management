/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { UtilisateurListDto } from '../models/utilisateur-list-dto';
import { UtilisateurCreateAccountDto } from '../models/utilisateur-create-account-dto';
import { ExistLoginDto } from '../models/exist-login-dto';
import { UtilisateurCriteria } from '../models/utilisateur-criteria';
import { EtablissementDTO } from '../models/etablissement-dto';
import { ClassesDTO } from '../models/classes-dto';
import { UtilisateurCreateDto } from '../models/utilisateur-create-dto';
@Injectable({
  providedIn: 'root',
})
class UtilisateurApiService extends __BaseService {
  static readonly updateAccontInfoPath = '/easy_school/v1/utilisateur/createAccount';
  static readonly existsByLoginPath = '/easy_school/v1/utilisateur/existsByLogin';
  static readonly findAllPath = '/easy_school/v1/utilisateur/findAll';
  static readonly findAllEtablissementsOfUserPath = '/easy_school/v1/utilisateur/findAllEtablissementsOfUser';
  static readonly findByIdPath = '/easy_school/v1/utilisateur/findById';
  static readonly getAllClassesOfCurrentUserPath = '/easy_school/v1/utilisateur/getAllClassesOfCurrentUser';
  static readonly getCurrentUserPath = '/easy_school/v1/utilisateur/getCurrentUser';
  static readonly savePath = '/easy_school/v1/utilisateur/save';
  static readonly updatePath = '/easy_school/v1/utilisateur/save';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `UtilisateurApiService.UpdateAccontInfoParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateAccontInfoResponse(params: UtilisateurApiService.UpdateAccontInfoParams): __Observable<__StrictHttpResponse<UtilisateurListDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/utilisateur/createAccount`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurListDto>;
      })
    );
  }
  /**
   * @param params The `UtilisateurApiService.UpdateAccontInfoParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateAccontInfo(params: UtilisateurApiService.UpdateAccontInfoParams): __Observable<UtilisateurListDto> {
    return this.updateAccontInfoResponse(params).pipe(
      __map(_r => _r.body as UtilisateurListDto)
    );
  }

  /**
   * @param login undefined
   * @return successful operation
   */
  existsByLoginResponse(login: string): __Observable<__StrictHttpResponse<ExistLoginDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (login != null) __params = __params.set('login', login.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/utilisateur/existsByLogin`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ExistLoginDto>;
      })
    );
  }
  /**
   * @param login undefined
   * @return successful operation
   */
  existsByLogin(login: string): __Observable<ExistLoginDto> {
    return this.existsByLoginResponse(login).pipe(
      __map(_r => _r.body as ExistLoginDto)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: UtilisateurCriteria): __Observable<__StrictHttpResponse<Array<UtilisateurListDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/utilisateur/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<UtilisateurListDto>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: UtilisateurCriteria): __Observable<Array<UtilisateurListDto>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<UtilisateurListDto>)
    );
  }

  /**
   * @param idUser undefined
   * @return successful operation
   */
  findAllEtablissementsOfUserResponse(idUser: number): __Observable<__StrictHttpResponse<Array<EtablissementDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (idUser != null) __params = __params.set('idUser', idUser.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/utilisateur/findAllEtablissementsOfUser`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<EtablissementDTO>>;
      })
    );
  }
  /**
   * @param idUser undefined
   * @return successful operation
   */
  findAllEtablissementsOfUser(idUser: number): __Observable<Array<EtablissementDTO>> {
    return this.findAllEtablissementsOfUserResponse(idUser).pipe(
      __map(_r => _r.body as Array<EtablissementDTO>)
    );
  }

  /**
   * @param params The `UtilisateurApiService.FindByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idUtilisateur`:
   *
   * @return successful operation
   */
  findByIdResponse(params: UtilisateurApiService.FindByIdParams): __Observable<__StrictHttpResponse<UtilisateurListDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idUtilisateur != null) __params = __params.set('idUtilisateur', params.idUtilisateur.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/utilisateur/findById`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurListDto>;
      })
    );
  }
  /**
   * @param params The `UtilisateurApiService.FindByIdParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idUtilisateur`:
   *
   * @return successful operation
   */
  findById(params: UtilisateurApiService.FindByIdParams): __Observable<UtilisateurListDto> {
    return this.findByIdResponse(params).pipe(
      __map(_r => _r.body as UtilisateurListDto)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  getAllClassesOfCurrentUserResponse(idEtablissement: number): __Observable<__StrictHttpResponse<Array<ClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (idEtablissement != null) __params = __params.set('idEtablissement', idEtablissement.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/utilisateur/getAllClassesOfCurrentUser`,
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
   * @param idEtablissement undefined
   * @return successful operation
   */
  getAllClassesOfCurrentUser(idEtablissement: number): __Observable<Array<ClassesDTO>> {
    return this.getAllClassesOfCurrentUserResponse(idEtablissement).pipe(
      __map(_r => _r.body as Array<ClassesDTO>)
    );
  }

  /**
   * @return successful operation
   */
  getCurrentUserResponse(): __Observable<__StrictHttpResponse<UtilisateurListDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/utilisateur/getCurrentUser`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurListDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  getCurrentUser(): __Observable<UtilisateurListDto> {
    return this.getCurrentUserResponse().pipe(
      __map(_r => _r.body as UtilisateurListDto)
    );
  }

  /**
   * @param params The `UtilisateurApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: UtilisateurApiService.SaveParams): __Observable<__StrictHttpResponse<UtilisateurListDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/utilisateur/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurListDto>;
      })
    );
  }
  /**
   * @param params The `UtilisateurApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: UtilisateurApiService.SaveParams): __Observable<UtilisateurListDto> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as UtilisateurListDto)
    );
  }

  /**
   * @param params The `UtilisateurApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: UtilisateurApiService.UpdateParams): __Observable<__StrictHttpResponse<UtilisateurListDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/utilisateur/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurListDto>;
      })
    );
  }
  /**
   * @param params The `UtilisateurApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: UtilisateurApiService.UpdateParams): __Observable<UtilisateurListDto> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as UtilisateurListDto)
    );
  }
}

module UtilisateurApiService {

  /**
   * Parameters for updateAccontInfo
   */
  export interface UpdateAccontInfoParams {
    language: string;
    body?: UtilisateurCreateAccountDto;
  }

  /**
   * Parameters for findById
   */
  export interface FindByIdParams {
    language: string;
    idUtilisateur: number;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: UtilisateurCreateDto;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: UtilisateurListDto;
  }
}

export { UtilisateurApiService }
