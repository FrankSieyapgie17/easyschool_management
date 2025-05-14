/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { PersonnelBean } from '../models/personnel-bean';
import { ExistPersonnelLoginBean } from '../models/exist-personnel-login-bean';
import { PersonnelLoginBean } from '../models/personnel-login-bean';
import { PersonnelListDTO } from '../models/personnel-list-dto';
import { CreateComptePersonnelDto } from '../models/create-compte-personnel-dto';
import { ExistLoginDto } from '../models/exist-login-dto';
import { PersonnelCriteria } from '../models/personnel-criteria';
import { UserClasseDTO } from '../models/user-classe-dto';
import { ReportingPrinterBean } from '../models/reporting-printer-bean';
import { DocumentAdministratifPersonnelDto } from '../models/document-administratif-personnel-dto';
import { TauxDeReussitePersonnelDto } from '../models/taux-de-reussite-personnel-dto';
import { PersonnelAcountDto } from '../models/personnel-acount-dto';
import { PersonnelCreateDto } from '../models/personnel-create-dto';
import { PersonnelSaveExcel } from '../models/personnel-save-excel';
import { PersonnelUpdateDto } from '../models/personnel-update-dto';
import { PersonnelUpdateExcel } from '../models/personnel-update-excel';
@Injectable({
  providedIn: 'root',
})
class PersonnelsApiService extends __BaseService {
  static readonly createFromClientPath = '/easy_school/v1/personnels/Client/create';
  static readonly existsByUserNameClientPath = '/easy_school/v1/personnels/Client/existsByUserName';
  static readonly findAllForClientPath = '/easy_school/v1/personnels/Client/findAll';
  static readonly giveLoginToPersonnelClientPath = '/easy_school/v1/personnels/Client/giveLoginToPersonnel';
  static readonly createAccountPath = '/easy_school/v1/personnels/createAccount';
  static readonly existsByUserNamePath = '/easy_school/v1/personnels/existsByUserName';
  static readonly findAllPath = '/easy_school/v1/personnels/findAll';
  static readonly findAllEnseignantByClassePath = '/easy_school/v1/personnels/findAllEnseignantByClasse/{idClasse}';
  static readonly findByIdPath = '/easy_school/v1/personnels/findById';
  static readonly findByUneserNamePath = '/easy_school/v1/personnels/findByUsername';
  static readonly getClasseAndPersonnelByPersonnelConnectedPath = '/easy_school/v1/personnels/getClasseAndPersonnelByPersonnelConnected/{etablissementId}/{profile}';
  static readonly getSubjectByClassAndPersonnelConnectedPath = '/easy_school/v1/personnels/getSubjectByClassAndPersonnelConnected/{idClasse}/{etablissementId}/{profile}';
  static readonly imprimerListAccountPersonnelPdfPath = '/easy_school/v1/personnels/imprimerAllAccountPersonnel/{idEtablissement}';
  static readonly imprimerDocumentAdministratifPath = '/easy_school/v1/personnels/imprimerDocumentAdministratif';
  static readonly imprimerFicheCollectInfoEnseignantPath = '/easy_school/v1/personnels/imprimerFicheCollectInfoEnseignant';
  static readonly imprimerListePersonnelPath = '/easy_school/v1/personnels/imprimerListePersonnel/{idEtablissement}';
  static readonly imprimerListePersonnelExcelPath = '/easy_school/v1/personnels/imprimerListePersonnelexcell/{idEtablissement}/{langue}';
  static readonly imprimerTauxDeReussitePersonnelPath = '/easy_school/v1/personnels/imprimerTauxDeReussitePersonnel';
  static readonly listPersonnelAccountsPath = '/easy_school/v1/personnels/listPersonnelAccounts/{idEtablissement}';
  static readonly listPersonnelByMatiereIdPath = '/easy_school/v1/personnels/listPersonnelByMatiereId';
  static readonly savePath = '/easy_school/v1/personnels/save';
  static readonly savePersonnelThroughExcelLoaddingFilePath = '/easy_school/v1/personnels/savePersonnelThroughExcelLoaddingFile';
  static readonly updatePath = '/easy_school/v1/personnels/update';
  static readonly updatePersonnelThroughExcelLoaddingFilePath = '/easy_school/v1/personnels/updatePersonnelThroughExcelLoaddingFile';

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
  createFromClientResponse(body?: PersonnelBean): __Observable<__StrictHttpResponse<PersonnelBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/Client/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createFromClient(body?: PersonnelBean): __Observable<PersonnelBean> {
    return this.createFromClientResponse(body).pipe(
      __map(_r => _r.body as PersonnelBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  existsByUserNameClientResponse(body?: ExistPersonnelLoginBean): __Observable<__StrictHttpResponse<ExistPersonnelLoginBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/Client/existsByUserName`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ExistPersonnelLoginBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  existsByUserNameClient(body?: ExistPersonnelLoginBean): __Observable<ExistPersonnelLoginBean> {
    return this.existsByUserNameClientResponse(body).pipe(
      __map(_r => _r.body as ExistPersonnelLoginBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllForClientResponse(body?: PersonnelBean): __Observable<__StrictHttpResponse<PersonnelBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/Client/findAll`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  findAllForClient(body?: PersonnelBean): __Observable<PersonnelBean> {
    return this.findAllForClientResponse(body).pipe(
      __map(_r => _r.body as PersonnelBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  giveLoginToPersonnelClientResponse(body?: PersonnelLoginBean): __Observable<__StrictHttpResponse<PersonnelLoginBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/Client/giveLoginToPersonnel`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelLoginBean>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  giveLoginToPersonnelClient(body?: PersonnelLoginBean): __Observable<PersonnelLoginBean> {
    return this.giveLoginToPersonnelClientResponse(body).pipe(
      __map(_r => _r.body as PersonnelLoginBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  createAccountResponse(body?: CreateComptePersonnelDto): __Observable<__StrictHttpResponse<PersonnelListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/personnels/createAccount`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelListDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  createAccount(body?: CreateComptePersonnelDto): __Observable<PersonnelListDTO> {
    return this.createAccountResponse(body).pipe(
      __map(_r => _r.body as PersonnelListDTO)
    );
  }

  /**
   * @param userName undefined
   * @return successful operation
   */
  existsByUserNameResponse(userName: string): __Observable<__StrictHttpResponse<ExistLoginDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (userName != null) __params = __params.set('userName', userName.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/existsByUserName`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ExistLoginDto>;
      })
    );
  }
  /**
   * @param userName undefined
   * @return successful operation
   */
  existsByUserName(userName: string): __Observable<ExistLoginDto> {
    return this.existsByUserNameResponse(userName).pipe(
      __map(_r => _r.body as ExistLoginDto)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  findAllResponse(body?: PersonnelCriteria): __Observable<__StrictHttpResponse<Array<PersonnelListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/findAll`,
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
   * @param body undefined
   * @return successful operation
   */
  findAll(body?: PersonnelCriteria): __Observable<Array<PersonnelListDTO>> {
    return this.findAllResponse(body).pipe(
      __map(_r => _r.body as Array<PersonnelListDTO>)
    );
  }

  /**
   * @param params The `PersonnelsApiService.FindAllEnseignantByClasseParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `language`:
   *
   * @return successful operation
   */
  findAllEnseignantByClasseResponse(params: PersonnelsApiService.FindAllEnseignantByClasseParams): __Observable<__StrictHttpResponse<Array<PersonnelListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    if (params.language != null) __params = __params.set('language', params.language.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/findAllEnseignantByClasse/${encodeURIComponent(String(params.idClasse))}`,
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
   * @param params The `PersonnelsApiService.FindAllEnseignantByClasseParams` containing the following parameters:
   *
   * - `idClasse`:
   *
   * - `language`:
   *
   * @return successful operation
   */
  findAllEnseignantByClasse(params: PersonnelsApiService.FindAllEnseignantByClasseParams): __Observable<Array<PersonnelListDTO>> {
    return this.findAllEnseignantByClasseResponse(params).pipe(
      __map(_r => _r.body as Array<PersonnelListDTO>)
    );
  }

  /**
   * @param idPersonel undefined
   * @return successful operation
   */
  findByIdResponse(idPersonel: number): __Observable<__StrictHttpResponse<PersonnelListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (idPersonel != null) __params = __params.set('idPersonel', idPersonel.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/findById`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelListDTO>;
      })
    );
  }
  /**
   * @param idPersonel undefined
   * @return successful operation
   */
  findById(idPersonel: number): __Observable<PersonnelListDTO> {
    return this.findByIdResponse(idPersonel).pipe(
      __map(_r => _r.body as PersonnelListDTO)
    );
  }

  /**
   * @param usernamePersonnel undefined
   * @return successful operation
   */
  findByUneserNameResponse(usernamePersonnel: string): __Observable<__StrictHttpResponse<PersonnelListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (usernamePersonnel != null) __params = __params.set('usernamePersonnel', usernamePersonnel.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/findByUsername`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelListDTO>;
      })
    );
  }
  /**
   * @param usernamePersonnel undefined
   * @return successful operation
   */
  findByUneserName(usernamePersonnel: string): __Observable<PersonnelListDTO> {
    return this.findByUneserNameResponse(usernamePersonnel).pipe(
      __map(_r => _r.body as PersonnelListDTO)
    );
  }

  /**
   * @param params The `PersonnelsApiService.GetClasseAndPersonnelByPersonnelConnectedParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `etablissementId`:
   *
   * @return successful operation
   */
  getClasseAndPersonnelByPersonnelConnectedResponse(params: PersonnelsApiService.GetClasseAndPersonnelByPersonnelConnectedParams): __Observable<__StrictHttpResponse<UserClasseDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/getClasseAndPersonnelByPersonnelConnected/${encodeURIComponent(String(params.etablissementId))}/${encodeURIComponent(String(params.profile))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UserClasseDTO>;
      })
    );
  }
  /**
   * @param params The `PersonnelsApiService.GetClasseAndPersonnelByPersonnelConnectedParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `etablissementId`:
   *
   * @return successful operation
   */
  getClasseAndPersonnelByPersonnelConnected(params: PersonnelsApiService.GetClasseAndPersonnelByPersonnelConnectedParams): __Observable<UserClasseDTO> {
    return this.getClasseAndPersonnelByPersonnelConnectedResponse(params).pipe(
      __map(_r => _r.body as UserClasseDTO)
    );
  }

  /**
   * @param params The `PersonnelsApiService.GetSubjectByClassAndPersonnelConnectedParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `idClasse`:
   *
   * - `etablissementId`:
   *
   * @return successful operation
   */
  getSubjectByClassAndPersonnelConnectedResponse(params: PersonnelsApiService.GetSubjectByClassAndPersonnelConnectedParams): __Observable<__StrictHttpResponse<UserClasseDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;



    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/getSubjectByClassAndPersonnelConnected/${encodeURIComponent(String(params.idClasse))}/${encodeURIComponent(String(params.etablissementId))}/${encodeURIComponent(String(params.profile))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UserClasseDTO>;
      })
    );
  }
  /**
   * @param params The `PersonnelsApiService.GetSubjectByClassAndPersonnelConnectedParams` containing the following parameters:
   *
   * - `profile`:
   *
   * - `idClasse`:
   *
   * - `etablissementId`:
   *
   * @return successful operation
   */
  getSubjectByClassAndPersonnelConnected(params: PersonnelsApiService.GetSubjectByClassAndPersonnelConnectedParams): __Observable<UserClasseDTO> {
    return this.getSubjectByClassAndPersonnelConnectedResponse(params).pipe(
      __map(_r => _r.body as UserClasseDTO)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerListAccountPersonnelPdfResponse(idEtablissement: number): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/imprimerAllAccountPersonnel/${encodeURIComponent(String(idEtablissement))}`,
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
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerListAccountPersonnelPdf(idEtablissement: number): __Observable<ReportingPrinterBean> {
    return this.imprimerListAccountPersonnelPdfResponse(idEtablissement).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  imprimerDocumentAdministratifResponse(body?: DocumentAdministratifPersonnelDto): __Observable<__StrictHttpResponse<Array<ReportingPrinterBean>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/imprimerDocumentAdministratif`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ReportingPrinterBean>>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  imprimerDocumentAdministratif(body?: DocumentAdministratifPersonnelDto): __Observable<Array<ReportingPrinterBean>> {
    return this.imprimerDocumentAdministratifResponse(body).pipe(
      __map(_r => _r.body as Array<ReportingPrinterBean>)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerFicheCollectInfoEnseignantResponse(idEtablissement: number): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (idEtablissement != null) __params = __params.set('idEtablissement', idEtablissement.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/imprimerFicheCollectInfoEnseignant`,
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
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerFicheCollectInfoEnseignant(idEtablissement: number): __Observable<ReportingPrinterBean> {
    return this.imprimerFicheCollectInfoEnseignantResponse(idEtablissement).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerListePersonnelResponse(idEtablissement: number): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/imprimerListePersonnel/${encodeURIComponent(String(idEtablissement))}`,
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
   * @param idEtablissement undefined
   * @return successful operation
   */
  imprimerListePersonnel(idEtablissement: number): __Observable<ReportingPrinterBean> {
    return this.imprimerListePersonnelResponse(idEtablissement).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param params The `PersonnelsApiService.ImprimerListePersonnelExcelParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerListePersonnelExcelResponse(params: PersonnelsApiService.ImprimerListePersonnelExcelParams): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/imprimerListePersonnelexcell/${encodeURIComponent(String(params.idEtablissement))}/${encodeURIComponent(String(params.langue))}`,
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
   * @param params The `PersonnelsApiService.ImprimerListePersonnelExcelParams` containing the following parameters:
   *
   * - `langue`:
   *
   * - `idEtablissement`:
   *
   * @return successful operation
   */
  imprimerListePersonnelExcel(params: PersonnelsApiService.ImprimerListePersonnelExcelParams): __Observable<ReportingPrinterBean> {
    return this.imprimerListePersonnelExcelResponse(params).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  imprimerTauxDeReussitePersonnelResponse(body?: TauxDeReussitePersonnelDto): __Observable<__StrictHttpResponse<ReportingPrinterBean>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/imprimerTauxDeReussitePersonnel`,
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
   * @param body undefined
   * @return successful operation
   */
  imprimerTauxDeReussitePersonnel(body?: TauxDeReussitePersonnelDto): __Observable<ReportingPrinterBean> {
    return this.imprimerTauxDeReussitePersonnelResponse(body).pipe(
      __map(_r => _r.body as ReportingPrinterBean)
    );
  }

  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  listPersonnelAccountsResponse(idEtablissement: number): __Observable<__StrictHttpResponse<Array<PersonnelAcountDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/listPersonnelAccounts/${encodeURIComponent(String(idEtablissement))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<PersonnelAcountDto>>;
      })
    );
  }
  /**
   * @param idEtablissement undefined
   * @return successful operation
   */
  listPersonnelAccounts(idEtablissement: number): __Observable<Array<PersonnelAcountDto>> {
    return this.listPersonnelAccountsResponse(idEtablissement).pipe(
      __map(_r => _r.body as Array<PersonnelAcountDto>)
    );
  }

  /**
   * @param params The `PersonnelsApiService.ListPersonnelByMatiereIdParams` containing the following parameters:
   *
   * - `idMatiere`:
   *
   * - `idEatblisement`:
   *
   * @return successful operation
   */
  listPersonnelByMatiereIdResponse(params: PersonnelsApiService.ListPersonnelByMatiereIdParams): __Observable<__StrictHttpResponse<Array<PersonnelListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idMatiere != null) __params = __params.set('idMatiere', params.idMatiere.toString());
    if (params.idEatblisement != null) __params = __params.set('idEatblisement', params.idEatblisement.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/personnels/listPersonnelByMatiereId`,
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
   * @param params The `PersonnelsApiService.ListPersonnelByMatiereIdParams` containing the following parameters:
   *
   * - `idMatiere`:
   *
   * - `idEatblisement`:
   *
   * @return successful operation
   */
  listPersonnelByMatiereId(params: PersonnelsApiService.ListPersonnelByMatiereIdParams): __Observable<Array<PersonnelListDTO>> {
    return this.listPersonnelByMatiereIdResponse(params).pipe(
      __map(_r => _r.body as Array<PersonnelListDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  saveResponse(body?: PersonnelCreateDto): __Observable<__StrictHttpResponse<PersonnelListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/save`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelListDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  save(body?: PersonnelCreateDto): __Observable<PersonnelListDTO> {
    return this.saveResponse(body).pipe(
      __map(_r => _r.body as PersonnelListDTO)
    );
  }

  /**
   * @param body undefined
   */
  savePersonnelThroughExcelLoaddingFileResponse(body?: PersonnelSaveExcel): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/personnels/savePersonnelThroughExcelLoaddingFile`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<null>;
      })
    );
  }
  /**
   * @param body undefined
   */
  savePersonnelThroughExcelLoaddingFile(body?: PersonnelSaveExcel): __Observable<null> {
    return this.savePersonnelThroughExcelLoaddingFileResponse(body).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  updateResponse(body?: PersonnelUpdateDto): __Observable<__StrictHttpResponse<PersonnelListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/easy_school/v1/personnels/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<PersonnelListDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  update(body?: PersonnelUpdateDto): __Observable<PersonnelListDTO> {
    return this.updateResponse(body).pipe(
      __map(_r => _r.body as PersonnelListDTO)
    );
  }

  /**
   * @param body undefined
   */
  updatePersonnelThroughExcelLoaddingFileResponse(body?: PersonnelUpdateExcel): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/easy_school/v1/personnels/updatePersonnelThroughExcelLoaddingFile`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<null>;
      })
    );
  }
  /**
   * @param body undefined
   */
  updatePersonnelThroughExcelLoaddingFile(body?: PersonnelUpdateExcel): __Observable<null> {
    return this.updatePersonnelThroughExcelLoaddingFileResponse(body).pipe(
      __map(_r => _r.body as null)
    );
  }
}

module PersonnelsApiService {

  /**
   * Parameters for findAllEnseignantByClasse
   */
  export interface FindAllEnseignantByClasseParams {
    idClasse: number;
    language?: string;
  }

  /**
   * Parameters for getClasseAndPersonnelByPersonnelConnected
   */
  export interface GetClasseAndPersonnelByPersonnelConnectedParams {
    profile: string;
    etablissementId: number;
  }

  /**
   * Parameters for getSubjectByClassAndPersonnelConnected
   */
  export interface GetSubjectByClassAndPersonnelConnectedParams {
    profile: string;
    idClasse: number;
    etablissementId: number;
  }

  /**
   * Parameters for imprimerListePersonnelExcel
   */
  export interface ImprimerListePersonnelExcelParams {
    langue: string;
    idEtablissement: number;
  }

  /**
   * Parameters for listPersonnelByMatiereId
   */
  export interface ListPersonnelByMatiereIdParams {
    idMatiere: number;
    idEatblisement: number;
  }
}

export { PersonnelsApiService }
