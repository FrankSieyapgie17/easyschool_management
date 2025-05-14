/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { CheckControlDTO } from '../models/check-control-dto';
@Injectable({
  providedIn: 'root',
})
class CheckSaisieApiService extends __BaseService {
  static readonly checkSaisieDevoirPersonnelPath = '/easy_school/v1/checkSaisieDevoirPersonnel/personnel';
  static readonly checkSaisieDevoirUtilisateurPath = '/easy_school/v1/checkSaisieDevoirUtilisateur/utilisateur';
  static readonly checkSaisiePersonnelPath = '/easy_school/v1/check_saisie/personnel';
  static readonly checkSaisieUtilisateurPath = '/easy_school/v1/check_saisie/utilisateur';
  static readonly checkSaisieCouplePersonnelPath = '/easy_school/v1/check_saisie_couple/personnel';
  static readonly checkSaisieCoupleUtilisateurPath = '/easy_school/v1/check_saisie_couple/utilisateur';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `CheckSaisieApiService.CheckSaisieDevoirPersonnelParams` containing the following parameters:
   *
   * - `matiere`:
   *
   * - `langue`:
   *
   * - `idTrimestre`:
   *
   * - `etablissement`:
   *
   * - `devoir`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieDevoirPersonnelResponse(params: CheckSaisieApiService.CheckSaisieDevoirPersonnelParams): __Observable<__StrictHttpResponse<CheckControlDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.matiere != null) __params = __params.set('matiere', params.matiere.toString());
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    if (params.idTrimestre != null) __params = __params.set('idTrimestre', params.idTrimestre.toString());
    if (params.etablissement != null) __params = __params.set('etablissement', params.etablissement.toString());
    if (params.devoir != null) __params = __params.set('devoir', params.devoir.toString());
    if (params.classe != null) __params = __params.set('classe', params.classe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/checkSaisieDevoirPersonnel/personnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CheckControlDTO>;
      })
    );
  }
  /**
   * @param params The `CheckSaisieApiService.CheckSaisieDevoirPersonnelParams` containing the following parameters:
   *
   * - `matiere`:
   *
   * - `langue`:
   *
   * - `idTrimestre`:
   *
   * - `etablissement`:
   *
   * - `devoir`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieDevoirPersonnel(params: CheckSaisieApiService.CheckSaisieDevoirPersonnelParams): __Observable<CheckControlDTO> {
    return this.checkSaisieDevoirPersonnelResponse(params).pipe(
      __map(_r => _r.body as CheckControlDTO)
    );
  }

  /**
   * @param params The `CheckSaisieApiService.CheckSaisieDevoirUtilisateurParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `idTrimestre`:
   *
   * - `etablissement`:
   *
   * - `devoir`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieDevoirUtilisateurResponse(params: CheckSaisieApiService.CheckSaisieDevoirUtilisateurParams): __Observable<__StrictHttpResponse<CheckControlDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    if (params.idTrimestre != null) __params = __params.set('idTrimestre', params.idTrimestre.toString());
    if (params.etablissement != null) __params = __params.set('etablissement', params.etablissement.toString());
    if (params.devoir != null) __params = __params.set('devoir', params.devoir.toString());
    if (params.classe != null) __params = __params.set('classe', params.classe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/checkSaisieDevoirUtilisateur/utilisateur`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CheckControlDTO>;
      })
    );
  }
  /**
   * @param params The `CheckSaisieApiService.CheckSaisieDevoirUtilisateurParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `idTrimestre`:
   *
   * - `etablissement`:
   *
   * - `devoir`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieDevoirUtilisateur(params: CheckSaisieApiService.CheckSaisieDevoirUtilisateurParams): __Observable<CheckControlDTO> {
    return this.checkSaisieDevoirUtilisateurResponse(params).pipe(
      __map(_r => _r.body as CheckControlDTO)
    );
  }

  /**
   * @param params The `CheckSaisieApiService.CheckSaisiePersonnelParams` containing the following parameters:
   *
   * - `sequence`:
   *
   * - `matiere`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisiePersonnelResponse(params: CheckSaisieApiService.CheckSaisiePersonnelParams): __Observable<__StrictHttpResponse<CheckControlDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.sequence != null) __params = __params.set('sequence', params.sequence.toString());
    if (params.matiere != null) __params = __params.set('matiere', params.matiere.toString());
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    if (params.etablissement != null) __params = __params.set('etablissement', params.etablissement.toString());
    if (params.classe != null) __params = __params.set('classe', params.classe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/check_saisie/personnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CheckControlDTO>;
      })
    );
  }
  /**
   * @param params The `CheckSaisieApiService.CheckSaisiePersonnelParams` containing the following parameters:
   *
   * - `sequence`:
   *
   * - `matiere`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisiePersonnel(params: CheckSaisieApiService.CheckSaisiePersonnelParams): __Observable<CheckControlDTO> {
    return this.checkSaisiePersonnelResponse(params).pipe(
      __map(_r => _r.body as CheckControlDTO)
    );
  }

  /**
   * @param params The `CheckSaisieApiService.CheckSaisieUtilisateurParams` containing the following parameters:
   *
   * - `sequence`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieUtilisateurResponse(params: CheckSaisieApiService.CheckSaisieUtilisateurParams): __Observable<__StrictHttpResponse<CheckControlDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.sequence != null) __params = __params.set('sequence', params.sequence.toString());
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    if (params.etablissement != null) __params = __params.set('etablissement', params.etablissement.toString());
    if (params.classe != null) __params = __params.set('classe', params.classe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/check_saisie/utilisateur`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CheckControlDTO>;
      })
    );
  }
  /**
   * @param params The `CheckSaisieApiService.CheckSaisieUtilisateurParams` containing the following parameters:
   *
   * - `sequence`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieUtilisateur(params: CheckSaisieApiService.CheckSaisieUtilisateurParams): __Observable<CheckControlDTO> {
    return this.checkSaisieUtilisateurResponse(params).pipe(
      __map(_r => _r.body as CheckControlDTO)
    );
  }

  /**
   * @param params The `CheckSaisieApiService.CheckSaisieCouplePersonnelParams` containing the following parameters:
   *
   * - `trimestre`:
   *
   * - `matiere`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieCouplePersonnelResponse(params: CheckSaisieApiService.CheckSaisieCouplePersonnelParams): __Observable<__StrictHttpResponse<CheckControlDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.trimestre != null) __params = __params.set('trimestre', params.trimestre.toString());
    if (params.matiere != null) __params = __params.set('matiere', params.matiere.toString());
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    if (params.etablissement != null) __params = __params.set('etablissement', params.etablissement.toString());
    if (params.classe != null) __params = __params.set('classe', params.classe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/check_saisie_couple/personnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CheckControlDTO>;
      })
    );
  }
  /**
   * @param params The `CheckSaisieApiService.CheckSaisieCouplePersonnelParams` containing the following parameters:
   *
   * - `trimestre`:
   *
   * - `matiere`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieCouplePersonnel(params: CheckSaisieApiService.CheckSaisieCouplePersonnelParams): __Observable<CheckControlDTO> {
    return this.checkSaisieCouplePersonnelResponse(params).pipe(
      __map(_r => _r.body as CheckControlDTO)
    );
  }

  /**
   * @param params The `CheckSaisieApiService.CheckSaisieCoupleUtilisateurParams` containing the following parameters:
   *
   * - `trimestre`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieCoupleUtilisateurResponse(params: CheckSaisieApiService.CheckSaisieCoupleUtilisateurParams): __Observable<__StrictHttpResponse<CheckControlDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.trimestre != null) __params = __params.set('trimestre', params.trimestre.toString());
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    if (params.etablissement != null) __params = __params.set('etablissement', params.etablissement.toString());
    if (params.classe != null) __params = __params.set('classe', params.classe.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/check_saisie_couple/utilisateur`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CheckControlDTO>;
      })
    );
  }
  /**
   * @param params The `CheckSaisieApiService.CheckSaisieCoupleUtilisateurParams` containing the following parameters:
   *
   * - `trimestre`:
   *
   * - `langue`:
   *
   * - `etablissement`:
   *
   * - `classe`:
   *
   * @return successful operation
   */
  checkSaisieCoupleUtilisateur(params: CheckSaisieApiService.CheckSaisieCoupleUtilisateurParams): __Observable<CheckControlDTO> {
    return this.checkSaisieCoupleUtilisateurResponse(params).pipe(
      __map(_r => _r.body as CheckControlDTO)
    );
  }
}

