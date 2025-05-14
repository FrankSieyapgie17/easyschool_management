/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { NotesDto } from '../models/notes-dto';
import { NoteCriteria } from '../models/note-criteria';
import { Notes } from '../models/notes';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { NoteExcelBean } from '../models/note-excel-bean';
import { NoteControlSaisieDto } from '../models/note-control-saisie-dto';
@Injectable({
  providedIn: 'root',
})
class NoteApiService extends __BaseService {
  static readonly findAllNotesPath = '/easy_school/v1/notes/findAll';
  static readonly findNoteTrimestrePath = '/easy_school/v1/notes/findNoteTrimestre';
  static readonly imprimerFicheNotesPath = '/easy_school/v1/notes/imprimerFicheNotes';
  static readonly imprimerNotesExcelPath = '/easy_school/v1/notes/imprimerNoteExcel';
  static readonly findAllNotesForControleSaisiePath = '/easy_school/v1/notes_control_sasi/findAll';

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
  findAllNotesResponse(body?: NoteCriteria): __Observable<__StrictHttpResponse<Array<NotesDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/notes/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<NotesDto>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllNotes(body?: NoteCriteria): __Observable<Array<NotesDto>> {
    return this.findAllNotesResponse(body).pipe(
      __map(_r => _r.body as Array<NotesDto>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findNoteTrimestreResponse(body?: NoteCriteria): __Observable<__StrictHttpResponse<Notes>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/notes/findNoteTrimestre`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Notes>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findNoteTrimestre(body?: NoteCriteria): __Observable<Notes> {
    return this.findNoteTrimestreResponse(body).pipe(
      __map(_r => _r.body as Notes)
    );
  }

  /**
   * @param params The `NoteApiService.ImprimerFicheNotesParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  imprimerFicheNotesResponse(params: NoteApiService.ImprimerFicheNotesParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/notes/imprimerFicheNotes`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReportingPrinterBean>;
      })
    );
  }
  /**
   * @param params The `NoteApiService.ImprimerFicheNotesParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  imprimerFicheNotes(params: NoteApiService.ImprimerFicheNotesParams): __Observable<ReportingPrinterBean> {
    return this.imprimerFicheNotesResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `NoteApiService.ImprimerNotesExcelParams` containing the following parameters:
   *
   * - `idsSequence`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  imprimerNotesExcelResponse(params: NoteApiService.ImprimerNotesExcelParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    (params.idsSequence || []).forEach(val => {if (val != null) __params = __params.append('idsSequence', val.toString())});
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/notes/imprimerNoteExcel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReportingPrinterBean>;
      })
    );
  }
  /**
   * @param params The `NoteApiService.ImprimerNotesExcelParams` containing the following parameters:
   *
   * - `idsSequence`:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  imprimerNotesExcel(params: NoteApiService.ImprimerNotesExcelParams): __Observable<ReportingPrinterBean> {
    return this.imprimerNotesExcelResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllNotesForControleSaisieResponse(body?: NoteCriteria): __Observable<__StrictHttpResponse<Array<NoteControlSaisieDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/notes_control_sasi/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<NoteControlSaisieDto>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllNotesForControleSaisie(body?: NoteCriteria): __Observable<Array<NoteControlSaisieDto>> {
    return this.findAllNotesForControleSaisieResponse(body).pipe(
      __map(_r => _r.body as Array<NoteControlSaisieDto>)
    );
  }
}

module NoteApiService {

  /**
   * Parameters for imprimerFicheNotes
   */
  export interface ImprimerFicheNotesParams {
    language?: string;
    body?: NoteExcelBean;
  }

  /**
   * Parameters for imprimerNotesExcel
   */
  export interface ImprimerNotesExcelParams {
    idsSequence: Array<number>;
    idEtablissement: number;
    idClasse: number;
  }
}

export { NoteApiService }
