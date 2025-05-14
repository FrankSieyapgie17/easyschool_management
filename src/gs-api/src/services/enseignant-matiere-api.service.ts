/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { EnseignantMatiereBean } from '../models/enseignant-matiere-bean';
import { DeleteAssignationBean } from '../models/delete-assignation-bean';
import { AssignationEnseignantMatieresDTO } from '../models/assignation-enseignant-matieres-dto';
import { EnseignantMatieresDTO } from '../models/enseignant-matieres-dto';
import { EnseignantMatiereCriteria } from '../models/enseignant-matiere-criteria';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { ClassesDTO } from '../models/classes-dto';
import { PersonnelListDTO } from '../models/personnel-list-dto';
import { MatiereListDTO } from '../models/matiere-list-dto';
import { PersonnelFromEnseignantMatiereDto } from '../models/personnel-from-enseignant-matiere-dto';
@Injectable({
  providedIn: 'root',
})
class EnseignantMatiereApiService extends __BaseService {
  static readonly assignFromClientPath = '/easy_school/v1/enseignantMatiere/Client/assign';
  static readonly deleteFromClientPath = '/easy_school/v1/enseignantMatiere/Client/delete';
  static readonly findAllEnseignantMatiereToSynchronisePath = '/easy_school/v1/enseignantMatiere/Client/findAll';
  static readonly assignationEnseignantMatieresPath = '/easy_school/v1/enseignatMatiere/assignationEnseignantMatieres';
  static readonly deleteEnseignantMatiereByIdsPath = '/easy_school/v1/enseignatMatiere/deleteById';
  static readonly findAllEnseignantMatieresPath = '/easy_school/v1/enseignatMatiere/findAllEnseignantMatieres';
  static readonly imprimerEnseignantListEtMatiereAttribueesPath = '/easy_school/v1/enseignatMatiere/imprimerEnseignantListEtMatiereAttribuees';
  static readonly listAllClasseforAEnseignantPath = '/easy_school/v1/enseignatMatiere/listAllClasseforAEnseignant';
  static readonly listAllEnseignantClassesPath = '/easy_school/v1/enseignatMatiere/listAllEnseignantClasses';
  static readonly listAllEnseignantForAClassePath = '/easy_school/v1/enseignatMatiere/listAllEnseignantForAClasse';
  static readonly listTeacherToughtSubjectPath = '/easy_school/v1/enseignatMatiere/listAllEnseignantMatieres';
  static readonly listAllEnseignantMatieresForAClassPath = '/easy_school/v1/enseignatMatiere/listAllEnseignantMatieresForAClass';
  static readonly listeAllPersonnelPath = '/easy_school/v1/enseignatMatiere/listAllPersonnel';
  static readonly transferTeacherSubjectToAnotherPath = '/easy_school/v1/enseignatMatiere/transferTeacherSubjectToAnother';
  static readonly updatePath = '/easy_school/v1/enseignatMatiere/update';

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
  assignFromClientResponse(body?: EnseignantMatiereBean): __Observable<__StrictHttpResponse<EnseignantMatiereBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignantMatiere/Client/assign`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EnseignantMatiereBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  assignFromClient(body?: EnseignantMatiereBean): __Observable<EnseignantMatiereBean> {
    return this.assignFromClientResponse(body).pipe(
      __map(_r => _r.body as EnseignantMatiereBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  deleteFromClientResponse(body?: DeleteAssignationBean): __Observable<__StrictHttpResponse<DeleteAssignationBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignantMatiere/Client/delete`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<DeleteAssignationBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  deleteFromClient(body?: DeleteAssignationBean): __Observable<DeleteAssignationBean> {
    return this.deleteFromClientResponse(body).pipe(
      __map(_r => _r.body as DeleteAssignationBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllEnseignantMatiereToSynchroniseResponse(body?: EnseignantMatiereBean): __Observable<__StrictHttpResponse<EnseignantMatiereBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignantMatiere/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<EnseignantMatiereBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllEnseignantMatiereToSynchronise(body?: EnseignantMatiereBean): __Observable<EnseignantMatiereBean> {
    return this.findAllEnseignantMatiereToSynchroniseResponse(body).pipe(
      __map(_r => _r.body as EnseignantMatiereBean)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.AssignationEnseignantMatieresParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  assignationEnseignantMatieresResponse(params: EnseignantMatiereApiService.AssignationEnseignantMatieresParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/assignationEnseignantMatieres`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<string>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.AssignationEnseignantMatieresParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  assignationEnseignantMatieres(params: EnseignantMatiereApiService.AssignationEnseignantMatieresParams): __Observable<string> {
    return this.assignationEnseignantMatieresResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.DeleteEnseignantMatiereByIdsParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idsEnseignantMatiere`:
   *
   * @return successful operation
   */
  deleteEnseignantMatiereByIdsResponse(params: EnseignantMatiereApiService.DeleteEnseignantMatiereByIdsParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    (params.idsEnseignantMatiere || []).forEach(val => {if (val != null) __params = __params.append('idsEnseignantMatiere', val.toString())});
    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/deleteById`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<string>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.DeleteEnseignantMatiereByIdsParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idsEnseignantMatiere`:
   *
   * @return successful operation
   */
  deleteEnseignantMatiereByIds(params: EnseignantMatiereApiService.DeleteEnseignantMatiereByIdsParams): __Observable<string> {
    return this.deleteEnseignantMatiereByIdsResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllEnseignantMatieresResponse(body?: EnseignantMatiereCriteria): __Observable<__StrictHttpResponse<Array<EnseignantMatieresDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/findAllEnseignantMatieres`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<EnseignantMatieresDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllEnseignantMatieres(body?: EnseignantMatiereCriteria): __Observable<Array<EnseignantMatieresDTO>> {
    return this.findAllEnseignantMatieresResponse(body).pipe(
      __map(_r => _r.body as Array<EnseignantMatieresDTO>)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.ImprimerEnseignantListEtMatiereAttribueesParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerEnseignantListEtMatiereAttribueesResponse(params: EnseignantMatiereApiService.ImprimerEnseignantListEtMatiereAttribueesParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.langue != null) __params = __params.set('langue', params.langue.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/imprimerEnseignantListEtMatiereAttribuees`,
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
   * @param params The `EnseignantMatiereApiService.ImprimerEnseignantListEtMatiereAttribueesParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerEnseignantListEtMatiereAttribuees(params: EnseignantMatiereApiService.ImprimerEnseignantListEtMatiereAttribueesParams): __Observable<ReportingPrinterBean> {
    return this.imprimerEnseignantListEtMatiereAttribueesResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.ListAllClasseforAEnseignantParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idEnseignant`:
   *
   * @return successful operation
   */
  listAllClasseforAEnseignantResponse(params: EnseignantMatiereApiService.ListAllClasseforAEnseignantParams): __Observable<__StrictHttpResponse<Array<ClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idEnseignant != null) __params = __params.set('idEnseignant', params.idEnseignant.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/listAllClasseforAEnseignant`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ClassesDTO>>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.ListAllClasseforAEnseignantParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idEnseignant`:
   *
   * @return successful operation
   */
  listAllClasseforAEnseignant(params: EnseignantMatiereApiService.ListAllClasseforAEnseignantParams): __Observable<Array<ClassesDTO>> {
    return this.listAllClasseforAEnseignantResponse(params).pipe(
      __map(_r => _r.body as Array<ClassesDTO>)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.ListAllEnseignantClassesParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idEnseignant`:
   *
   * @return successful operation
   */
  listAllEnseignantClassesResponse(params: EnseignantMatiereApiService.ListAllEnseignantClassesParams): __Observable<__StrictHttpResponse<Array<ClassesDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idEnseignant != null) __params = __params.set('idEnseignant', params.idEnseignant.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/listAllEnseignantClasses`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ClassesDTO>>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.ListAllEnseignantClassesParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idEnseignant`:
   *
   * @return successful operation
   */
  listAllEnseignantClasses(params: EnseignantMatiereApiService.ListAllEnseignantClassesParams): __Observable<Array<ClassesDTO>> {
    return this.listAllEnseignantClassesResponse(params).pipe(
      __map(_r => _r.body as Array<ClassesDTO>)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.ListAllEnseignantForAClasseParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  listAllEnseignantForAClasseResponse(params: EnseignantMatiereApiService.ListAllEnseignantForAClasseParams): __Observable<__StrictHttpResponse<Array<PersonnelListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/listAllEnseignantForAClasse`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<PersonnelListDTO>>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.ListAllEnseignantForAClasseParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  listAllEnseignantForAClasse(params: EnseignantMatiereApiService.ListAllEnseignantForAClasseParams): __Observable<Array<PersonnelListDTO>> {
    return this.listAllEnseignantForAClasseResponse(params).pipe(
      __map(_r => _r.body as Array<PersonnelListDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  listTeacherToughtSubjectResponse(body?: EnseignantMatiereCriteria): __Observable<__StrictHttpResponse<Array<MatiereListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/listAllEnseignantMatieres`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<MatiereListDTO>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  listTeacherToughtSubject(body?: EnseignantMatiereCriteria): __Observable<Array<MatiereListDTO>> {
    return this.listTeacherToughtSubjectResponse(body).pipe(
      __map(_r => _r.body as Array<MatiereListDTO>)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.ListAllEnseignantMatieresForAClassParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  listAllEnseignantMatieresForAClassResponse(params: EnseignantMatiereApiService.ListAllEnseignantMatieresForAClassParams): __Observable<__StrictHttpResponse<Array<EnseignantMatieresDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idClasse != null) __params = __params.set('idClasse', params.idClasse.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/listAllEnseignantMatieresForAClass`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<EnseignantMatieresDTO>>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.ListAllEnseignantMatieresForAClassParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `idClasse`:
   *
   * @return successful operation
   */
  listAllEnseignantMatieresForAClass(params: EnseignantMatiereApiService.ListAllEnseignantMatieresForAClassParams): __Observable<Array<EnseignantMatieresDTO>> {
    return this.listAllEnseignantMatieresForAClassResponse(params).pipe(
      __map(_r => _r.body as Array<EnseignantMatieresDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  listeAllPersonnelResponse(body?: EnseignantMatiereCriteria): __Observable<__StrictHttpResponse<PersonnelFromEnseignantMatiereDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/listAllPersonnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelFromEnseignantMatiereDto>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  listeAllPersonnel(body?: EnseignantMatiereCriteria): __Observable<PersonnelFromEnseignantMatiereDto> {
    return this.listeAllPersonnelResponse(body).pipe(
      __map(_r => _r.body as PersonnelFromEnseignantMatiereDto)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.TransferTeacherSubjectToAnotherParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idEnseignantTo`:
   *
   * - `idEnseignantFrom`:
   *
   * @return successful operation
   */
  transferTeacherSubjectToAnotherResponse(params: EnseignantMatiereApiService.TransferTeacherSubjectToAnotherParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.idEnseignantTo != null) __params = __params.set('idEnseignantTo', params.idEnseignantTo.toString());
    if (params.idEnseignantFrom != null) __params = __params.set('idEnseignantFrom', params.idEnseignantFrom.toString());
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/transferTeacherSubjectToAnother`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<string>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.TransferTeacherSubjectToAnotherParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `idEtablissement`:
   *
   * - `idEnseignantTo`:
   *
   * - `idEnseignantFrom`:
   *
   * @return successful operation
   */
  transferTeacherSubjectToAnother(params: EnseignantMatiereApiService.TransferTeacherSubjectToAnotherParams): __Observable<string> {
    return this.transferTeacherSubjectToAnotherResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param params The `EnseignantMatiereApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  updateResponse(params: EnseignantMatiereApiService.UpdateParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.language != null) __params = __params.set('language', params.language.toString());
    __body = params.body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/enseignatMatiere/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<string>;
      })
    );
  }
  /**
   * @param params The `EnseignantMatiereApiService.UpdateParams` containing the following parameters:
   *
   * - `language`:
   *
   * - `body`:
   *
   * @return successful operation
   */
  update(params: EnseignantMatiereApiService.UpdateParams): __Observable<string> {
    return this.updateResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }
}

module EnseignantMatiereApiService {

  /**
   * Parameters for assignationEnseignantMatieres
   */
  export interface AssignationEnseignantMatieresParams {
    language: string;
    body?: AssignationEnseignantMatieresDTO;
  }

  /**
   * Parameters for deleteEnseignantMatiereByIds
   */
  export interface DeleteEnseignantMatiereByIdsParams {
    language: string;
    idsEnseignantMatiere: Array<number>;
  }

  /**
   * Parameters for imprimerEnseignantListEtMatiereAttribuees
   */
  export interface ImprimerEnseignantListEtMatiereAttribueesParams {
    langue: string;
    idEtablissement: number;
  }

  /**
   * Parameters for listAllClasseforAEnseignant
   */
  export interface ListAllClasseforAEnseignantParams {
    idEtablissement: number;
    idEnseignant: number;
  }

  /**
   * Parameters for listAllEnseignantClasses
   */
  export interface ListAllEnseignantClassesParams {
    idEtablissement: number;
    idEnseignant: number;
  }

  /**
   * Parameters for listAllEnseignantForAClasse
   */
  export interface ListAllEnseignantForAClasseParams {
    idEtablissement: number;
    idClasse: number;
  }

  /**
   * Parameters for listAllEnseignantMatieresForAClass
   */
  export interface ListAllEnseignantMatieresForAClassParams {
    idEtablissement: number;
    idClasse: number;
  }

  /**
   * Parameters for transferTeacherSubjectToAnother
   */
  export interface TransferTeacherSubjectToAnotherParams {
    language: string;
    idEtablissement: number;
    idEnseignantTo: number;
    idEnseignantFrom: number;
  }

  /**
   * Parameters for update
   */
  export interface UpdateParams {
    language: string;
    body?: Array<EnseignantMatieresDTO>;
  }
}

export { EnseignantMatiereApiService }
