/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { UpdatePersonnelDTO } from '../models/update-personnel-dto';
@Injectable({
  providedIn: 'root',
})
class PersonnelsProfileApiService extends __BaseService {
  static readonly findProfilePath = '/easy_school/v1/personnels/find_profile/{language}';
  static readonly updateProfilePath = '/easy_school/v1/personnels/update_profile/{language}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param language undefined
   * @return successful operation
   */
  findProfileResponse(language: string): __Observable<__StrictHttpResponse<UpdatePersonnelDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/find_profile/${encodeURIComponent(String(language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UpdatePersonnelDTO>;
      })
    );
  }
  /**
   * @param language undefined
   * @return successful operation
   */
  findProfile(language: string): __Observable<UpdatePersonnelDTO> {
    return this.findProfileResponse(language).pipe(
      __map(_r => _r.body as UpdatePersonnelDTO)
    );
  }

  /**
   * @param params The `PersonnelsProfileApiService.UpdateProfileParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateProfileResponse(params: PersonnelsProfileApiService.UpdateProfileParams): __Observable<__StrictHttpResponse<UpdatePersonnelDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    __body = params.body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/personnels/update_profile/${encodeURIComponent(String(params.language))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UpdatePersonnelDTO>;
      })
    );
  }
  /**
   * @param params The `PersonnelsProfileApiService.UpdateProfileParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateProfile(params: PersonnelsProfileApiService.UpdateProfileParams): __Observable<UpdatePersonnelDTO> {
    return this.updateProfileResponse(params).pipe(
      __map(_r => _r.body as UpdatePersonnelDTO)
    );
  }
}

module PersonnelsProfileApiService {

  /**
   * Parameters for updateProfile
   */
  export interface UpdateProfileParams {
    language: string;
    body?: UpdatePersonnelDTO;
  }
}

export { PersonnelsProfileApiService }
