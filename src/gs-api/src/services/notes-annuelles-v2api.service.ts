/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { NotesEleveDTO } from '../models/notes-eleve-dto';
@Injectable({
  providedIn: 'root',
})
class NotesAnnuellesV2ApiService extends __BaseService {
  static readonly getNotesAnnuellesV2Path = '/easy_school/v1/notes_annuelles_v2';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `NotesAnnuellesV2ApiService.GetNotesAnnuellesV2Params` containing the following parameters:
   *
   * - `etablissement`:
   *
   * - `libelleAnneeAcademique`:
   *
   * - `language`:
   *
   * @return successful operation
   */
  getNotesAnnuellesV2Response(params: NotesAnnuellesV2ApiService.GetNotesAnnuellesV2Params): __Observable<__StrictHttpResponse<Array<NotesEleveDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.etablissement != null) __params = __params.set('etablissement', params.etablissement.toString());
    if (params.libelleAnneeAcademique != null) __params = __params.set('libelleAnneeAcademique', params.libelleAnneeAcademique.toString());
    if (params.language != null) __params = __params.set('language', params.language.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/notes_annuelles_v2`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<NotesEleveDTO>>;
      })
    );
  }
  /**
   * @param params The `NotesAnnuellesV2ApiService.GetNotesAnnuellesV2Params` containing the following parameters:
   *
   * - `etablissement`:
   *
   * - `libelleAnneeAcademique`:
   *
   * - `language`:
   *
   * @return successful operation
   */
  getNotesAnnuellesV2(params: NotesAnnuellesV2ApiService.GetNotesAnnuellesV2Params): __Observable<Array<NotesEleveDTO>> {
    return this.getNotesAnnuellesV2Response(params).pipe(
      __map(_r => _r.body as Array<NotesEleveDTO>)
    );
  }
}

module NotesAnnuellesV2ApiService {

  /**
   * Parameters for getNotesAnnuellesV2
   */
  export interface GetNotesAnnuellesV2Params {
    etablissement: number;
    libelleAnneeAcademique?: string;
    language?: string;
  }
}

export { NotesAnnuellesV2ApiService }
