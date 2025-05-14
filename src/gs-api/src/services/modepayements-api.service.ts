/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ModePayementsDTO } from '../models/mode-payements-dto';
import { ModePayementsCriteria } from '../models/mode-payements-criteria';
@Injectable({
  providedIn: 'root',
})
class ModepayementsApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/modepayements/findAll';
  static readonly savePath = '/easy_school/v1/modepayements/update';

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
  findAllResponse(body?: ModePayementsCriteria): __Observable<__StrictHttpResponse<Array<ModePayementsDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/modepayements/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ModePayementsDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: ModePayementsCriteria): __Observable<Array<ModePayementsDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<ModePayementsDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: ModePayementsDTO): __Observable<__StrictHttpResponse<ModePayementsDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/modepayements/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ModePayementsDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: ModePayementsDTO): __Observable<ModePayementsDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as ModePayementsDTO)
    );
  }
}

module ModepayementsApiService {
}

export { ModepayementsApiService }
