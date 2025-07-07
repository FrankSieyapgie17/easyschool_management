/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { UtilisateurRoleDto } from '../models/utilisateur-role-dto';
import { ChandePasswordDto } from '../models/chande-password-dto';
import { UtilisateurDto } from '../models/utilisateur-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1utilisateurService extends __BaseService {
  static readonly deleteRolesUserPath = '/gestion_stock_1/deleteRoleToUser/{idUser}/{idRole}';
  static readonly listRoleToUserPath = '/gestion_stock_1/listRoleToUser/{idUser}';
  static readonly ajoutRoleUtilisateurPath = '/gestion_stock_1/utilisateur/addRolesUser';
  static readonly modifierModDePassePath = '/gestion_stock_1/utilisateur/changePasswordUtilisateur';
  static readonly creerUserPath = '/gestion_stock_1/utilisateur/createUtilisateur';
  static readonly deleteUserPath = '/gestion_stock_1/utilisateur/deleteUtilisateur/{id}';
  static readonly getCurrentUserPath = '/gestion_stock_1/utilisateur/getCurrentUser';
  static readonly findByEmailUserPath = '/gestion_stock_1/utilisateur/getEmailUtilisateur/{email}';
  static readonly findByNomUserPath = '/gestion_stock_1/utilisateur/getNameUtilisateur/{name}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `GestionStock1utilisateurService.DeleteRolesUserParams` containing the following parameters:
   *
   * - `idUser`:
   *
   * - `idRole`:
   *
   * @return successful operation
   */
  deleteRolesUserResponse(params: GestionStock1utilisateurService.DeleteRolesUserParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/deleteRoleToUser/${encodeURIComponent(String(params.idUser))}/${encodeURIComponent(String(params.idRole))}`,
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
   * @param params The `GestionStock1utilisateurService.DeleteRolesUserParams` containing the following parameters:
   *
   * - `idUser`:
   *
   * - `idRole`:
   *
   * @return successful operation
   */
  deleteRolesUser(params: GestionStock1utilisateurService.DeleteRolesUserParams): __Observable<string> {
    return this.deleteRolesUserResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param idUser undefined
   * @return successful operation
   */
  listRoleToUserResponse(idUser: number): __Observable<__StrictHttpResponse<UtilisateurRoleDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/listRoleToUser/${encodeURIComponent(String(idUser))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurRoleDto>;
      })
    );
  }
  /**
   * @param idUser undefined
   * @return successful operation
   */
  listRoleToUser(idUser: number): __Observable<UtilisateurRoleDto> {
    return this.listRoleToUserResponse(idUser).pipe(
      __map(_r => _r.body as UtilisateurRoleDto)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  ajoutRoleUtilisateurResponse(body?: UtilisateurRoleDto): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/utilisateur/addRolesUser`,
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
   * @param body undefined
   * @return successful operation
   */
  ajoutRoleUtilisateur(body?: UtilisateurRoleDto): __Observable<string> {
    return this.ajoutRoleUtilisateurResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  modifierModDePasseResponse(body?: ChandePasswordDto): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/utilisateur/changePasswordUtilisateur`,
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
   * @param body undefined
   * @return successful operation
   */
  modifierModDePasse(body?: ChandePasswordDto): __Observable<string> {
    return this.modifierModDePasseResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  creerUserResponse(body?: UtilisateurDto): __Observable<__StrictHttpResponse<UtilisateurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/utilisateur/createUtilisateur`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurDto>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  creerUser(body?: UtilisateurDto): __Observable<UtilisateurDto> {
    return this.creerUserResponse(body).pipe(
      __map(_r => _r.body as UtilisateurDto)
    );
  }

  /**
   * @param id undefined
   */
  deleteUserResponse(id: number): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/utilisateur/deleteUtilisateur/${encodeURIComponent(String(id))}`,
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
   * @param id undefined
   */
  deleteUser(id: number): __Observable<null> {
    return this.deleteUserResponse(id).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @return successful operation
   */
  getCurrentUserResponse(): __Observable<__StrictHttpResponse<UtilisateurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/utilisateur/getCurrentUser`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  getCurrentUser(): __Observable<UtilisateurDto> {
    return this.getCurrentUserResponse().pipe(
      __map(_r => _r.body as UtilisateurDto)
    );
  }

  /**
   * @param email undefined
   * @return successful operation
   */
  findByEmailUserResponse(email: string): __Observable<__StrictHttpResponse<UtilisateurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/utilisateur/getEmailUtilisateur/${encodeURIComponent(String(email))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurDto>;
      })
    );
  }
  /**
   * @param email undefined
   * @return successful operation
   */
  findByEmailUser(email: string): __Observable<UtilisateurDto> {
    return this.findByEmailUserResponse(email).pipe(
      __map(_r => _r.body as UtilisateurDto)
    );
  }

  /**
   * @param name undefined
   * @return successful operation
   */
  findByNomUserResponse(name: string): __Observable<__StrictHttpResponse<UtilisateurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/utilisateur/getNameUtilisateur/${encodeURIComponent(String(name))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurDto>;
      })
    );
  }
  /**
   * @param name undefined
   * @return successful operation
   */
  findByNomUser(name: string): __Observable<UtilisateurDto> {
    return this.findByNomUserResponse(name).pipe(
      __map(_r => _r.body as UtilisateurDto)
    );
  }
}

module GestionStock1utilisateurService {

  /**
   * Parameters for deleteRolesUser
   */
  export interface DeleteRolesUserParams {
    idUser: number;
    idRole: number;
  }
}

export { GestionStock1utilisateurService }
