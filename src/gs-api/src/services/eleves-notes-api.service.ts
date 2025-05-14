/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { ElevesNoteForOneUserDTO } from '../models/eleves-note-for-one-user-dto';
import { ElevesNotesGlobalDTO } from '../models/eleves-notes-global-dto';
import { ElevesNotesGlobalCoupleDTO } from '../models/eleves-notes-global-couple-dto';
@Injectable({
  providedIn: 'root',
})
class ElevesNotesApiService extends __BaseService {
  static readonly getAllEleveNoteForOneUserPath = '/easy_school/v1/all_eleves_notes';
  static readonly findElevesAndNotesByClasseAndMatiereAndSequencePath = '/easy_school/v1/eleves_notes';
  static readonly findElevesAndNotesByClasseAndMatiereAndDevoirPath = '/easy_school/v1/eleves_notes_congo';
  static readonly findElevesAndNotesByClasseAndMatiereAndSequenceCouplePath = '/easy_school/v1/eleves_notes_couple';
  static readonly findElevesAndNotesByClasseAndMatiereAndDevoirCouplePath = '/easy_school/v1/eleves_notes_couple_congo';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `ElevesNotesApiService.GetAllEleveNoteForOneUserParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  getAllEleveNoteForOneUserResponse(params: ElevesNotesApiService.GetAllEleveNoteForOneUserParams): __Observable<__StrictHttpResponse<Array<ElevesNoteForOneUserDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.profile != null) __params = __params.set('profile', params.profile.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/all_eleves_notes`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ElevesNoteForOneUserDTO>>;
      })
    );
  }
  /**
   * @param params The `ElevesNotesApiService.GetAllEleveNoteForOneUserParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  getAllEleveNoteForOneUser(params: ElevesNotesApiService.GetAllEleveNoteForOneUserParams): __Observable<Array<ElevesNoteForOneUserDTO>> {
    return this.getAllEleveNoteForOneUserResponse(params).pipe(
      __map(_r => _r.body as Array<ElevesNoteForOneUserDTO>)
    );
  }

  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceParams` containing the following parameters:
   *
   * - `idSequence`:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndSequenceResponse(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceParams): __Observable<__StrictHttpResponse<ElevesNotesGlobalDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idSequence != null) __params = __params.set('idSequence', params.idSequence.toString());
    if (params.idMatiere != null) __params = __params.set('idMatiere', params.idMatiere.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/eleves_notes`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesNotesGlobalDTO>;
      })
    );
  }
  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceParams` containing the following parameters:
   *
   * - `idSequence`:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndSequence(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceParams): __Observable<ElevesNotesGlobalDTO> {
    return this.findElevesAndNotesByClasseAndMatiereAndSequenceResponse(params).pipe(
      __map(_r => _r.body as ElevesNotesGlobalDTO)
    );
  }

  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirParams` containing the following parameters:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * - `devoir`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndDevoirResponse(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirParams): __Observable<__StrictHttpResponse<ElevesNotesGlobalDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idMatiere != null) __params = __params.set('idMatiere', params.idMatiere.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    if (params.devoir != null) __params = __params.set('devoir', params.devoir.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/eleves_notes_congo`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesNotesGlobalDTO>;
      })
    );
  }
  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirParams` containing the following parameters:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * - `devoir`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndDevoir(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirParams): __Observable<ElevesNotesGlobalDTO> {
    return this.findElevesAndNotesByClasseAndMatiereAndDevoirResponse(params).pipe(
      __map(_r => _r.body as ElevesNotesGlobalDTO)
    );
  }

  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceCoupleParams` containing the following parameters:
   *
   * - `idTrimestre`:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndSequenceCoupleResponse(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceCoupleParams): __Observable<__StrictHttpResponse<ElevesNotesGlobalCoupleDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idTrimestre != null) __params = __params.set('idTrimestre', params.idTrimestre.toString());
    if (params.idMatiere != null) __params = __params.set('idMatiere', params.idMatiere.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/eleves_notes_couple`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesNotesGlobalCoupleDTO>;
      })
    );
  }
  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceCoupleParams` containing the following parameters:
   *
   * - `idTrimestre`:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndSequenceCouple(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndSequenceCoupleParams): __Observable<ElevesNotesGlobalCoupleDTO> {
    return this.findElevesAndNotesByClasseAndMatiereAndSequenceCoupleResponse(params).pipe(
      __map(_r => _r.body as ElevesNotesGlobalCoupleDTO)
    );
  }

  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirCoupleParams` containing the following parameters:
   *
   * - `idTrimestre`:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndDevoirCoupleResponse(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirCoupleParams): __Observable<__StrictHttpResponse<ElevesNotesGlobalCoupleDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idTrimestre != null) __params = __params.set('idTrimestre', params.idTrimestre.toString());
    if (params.idMatiere != null) __params = __params.set('idMatiere', params.idMatiere.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/eleves_notes_couple_congo`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ElevesNotesGlobalCoupleDTO>;
      })
    );
  }
  /**
   * @param params The `ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirCoupleParams` containing the following parameters:
   *
   * - `idTrimestre`:
   *
   * - `idMatiere`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  findElevesAndNotesByClasseAndMatiereAndDevoirCouple(params: ElevesNotesApiService.FindElevesAndNotesByClasseAndMatiereAndDevoirCoupleParams): __Observable<ElevesNotesGlobalCoupleDTO> {
    return this.findElevesAndNotesByClasseAndMatiereAndDevoirCoupleResponse(params).pipe(
      __map(_r => _r.body as ElevesNotesGlobalCoupleDTO)
    );
  }
}

module ElevesNotesApiService {

  /**
   * Parameters for getAllEleveNoteForOneUser
   */
  export interface GetAllEleveNoteForOneUserParams {
    profile: string;
    idEtablissement: number;
  }

  /**
   * Parameters for findElevesAndNotesByClasseAndMatiereAndSequence
   */
  export interface FindElevesAndNotesByClasseAndMatiereAndSequenceParams {
    idSequence: number;
    idMatiere: number;
    idEtablissement: number;
    idClasse: number;
  }

  /**
   * Parameters for findElevesAndNotesByClasseAndMatiereAndDevoir
   */
  export interface FindElevesAndNotesByClasseAndMatiereAndDevoirParams {
    idMatiere: number;
    idEtablissement: number;
    idClasse: number;
    devoir: string;
  }

  /**
   * Parameters for findElevesAndNotesByClasseAndMatiereAndSequenceCouple
   */
  export interface FindElevesAndNotesByClasseAndMatiereAndSequenceCoupleParams {
    idTrimestre: number;
    idMatiere: number;
    idEtablissement: number;
    idClasse: number;
  }

  /**
   * Parameters for findElevesAndNotesByClasseAndMatiereAndDevoirCouple
   */
  export interface FindElevesAndNotesByClasseAndMatiereAndDevoirCoupleParams {
    idTrimestre: number;
    idMatiere: number;
    idEtablissement: number;
    idClasse: number;
  }
}

export { ElevesNotesApiService }
