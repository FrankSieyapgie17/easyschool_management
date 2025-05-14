/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ListAbsencesElevesDTO } from '../models/list-absences-eleves-dto';
@Injectable({
  providedIn: 'root',
})
class AbsencesElevesApiService extends __BaseService {
  static readonly getAbsencesElevesPath = '/easy_school/v1/absences_eleves/findAllByClasseAndEtablissement';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `AbsencesElevesApiService.GetAbsencesElevesParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  getAbsencesElevesResponse(params: AbsencesElevesApiService.GetAbsencesElevesParams): __Observable<__StrictHttpResponse<ListAbsencesElevesDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/absences_eleves/findAllByClasseAndEtablissement`,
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
   * @param params The `AbsencesElevesApiService.GetAbsencesElevesParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  getAbsencesEleves(params: AbsencesElevesApiService.GetAbsencesElevesParams): __Observable<ListAbsencesElevesDTO> {
    return this.getAbsencesElevesResponse(params).pipe(
      __map(_r => _r.body as ListAbsencesElevesDTO)
    );
  }
}

module AbsencesElevesApiService {

  /**
   * Parameters for getAbsencesEleves
   */
  export interface GetAbsencesElevesParams {
    idEtablissement: number;
    idClasse: number;
  }
}

export { AbsencesElevesApiService }
