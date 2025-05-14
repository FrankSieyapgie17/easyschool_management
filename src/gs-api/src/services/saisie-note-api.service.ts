/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { NotesBeans } from '../models/notes-beans';
import { ReceivedNoteSsidsBean } from '../models/received-note-ssids-bean';
import { ElevesNotesGlobalDTO } from '../models/eleves-notes-global-dto';
import { SaisieNoteDTO } from '../models/saisie-note-dto';
import { ElevesNotesGlobalCoupleDTO } from '../models/eleves-notes-global-couple-dto';
import { SaisieNoteCoupleDTO } from '../models/saisie-note-couple-dto';
@Injectable({
  providedIn: 'root',
})
class SaisieNoteApiService extends __BaseService {
  static readonly findAllToSynchronsePath = '/easy_school/v1/notes/Client/findAllToSynchronise';
  static readonly setSynchroniseInNoTeReceiveSsIdTofalsePath = '/easy_school/v1/notes/Client/responseNotesReceived';
  static readonly createFromClientPath = '/easy_school/v1/saisie_note/Client/create';
  static readonly saisieNotePersonnelPath = '/easy_school/v1/saisie_note/personnel';
  static readonly saisieNoteUtilisateurPath = '/easy_school/v1/saisie_note/utilisateur';
  static readonly saisieNotePersonnelCouplePath = '/easy_school/v1/saisie_note_couple/personnel';
  static readonly saisieNoteUtilisateurCouplePath = '/easy_school/v1/saisie_note_couple/utilisateur';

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
  findAllToSynchronseResponse(body?: NotesBeans): __Observable<__StrictHttpResponse<NotesBeans>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/notes/Client/findAllToSynchronise`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<NotesBeans>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllToSynchronse(body?: NotesBeans): __Observable<NotesBeans> {
    return this.findAllToSynchronseResponse(body).pipe(
      __map(_r => _r.body as NotesBeans)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  setSynchroniseInNoTeReceiveSsIdTofalseResponse(body?: ReceivedNoteSsidsBean): __Observable<__StrictHttpResponse<ReceivedNoteSsidsBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/notes/Client/responseNotesReceived`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReceivedNoteSsidsBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  setSynchroniseInNoTeReceiveSsIdTofalse(body?: ReceivedNoteSsidsBean): __Observable<ReceivedNoteSsidsBean> {
    return this.setSynchroniseInNoTeReceiveSsIdTofalseResponse(body).pipe(
      __map(_r => _r.body as ReceivedNoteSsidsBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClientResponse(body?: NotesBeans): __Observable<__StrictHttpResponse<NotesBeans>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_note/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<NotesBeans>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: NotesBeans): __Observable<NotesBeans> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as NotesBeans)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saisieNotePersonnelResponse(body?: SaisieNoteDTO): __Observable<__StrictHttpResponse<ElevesNotesGlobalDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_note/personnel`,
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
   * @param body undefined
   * @return successful operation
   */
  saisieNotePersonnel(body?: SaisieNoteDTO): __Observable<ElevesNotesGlobalDTO> {
    return this.saisieNotePersonnelResponse(body).pipe(
      __map(_r => _r.body as ElevesNotesGlobalDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saisieNoteUtilisateurResponse(body?: SaisieNoteDTO): __Observable<__StrictHttpResponse<ElevesNotesGlobalDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_note/utilisateur`,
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
   * @param body undefined
   * @return successful operation
   */
  saisieNoteUtilisateur(body?: SaisieNoteDTO): __Observable<ElevesNotesGlobalDTO> {
    return this.saisieNoteUtilisateurResponse(body).pipe(
      __map(_r => _r.body as ElevesNotesGlobalDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saisieNotePersonnelCoupleResponse(body?: SaisieNoteCoupleDTO): __Observable<__StrictHttpResponse<ElevesNotesGlobalCoupleDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_note_couple/personnel`,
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
   * @param body undefined
   * @return successful operation
   */
  saisieNotePersonnelCouple(body?: SaisieNoteCoupleDTO): __Observable<ElevesNotesGlobalCoupleDTO> {
    return this.saisieNotePersonnelCoupleResponse(body).pipe(
      __map(_r => _r.body as ElevesNotesGlobalCoupleDTO)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saisieNoteUtilisateurCoupleResponse(body?: SaisieNoteCoupleDTO): __Observable<__StrictHttpResponse<ElevesNotesGlobalCoupleDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/saisie_note_couple/utilisateur`,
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
   * @param body undefined
   * @return successful operation
   */
  saisieNoteUtilisateurCouple(body?: SaisieNoteCoupleDTO): __Observable<ElevesNotesGlobalCoupleDTO> {
    return this.saisieNoteUtilisateurCoupleResponse(body).pipe(
      __map(_r => _r.body as ElevesNotesGlobalCoupleDTO)
    );
  }
}

module SaisieNoteApiService {
}

export { SaisieNoteApiService }
