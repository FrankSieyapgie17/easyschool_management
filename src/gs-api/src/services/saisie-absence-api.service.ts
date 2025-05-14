/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ListAbsencesElevesDTO } from '../models/list-absences-eleves-dto';
import { SaisieAbsenceDTO } from '../models/saisie-absence-dto';
import { AbsenceEleveBean } from '../models/absence-eleve-bean';
import { ReceivedAbsenceSsidsBean } from '../models/received-absence-ssids-bean';
@Injectable({
  providedIn: 'root',
})
class SaisieAbsenceApiService extends __BaseService {
  static readonly saisieAbsencePath = '/easy_school/v1/saisie_absence';
  static readonly createFromClientPath = '/easy_school/v1/saisie_absence/Client/create';
  static readonly findAllForClientPath = '/easy_school/v1/saisie_absence/Client/findAll';
  static readonly setSynchroniseInAbsenceReceiveSsIdTofalsePath = '/easy_school/v1/saisie_absence/Client/responseAbsencesReceived';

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
  saisieAbsenceResponse(body?: SaisieAbsenceDTO): __Observable<__StrictHttpResponse<ListAbsencesElevesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_absence`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ListAbsencesElevesDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  saisieAbsence(body?: SaisieAbsenceDTO): __Observable<ListAbsencesElevesDTO> {
    return this.saisieAbsenceResponse(body).pipe(
      __map(_r => _r.body as ListAbsencesElevesDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClientResponse(body?: AbsenceEleveBean): __Observable<__StrictHttpResponse<AbsenceEleveBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_absence/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AbsenceEleveBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: AbsenceEleveBean): __Observable<AbsenceEleveBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as AbsenceEleveBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllForClientResponse(body?: AbsenceEleveBean): __Observable<__StrictHttpResponse<AbsenceEleveBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_absence/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AbsenceEleveBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllForClient(body?: AbsenceEleveBean): __Observable<AbsenceEleveBean> {
    return this.findAllForClientResponse(body).pipe(
      __map(_r => _r.body as AbsenceEleveBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  setSynchroniseInAbsenceReceiveSsIdTofalseResponse(body?: ReceivedAbsenceSsidsBean): __Observable<__StrictHttpResponse<ReceivedAbsenceSsidsBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_absence/Client/responseAbsencesReceived`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReceivedAbsenceSsidsBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  setSynchroniseInAbsenceReceiveSsIdTofalse(body?: ReceivedAbsenceSsidsBean): __Observable<ReceivedAbsenceSsidsBean> {
    return this.setSynchroniseInAbsenceReceiveSsIdTofalseResponse(body).pipe(
      __map(_r => _r.body as ReceivedAbsenceSsidsBean)
    );
  }
}

module SaisieAbsenceApiService {
}

export { SaisieAbsenceApiService }
