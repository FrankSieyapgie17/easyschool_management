/* tslint:disable */
// Complete GestionStock1categorieService with all missing methods
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { CategorieDto } from '../models/categorie-dto';

@Injectable({
  providedIn: 'root',
})
export class GestionStock1categorieService extends __BaseService {
  static readonly findAllCategoriePath = '/gestion_stock_1/categorie/listeCategorie';
  static readonly createCategoriePath = '/gestion_stock_1/categorie/createCategorie';
  static readonly updateCategoriePath = '/gestion_stock_1/categorie/updateCategorie';
  static readonly findByNomClientCategoriePath = '/gestion_stock_1/categorie/nameCategorie';
  static readonly findByIdCategoriePath = '/gestion_stock_1/categorie/getIdCategorie/{id}';
  static readonly deleteCategoriePath = '/gestion_stock_1/categorie/deleteCategorie/{id}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Get all categories
   * @return successful operation
   */
  findAllCategorieResponse(): __Observable<__StrictHttpResponse<Array<CategorieDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/categorie/listeCategorie`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<CategorieDto>>;
      })
    );
  }

  findAllCategorie(): __Observable<Array<CategorieDto>> {
    return this.findAllCategorieResponse().pipe(
      __map(_r => _r.body as Array<CategorieDto>)
    );
  }

  /**
   * Create a new category
   * @param body Category data
   * @return successful operation
   */
  createCategorieResponse(body?: CategorieDto): __Observable<__StrictHttpResponse<CategorieDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;

    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/categorie/createCategorie`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CategorieDto>;
      })
    );
  }

  createCategorie(body?: CategorieDto): __Observable<CategorieDto> {
    return this.createCategorieResponse(body).pipe(
      __map(_r => _r.body as CategorieDto)
    );
  }

  /**
   * Update category
   * @param body Category data
   * @return successful operation
   */
  updateCategorieResponse(body?: CategorieDto): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;

    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/gestion_stock_1/categorie/updateCategorie`,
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

  updateCategorie(body?: CategorieDto): __Observable<string> {
    return this.updateCategorieResponse(body).pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * Find category by name
   * @param nom Category name
   * @return successful operation
   */
  findByNomClientCategorieResponse(nom: string): __Observable<__StrictHttpResponse<Array<CategorieDto>>> {
    let __params = this.newParams();
    __params = __params.set('nom', nom);
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/categorie/nameCategorie`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<CategorieDto>>;
      })
    );
  }

  findByNomClientCategorie(nom: string): __Observable<Array<CategorieDto>> {
    return this.findByNomClientCategorieResponse(nom).pipe(
      __map(_r => _r.body as Array<CategorieDto>)
    );
  }

  /**
   * Find category by ID
   * @param id Category ID
   * @return successful operation
   */
  findByIdCategorieResponse(id: number): __Observable<__StrictHttpResponse<CategorieDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/categorie/getIdCategorie/${encodeURIComponent(String(id))}`,
    __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<CategorieDto>;
      })
    );
  }

  findByIdCategorie(id: number): __Observable<CategorieDto> {
    return this.findByIdCategorieResponse(id).pipe(
      __map(_r => _r.body as CategorieDto)
    );
  }

  /**
   * Delete category
   * @param id Category ID
   */
  deleteCategorieResponse(id: number): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/categorie/deleteCategorie/${encodeURIComponent(String(id))}`,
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

  deleteCategorie(id: number): __Observable<null> {
    return this.deleteCategorieResponse(id).pipe(
      __map(_r => _r.body as null)
    );
  }
}
