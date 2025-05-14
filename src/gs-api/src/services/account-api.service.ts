/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { AccountExistBean } from '../models/account-exist-bean';
import { ExpirationDateAcountBean } from '../models/expiration-date-acount-bean';
import { ResetPasswordBean } from '../models/reset-password-bean';
import { AccountConnectedDTO } from '../models/account-connected-dto';
import { CheckControlDTO } from '../models/check-control-dto';
import { UpdatePasswordDTO } from '../models/update-password-dto';
@Injectable({
  providedIn: 'root',
})
class AccountApiService extends __BaseService {
  static readonly checkAccountClientPath = '/easy_school/v1/account/Client/checkExistAccountClient';
  static readonly extendExpirationDatePath = '/easy_school/v1/account/Client/extendExpirationDate';
  static readonly resetUserPasswordPath = '/easy_school/v1/account/Client/resetUserPassword';
  static readonly getInfoOfAccountConnectPath = '/easy_school/v1/account/getInfoOfAccountConnected/{profile}/{idEtablissement}/{language}';
  static readonly updatePasswordPath = '/easy_school/v1/account/update_password/{langue}';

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
  checkAccountClientResponse(body?: AccountExistBean): __Observable<__StrictHttpResponse<AccountExistBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/account/Client/checkExistAccountClient`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AccountExistBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  checkAccountClient(body?: AccountExistBean): __Observable<AccountExistBean> {
    return this.checkAccountClientResponse(body).pipe(
      __map(_r => _r.body as AccountExistBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  extendExpirationDateResponse(body?: ExpirationDateAcountBean): __Observable<__StrictHttpResponse<ExpirationDateAcountBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/account/Client/extendExpirationDate`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ExpirationDateAcountBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  extendExpirationDate(body?: ExpirationDateAcountBean): __Observable<ExpirationDateAcountBean> {
    return this.extendExpirationDateResponse(body).pipe(
      __map(_r => _r.body as ExpirationDateAcountBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  resetUserPasswordResponse(body?: ResetPasswordBean): __Observable<__StrictHttpResponse<ResetPasswordBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/account/Client/resetUserPassword`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ResetPasswordBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  resetUserPassword(body?: ResetPasswordBean): __Observable<ResetPasswordBean> {
    return this.resetUserPasswordResponse(body).pipe(
      __map(_r => _r.body as ResetPasswordBean)
    );
  }

  /**
   * @param params The `AccountApiService.GetInfoOfAccountConnectParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  getInfoOfAccountConnectResponse(params: AccountApiService.GetInfoOfAccountConnectParams): __Observable<__StrictHttpResponse<AccountConnectedDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;



    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/account/getInfoOfAccountConnected/${encodeURIComponent(String(params.profile))}/${encodeURIComponent(String(params.idEtablissement))}/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AccountConnectedDTO>;
      })
    );
  }
  /**
   * @param params The `AccountApiService.GetInfoOfAccountConnectParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  getInfoOfAccountConnect(params: AccountApiService.GetInfoOfAccountConnectParams): __Observable<AccountConnectedDTO> {
    return this.getInfoOfAccountConnectResponse(params).pipe(
      __map(_r => _r.body as AccountConnectedDTO)
    );
  }

  /**
   * @param params The `AccountApiService.UpdatePasswordParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updatePasswordResponse(params: AccountApiService.UpdatePasswordParams): __Observable<__StrictHttpResponse<CheckControlDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/account/update_password/${encodeURIComponent(String(params.langue))}`,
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
   * @param params The `AccountApiService.UpdatePasswordParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updatePassword(params: AccountApiService.UpdatePasswordParams): __Observable<CheckControlDTO> {
    return this.updatePasswordResponse(params).pipe(
      __map(_r => _r.body as CheckControlDTO)
    );
  }
}

module AccountApiService {

  /**
   * Parameters for getInfoOfAccountConnect
   */
  export interface GetInfoOfAccountConnectParams {
    profile: string;
    language: string;
    idEtablissement: number;
  }

  /**
   * Parameters for updatePassword
   */
  export interface UpdatePasswordParams {
    langue: string;
    body?: UpdatePasswordDTO;
  }
}

export { AccountApiService }
