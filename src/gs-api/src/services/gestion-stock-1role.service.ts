/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { RolesDto } from '../models/roles-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1roleService extends __BaseService {
  static readonly creerRolePath = '/gestion_stock_1/roles/creerRole';
  static readonly deleteRolePath = '/gestion_stock_1/roles/deleteRole/{id}';
  static readonly findRoleByIdPath = '/gestion_stock_1/roles/findByIdRole/{id}';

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
  creerRoleResponse(body?: RolesDto): __Observable<__StrictHttpResponse<RolesDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/roles/creerRole`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<RolesDto>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  creerRole(body?: RolesDto): __Observable<RolesDto> {
    return this.creerRoleResponse(body).pipe(
      __map(_r => _r.body as RolesDto)
    );
  }

  /**
   * @param id undefined
   */
  deleteRoleResponse(id: number): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/roles/deleteRole/${encodeURIComponent(String(id))}`,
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
  deleteRole(id: number): __Observable<null> {
    return this.deleteRoleResponse(id).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param id undefined
   * @return successful operation
   */
  findRoleByIdResponse(id: number): __Observable<__StrictHttpResponse<RolesDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/roles/findByIdRole/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<RolesDto>;
      })
    );
  }
  /**
   * @param id undefined
   * @return successful operation
   */
  findRoleById(id: number): __Observable<RolesDto> {
    return this.findRoleByIdResponse(id).pipe(
      __map(_r => _r.body as RolesDto)
    );
  }
}

module GestionStock1roleService {
}

export { GestionStock1roleService }
