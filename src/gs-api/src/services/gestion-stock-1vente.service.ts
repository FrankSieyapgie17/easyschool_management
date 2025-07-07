/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { VenteDto } from '../models/vente-dto';
@Injectable({
  providedIn: 'root',
})
class GestionStock1venteService extends __BaseService {
  static readonly deletePath = '/gestion_stock_1/ventes/deleteVente/{id}';
  static readonly findByDateVentePath = '/gestion_stock_1/ventes/getDateVente/{date}';
  static readonly modifierProduitPath = '/gestion_stock_1/ventes/update/produitVente/{idVente}/{idLigVente}/{idProd}';
  static readonly updateQteVentePath = '/gestion_stock_1/ventes/update/quantiteVente/{idVente}/{idLigVente}/{quantite}';

  constructor(
    config: __Configuration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * @param id undefined
   */
  deleteResponse(id: number): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/ventes/deleteVente/${encodeURIComponent(String(id))}`,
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
  delete(id: number): __Observable<null> {
    return this.deleteResponse(id).pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @param date undefined
   * @return successful operation
   */
  findByDateVenteResponse(date: string): __Observable<__StrictHttpResponse<VenteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;

    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/ventes/getDateVente/${encodeURIComponent(String(date))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<VenteDto>;
      })
    );
  }
  /**
   * @param date undefined
   * @return successful operation
   */
  findByDateVente(date: string): __Observable<VenteDto> {
    return this.findByDateVenteResponse(date).pipe(
      __map(_r => _r.body as VenteDto)
    );
  }

  /**
   * @param params The `GestionStock1venteService.ModifierProduitParams` containing the following parameters:
   *
   * - `idVente`:
   *
   * - `idProd`:
   *
   * - `idLigVente`:
   *
   * @return successful operation
   */
  modifierProduitResponse(params: GestionStock1venteService.ModifierProduitParams): __Observable<__StrictHttpResponse<VenteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;



    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/ventes/update/produitVente/${encodeURIComponent(String(params.idVente))}/${encodeURIComponent(String(params.idLigVente))}/${encodeURIComponent(String(params.idProd))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<VenteDto>;
      })
    );
  }
  /**
   * @param params The `GestionStock1venteService.ModifierProduitParams` containing the following parameters:
   *
   * - `idVente`:
   *
   * - `idProd`:
   *
   * - `idLigVente`:
   *
   * @return successful operation
   */
  modifierProduit(params: GestionStock1venteService.ModifierProduitParams): __Observable<VenteDto> {
    return this.modifierProduitResponse(params).pipe(
      __map(_r => _r.body as VenteDto)
    );
  }

  /**
   * @param params The `GestionStock1venteService.UpdateQteVenteParams` containing the following parameters:
   *
   * - `quantite`:
   *
   * - `idVente`:
   *
   * - `idLigVente`:
   *
   * @return successful operation
   */
  updateQteVenteResponse(params: GestionStock1venteService.UpdateQteVenteParams): __Observable<__StrictHttpResponse<VenteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;



    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/ventes/update/quantiteVente/${encodeURIComponent(String(params.idVente))}/${encodeURIComponent(String(params.idLigVente))}/${encodeURIComponent(String(params.quantite))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<VenteDto>;
      })
    );
  }
  /**
   * @param params The `GestionStock1venteService.UpdateQteVenteParams` containing the following parameters:
   *
   * - `quantite`:
   *
   * - `idVente`:
   *
   * - `idLigVente`:
   *
   * @return successful operation
   */
  updateQteVente(params: GestionStock1venteService.UpdateQteVenteParams): __Observable<VenteDto> {
    return this.updateQteVenteResponse(params).pipe(
      __map(_r => _r.body as VenteDto)
    );
  }
}

module GestionStock1venteService {

  /**
   * Parameters for modifierProduit
   */
  export interface ModifierProduitParams {
    idVente: number;
    idProd: number;
    idLigVente: number;
  }

  /**
   * Parameters for updateQteVente
   */
  export interface UpdateQteVenteParams {
    quantite: number;
    idVente: number;
    idLigVente: number;
  }


}

export { GestionStock1venteService }
