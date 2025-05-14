/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { MatiereListDTO } from '../models/matiere-list-dto';
@Injectable({
  providedIn: 'root',
})
class DisciplinesApiService extends __BaseService {
  static readonly findAllPath = '/easy_school/v1/disciplines/findAll';
  static readonly updatePath = '/easy_school/v1/disciplines/update';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param params The `DisciplinesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `nommatiere`:
   *
   * - `nomclasse`:
   *
   * - `idNiveauEtude`:
   *
   * - `idMatiere`:
   *
   * @return successful operation
   */
  findAllResponse(params: DisciplinesApiService.FindAllParams): __Observable<__StrictHttpResponse<Array<MatiereListDTO>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    if (params.idEtablissement != null) __params = __params.set('idEtablissement', params.idEtablissement.toString());
    if (params.ordreApartirDe != null) __params = __params.set('ordreApartirDe', params.ordreApartirDe.toString());
    if (params.nommatiere != null) __params = __params.set('nommatiere', params.nommatiere.toString());
    if (params.nomclasse != null) __params = __params.set('nomclasse', params.nomclasse.toString());
    if (params.idNiveauEtude != null) __params = __params.set('idNiveauEtude', params.idNiveauEtude.toString());
    if (params.idMatiere != null) __params = __params.set('idMatiere', params.idMatiere.toString());
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/easy_school/v1/disciplines/findAll`,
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
   * @param params The `DisciplinesApiService.FindAllParams` containing the following parameters:
   *
   * - `idEtablissement`:
   *
   * - `ordreApartirDe`:
   *
   * - `nommatiere`:
   *
   * - `nomclasse`:
   *
   * - `idNiveauEtude`:
   *
   * - `idMatiere`:
   *
   * @return successful operation
   */
  findAll(params: DisciplinesApiService.FindAllParams): __Observable<Array<MatiereListDTO>> {
    return this.findAllResponse(params).pipe(
      __map(_r => _r.body as Array<MatiereListDTO>)
    );
  }

  /**
   * @param body undefined
   * @return successful operation
   */
  updateResponse(body?: MatiereListDTO): __Observable<__StrictHttpResponse<MatiereListDTO>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/easy_school/v1/disciplines/update`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<MatiereListDTO>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  update(body?: MatiereListDTO): __Observable<MatiereListDTO> {
    return this.updateResponse(body).pipe(
      __map(_r => _r.body as MatiereListDTO)
    );
  }
}

module DisciplinesApiService {

  /**
   * Parameters for findAll
   */
  export interface FindAllParams {
    idEtablissement: number;
    ordreApartirDe?: string;
    nommatiere?: string;
    nomclasse?: string;
    idNiveauEtude?: number;
    idMatiere?: number;
  }
}

export { DisciplinesApiService }
