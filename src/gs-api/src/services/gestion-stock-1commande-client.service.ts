/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { CmdClientDto } from '../models/cmd-client-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1commandeClientService extends __BaseService {
  static readonly creerPath = 'commandeClients/createCommandeClient';
  static readonly deleteProdPath = 'commandeClients/deleteCommandeClient/{idCmd}/{idProd}';
  static readonly deleteCmdPath = 'commandeClients/deleteCommandeClient/{id}';
  static readonly obtenirIdPath = 'commandeClients/getbyid';
  static readonly CmdClientListPath = 'commandeClients/listeCommandeClient';
  static readonly findByStatusCmdPath = 'commandeClients/statusCommandeClient';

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
  creerResponse(body?: CmdClientDto): __Observable<__StrictHttpResponse<CmdClientDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `commandeClients/createCommandeClient`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CmdClientDto>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  creer(body?: CmdClientDto): __Observable<CmdClientDto> {
    return this.creerResponse(body).pipe(
      __map(_r => _r.body as CmdClientDto)
    );
  }

  /**
   * @param params The `GestionStock1commandeClientService.DeleteProdParams` containing the following parameters:
   *
   * - `idProd`:
   *
   * - `idCmd`:
   *
   * @return successful operation
   */
  deleteProdResponse(params: GestionStock1commandeClientService.DeleteProdParams): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;


    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `commandeClients/deleteCommandeClient/${encodeURIComponent(String(params.idCmd))}/${encodeURIComponent(String(params.idProd))}`,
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
   * @param params The `GestionStock1commandeClientService.DeleteProdParams` containing the following parameters:
   *
   * - `idProd`:
   *
   * - `idCmd`:
   *
   * @return successful operation
   */
  deleteProd(params: GestionStock1commandeClientService.DeleteProdParams): __Observable<string> {
    return this.deleteProdResponse(params).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @param id undefined
   */
  deleteCmdResponse(id: number): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `commandeClients/deleteCommandeClient/${encodeURIComponent(String(id))}`,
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
   * @param id undefined
   */
  deleteCmd(id: number): __Observable<null> {
    return this.deleteCmdResponse(id).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param id undefined
   * @return successful operation
   */
  obtenirIdResponse(id: number): __Observable<__StrictHttpResponse<CmdClientDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `commandeClients/getbyid`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CmdClientDto>;
      })
    );
  }
  /**
   * @param id undefined
   * @return successful operation
   */
  obtenirId(id: number): __Observable<CmdClientDto> {
    return this.obtenirIdResponse(id).pipe(
      __map(_r => _r.body as CmdClientDto)
    );
  }

  /**
   * @return successful operation
   */
  CmdClientListResponse(): __Observable<__StrictHttpResponse<Array<CmdClientDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `commandeClients/listeCommandeClient`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<CmdClientDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  CmdClientList(): __Observable<Array<CmdClientDto>> {
    return this.CmdClientListResponse().pipe(
      __map(_r => _r.body as Array<CmdClientDto>)
    );
  }

  /**
   * @return successful operation
   */
  findByStatusCmdResponse(): __Observable<__StrictHttpResponse<CmdClientDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `commandeClients/statusCommandeClient`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CmdClientDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findByStatusCmd(): __Observable<CmdClientDto> {
    return this.findByStatusCmdResponse().pipe(
      __map(_r => _r.body as CmdClientDto)
    );
  }
}

module GestionStock1commandeClientService {

  /**
   * Parameters for deleteProd
   */
  export interface DeleteProdParams {
    idProd: number;
    idCmd: number;
  }
}

export { GestionStock1commandeClientService }