module CheckSaisieApiService {

  /**
   * Parameters for checkSaisieDevoirPersonnel
   */
  export interface CheckSaisieDevoirPersonnelParams {
    matiere: number;
    langue: string;
    idTrimestre: number;
    etablissement: number;
    devoir: string;
    classe: number;
  }

  /**
   * Parameters for checkSaisieDevoirUtilisateur
   */
  export interface CheckSaisieDevoirUtilisateurParams {
    langue: string;
    idTrimestre: number;
    etablissement: number;
    devoir: string;
    classe: number;
  }

  /**
   * Parameters for checkSaisiePersonnel
   */
  export interface CheckSaisiePersonnelParams {
    sequence: number;
    matiere: number;
    langue: string;
    etablissement: number;
    classe: number;
  }

  /**
   * Parameters for checkSaisieUtilisateur
   */
  export interface CheckSaisieUtilisateurParams {
    sequence: number;
    langue: string;
    etablissement: number;
    classe: number;
  }

  /**
   * Parameters for checkSaisieCouplePersonnel
   */
  export interface CheckSaisieCouplePersonnelParams {
    trimestre: number;
    matiere: number;
    langue: string;
    etablissement: number;
    classe: number;
  }

  /**
   * Parameters for checkSaisieCoupleUtilisateur
   */
  export interface CheckSaisieCoupleUtilisateurParams {
    trimestre: number;
    langue: string;
    etablissement: number;
    classe: number;
  }
}

export { CheckSaisieApiService }
