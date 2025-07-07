/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';
import { UtilisateurDto } from '../models/utilisateur-dto';
import { AuthentificationRequest } from '../models/authentification-request';
import { AuthentificationResponse } from '../models/authentification-response';

@Injectable({
  providedIn: 'root',
})
class GestionStock1authService extends __BaseService {
  static readonly authenticationByLoginAndPasswordPath = '/gestion_stock_1/auth/loginEtpassword';
  static readonly getCurrentUserAuthPath = '/gestion_stock_1/auth/user/getCurrentUserAuth';
  static readonly logoutPath = '/gestion_stock_1/auth/logout';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Authentification par login et mot de passe
   * @param body - Données d'authentification
   * @return successful operation
   */
  authenticationByLoginAndPasswordResponse(body: AuthentificationRequest): __Observable<__StrictHttpResponse<AuthentificationResponse>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + '/gestion_stock_1/auth/loginEtpassword',
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });
    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AuthentificationResponse>;
      })
    );
  }

  /**
   * Authentification par login et mot de passe
   * @param body - Données d'authentification
   * @return successful operation
   */
  authenticationByLoginAndPassword(body: AuthentificationRequest): __Observable<AuthentificationResponse> {
    return this.authenticationByLoginAndPasswordResponse(body).pipe(
      __map(_r => _r.body as AuthentificationResponse)
    );
  }

  /**
   * Récupérer l'utilisateur actuellement authentifié
   * @return successful operation
   */
  getCurrentUserAuthResponse(): __Observable<__StrictHttpResponse<UtilisateurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + '/gestion_stock_1/auth/user/getCurrentUserAuth',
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
   * Récupérer l'utilisateur actuellement authentifié
   * @return successful operation
   */
  getCurrentUserAuth(): __Observable<UtilisateurDto> {
    return this.getCurrentUserAuthResponse().pipe(
      __map(_r => _r.body as UtilisateurDto)
    );
  }

  /**
   * Déconnexion de l'utilisateur
   * @return successful operation
   */
  logoutResponse(): __Observable<__StrictHttpResponse<void>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + '/gestion_stock_1/auth/logout',
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });
    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<void>;
      })
    );
  }

  /**
   * Déconnexion de l'utilisateur
   * @return successful operation
   */
  logout(): __Observable<void> {
    return this.logoutResponse().pipe(
      __map(_r => _r.body as void)
    );
  }
}

module GestionStock1authService {
}

export { GestionStock1authService }
