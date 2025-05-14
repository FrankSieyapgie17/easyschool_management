/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { UtilisateurListDto } from '../models/utilisateur-list-dto';
import { LoginDTO } from '../models/login-dto';
import { EtablissementDTO } from '../models/etablissement-dto';
import { JwtTokenDTO } from '../models/jwt-token-dto';
@Injectable({
  providedIn: 'root',
})
class AuthenticationApiService extends __BaseService {
  static readonly getAdminPath = '/easy_school/v1/auth/getAdmin';
  static readonly getEtablissementOfUserPath = '/easy_school/v1/auth/getEtablissementOfUser';
  static readonly authenticateManagerPath = '/easy_school/v1/auth/manager';
  static readonly authenticateWithOtpPath = '/easy_school/v1/auth/otp';
  static readonly authenticatePersonnelPath = '/easy_school/v1/auth/personnel';
  static readonly setAndSendOtpForAdminPath = '/easy_school/v1/auth/setAndSendOtpForAdmin';
  static readonly authenticateStudentPath = '/easy_school/v1/auth/student';
  static readonly authenticateAdministratorPath = '/easy_school/v1/auth/user';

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
  getAdminResponse(body?: LoginDTO): __Observable<__StrictHttpResponse<UtilisateurListDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/auth/getAdmin`,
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
   * @param body undefined
   * @return successful operation
   */
  getAdmin(body?: LoginDTO): __Observable<UtilisateurListDto> {
    return this.getAdminResponse(body).pipe(
      __map(_r => _r.body as UtilisateurListDto)
    );
  }

  /**
   * @param params The `AuthenticationApiService.GetEtablissementOfUserParams` containing the following parameters:
   *
   * - `username`:
   *
   * - `profile`:
   *
   * @return successful operation
   */
  getEtablissementOfUserResponse(params: AuthenticationApiService.GetEtablissementOfUserParams): __Observable<__StrictHttpResponse<EtablissementDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.username != null) __params = __params.set('username', params.username.toString());
    if (params.profile != null) __params = __params.set('profile', params.profile.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/auth/getEtablissementOfUser`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EtablissementDTO>;
      })
    );
  }
  /**
   * @param params The `AuthenticationApiService.GetEtablissementOfUserParams` containing the following parameters:
   *
   * - `username`:
   *
   * - `profile`:
   *
   * @return successful operation
   */
  getEtablissementOfUser(params: AuthenticationApiService.GetEtablissementOfUserParams): __Observable<EtablissementDTO> {
    return this.getEtablissementOfUserResponse(params).pipe(
      __map(_r => _r.body as EtablissementDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  authenticateManagerResponse(body?: LoginDTO): __Observable<__StrictHttpResponse<JwtTokenDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/auth/manager`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<JwtTokenDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  authenticateManager(body?: LoginDTO): __Observable<JwtTokenDTO> {
    return this.authenticateManagerResponse(body).pipe(
      __map(_r => _r.body as JwtTokenDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  authenticateWithOtpResponse(body?: LoginDTO): __Observable<__StrictHttpResponse<JwtTokenDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/auth/otp`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<JwtTokenDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  authenticateWithOtp(body?: LoginDTO): __Observable<JwtTokenDTO> {
    return this.authenticateWithOtpResponse(body).pipe(
      __map(_r => _r.body as JwtTokenDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  authenticatePersonnelResponse(body?: LoginDTO): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/auth/personnel`,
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
  authenticatePersonnel(body?: LoginDTO): __Observable<string> {
    return this.authenticatePersonnelResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  setAndSendOtpForAdminResponse(body?: LoginDTO): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/auth/setAndSendOtpForAdmin`,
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
  setAndSendOtpForAdmin(body?: LoginDTO): __Observable<string> {
    return this.setAndSendOtpForAdminResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  authenticateStudentResponse(body?: LoginDTO): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/auth/student`,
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
  authenticateStudent(body?: LoginDTO): __Observable<string> {
    return this.authenticateStudentResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  authenticateAdministratorResponse(body?: LoginDTO): __Observable<__StrictHttpResponse<Array<EtablissementDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/auth/user`,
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
   * @param body undefined
   * @return successful operation
   */
  authenticateAdministrator(body?: LoginDTO): __Observable<Array<EtablissementDTO>> {
    return this.authenticateAdministratorResponse(body).pipe(
      __map(_r => _r.body as Array<EtablissementDTO>)
    );
  }
}

module AuthenticationApiService {

  /**
   * Parameters for getEtablissementOfUser
   */
  export interface GetEtablissementOfUserParams {
    username: string;
    profile: string;
  }
}

export { AuthenticationApiService }
