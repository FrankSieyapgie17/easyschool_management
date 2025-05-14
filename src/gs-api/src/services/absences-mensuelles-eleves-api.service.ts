/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { AbsencesElevesMensuellesDTO } from '../models/absences-eleves-mensuelles-dto';
import { AbsencesElevesMensuellesCriteria } from '../models/absences-eleves-mensuelles-criteria';
@Injectable({
  providedIn: 'root',
})
class AbsencesMensuellesElevesApiService extends __BaseService {
  static readonly findAbsencesElevePath = '/easy_school/v1/absences_eleves_mensuelles/findAbsencesEleve';
  static readonly savePath = '/easy_school/v1/absences_eleves_mensuelles/save';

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
  findAbsencesEleveResponse(body?: AbsencesElevesMensuellesCriteria): __Observable<__StrictHttpResponse<AbsencesElevesMensuellesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/absences_eleves_mensuelles/findAbsencesEleve`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AbsencesElevesMensuellesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAbsencesEleve(body?: AbsencesElevesMensuellesCriteria): __Observable<AbsencesElevesMensuellesDTO> {
    return this.findAbsencesEleveResponse(body).pipe(
      __map(_r => _r.body as AbsencesElevesMensuellesDTO)
    );
  }

  /**
   * @param params The `AbsencesMensuellesElevesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  saveResponse(params: AbsencesMensuellesElevesApiService.SaveParams): __Observable<__StrictHttpResponse<AbsencesElevesMensuellesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/absences_eleves_mensuelles/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AbsencesElevesMensuellesDTO>;
      })
    );
  }
  /**
   * @param params The `AbsencesMensuellesElevesApiService.SaveParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  save(params: AbsencesMensuellesElevesApiService.SaveParams): __Observable<AbsencesElevesMensuellesDTO> {
    return this.saveResponse(params).pipe(
      __map(_r => _r.body as AbsencesElevesMensuellesDTO)
    );
  }
}

module AbsencesMensuellesElevesApiService {

  /**
   * Parameters for save
   */
  export interface SaveParams {
    language: string;
    body?: AbsencesElevesMensuellesDTO;
  }
}

export { AbsencesMensuellesElevesApiService }
