/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { GroupeutilisateursDTO } from '../models/groupeutilisateurs-dto';
@Injectable({
  providedIn: 'root',
})
class GroupeUtilisateurApiService extends __BaseService {
  static readonly findAllGroupeUitlisateurPath = '/easy_school/v1/groupe_utilisateur/findAll';
  static readonly savePath = '/easy_school/v1/groupe_utilisateur/save/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `GroupeUtilisateurApiService.FindAllGroupeUitlisateurParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllGroupeUitlisateurResponse(params: GroupeUtilisateurApiService.FindAllGroupeUitlisateurParams): __Observable<__StrictHttpResponse<Array<GroupeutilisateursDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.libelle != null) __params = __params.set('libelle', params.libelle.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/groupe_utilisateur/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<GroupeutilisateursDTO>>;
      })
    );
  }
  /**
   * @param params The `GroupeUtilisateurApiService.FindAllGroupeUitlisateurParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `libelle`:
   *
   * @return successful operation
   */
  findAllGroupeUitlisateur(params: GroupeUtilisateurApiService.FindAllGroupeUitlisateurParams): __Observable<Array<GroupeutilisateursDTO>> {
    return this.findAllGroupeUitlisateurResponse(params).pipe(
      __map(_r => _r.body as Array<GroupeutilisateursDTO>)
    );
  }

  /**
   * @param params The `GroupeUtilisateurApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: GroupeUtilisateurApiService.SaveParams): __Observable<__StrictHttpResponse<GroupeutilisateursDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/groupe_utilisateur/save/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<GroupeutilisateursDTO>;
      })
    );
  }
  /**
   * @param params The `GroupeUtilisateurApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: GroupeUtilisateurApiService.SaveParams): __Observable<GroupeutilisateursDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as GroupeutilisateursDTO)
    );
  }
}

module GroupeUtilisateurApiService {

  /**
   * Parameters for findAllGroupeUitlisateur
   */
  export interface FindAllGroupeUitlisateurParams {
    idEtablissement: number;
    libelle?: string;
  }

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: GroupeutilisateursDTO;
  }
}

export { GroupeUtilisateurApiService }
