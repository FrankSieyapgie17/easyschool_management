/* tslint:disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpResponse, HttpHeaders } from '@angular/common/http';
import { BaseService as __BaseService } from '../base-service';
import { ApiConfiguration as __Configuration } from '../api-configuration';
import { StrictHttpResponse as __StrictHttpResponse } from '../strict-http-response';
import { Observable as __Observable } from 'rxjs';
import { map as __map, filter as __filter } from 'rxjs/operators';

import { AuthentificationResponse } from '../models/authentification-response';
import { AuthentificationRequest } from '../models/authentification-request';
import { CategorieDto } from '../models/categorie-dto';
import { ClientDto } from '../models/client-dto';
import { FournisseurDto } from '../models/fournisseur-dto';
import { UtilisateurDto } from '../models/utilisateur-dto';
import { ProduitsDto } from '../models/produits-dto';
import { VenteDto } from '../models/vente-dto';
import { ReceptionDto } from '../models/reception-dto';
import { RolesDto } from '../models/roles-dto';
import { StockageDto } from '../models/stockage-dto';
import { LigneVenteDto } from '../models/ligne-vente-dto';
import { CmdClientDto } from '../models/cmd-client-dto';
@Injectable({
  providedIn: 'root',
})
class ApiService extends __BaseService {
  static readonly authenticationByLoginAndPasswordPath = '/gestion_stock_1/auth/loginEtpassword';
  static readonly logoutPath = '/gestion_stock_1/auth/logout';
  static readonly createCategoriePath = '/gestion_stock_1/categorie/createCategorie';
  static readonly findByIdCategoriePath = '/gestion_stock_1/categorie/getIdCategorie/{id}';
  static readonly findAllCategoriePath = '/gestion_stock_1/categorie/listeCategorie';
  static readonly findByNomClientCategoriePath = '/gestion_stock_1/categorie/nameCategorie';
  static readonly creerClientPath = '/gestion_stock_1/clients/creerClient';
  static readonly findByEmailClientPath = '/gestion_stock_1/clients/getEamilClient/{email}';
  static readonly updateClientPath = '/gestion_stock_1/clients/updateClient';
  static readonly creerFournisseurPath = '/gestion_stock_1/fournisseurs/createFourisseur';
  static readonly deleteFournisseurPath = '/gestion_stock_1/fournisseurs/deleteFourisseur/{id}';
  static readonly findByEmailFournisseurPath = '/gestion_stock_1/fournisseurs/getEmailFourisseur/{email}';
  static readonly obtenirIdFournisseurPath = '/gestion_stock_1/fournisseurs/getIdFourisseur/{id}';
  static readonly findByNomFournisseurPath = '/gestion_stock_1/fournisseurs/getNomFourisseur/{nom}';
  static readonly utilisateurListPath = '/gestion_stock_1/listeUtilisateur';
  static readonly findProduitByMarquePath = '/gestion_stock_1/produits/findProduitByMarque';
  static readonly findProduitByIdPath = '/gestion_stock_1/produits/lireProduit/{id}';
  static readonly findProduitByCategoriePath = '/gestion_stock_1/produits/listeProduitsByCat/{idCat}';
  static readonly historiqueVentePath = '/gestion_stock_1/produits/listeVenteProduit/{idProd}';
  static readonly updateProduitPath = '/gestion_stock_1/produits/updateProduit';
  static readonly creerReceptionPath = '/gestion_stock_1/receptions/create';
  static readonly getByIdReceptionPath = '/gestion_stock_1/receptions/get/{id}';
  static readonly rolesListPath = '/gestion_stock_1/roles/listeRole';
  static readonly addCorrectionPath = '/gestion_stock_1/stockages/addCorrection';
  static readonly addStockPath = '/gestion_stock_1/stockages/addStock';
  static readonly removeStockPath = '/gestion_stock_1/stockages/removeStock';
  static readonly stockProduitPath = '/gestion_stock_1/stockages/stockproduit/{idProd}';
  static readonly movCorrectionPath = '/gestion_stock_1/stockagesmovCorrection';
  static readonly findByLoginPath = '/gestion_stock_1/utilisateur/findByLoginUtilisateur/{login}';
  static readonly findByIdUserPath = '/gestion_stock_1/utilisateur/getIdUtilisateur/{id}';
  static readonly resetPasswordPath = '/gestion_stock_1/utilisateur/resetPasswordUtilisateur/{login}';
  static readonly updateUserPath = '/gestion_stock_1/utilisateur/updateUtilisateur';
  static readonly findAllLigneVenteByVentePath = '/gestion_stock_1/ventes/all/ligneVente/{idVente}';
  static readonly creerVentePath = '/gestion_stock_1/ventes/createVente';
  static readonly deleteProduitVentePath = '/gestion_stock_1/ventes/delProduitVente/{idVente}/{idLigVente}';
  static readonly obtenirIdVentePath = '/gestion_stock_1/ventes/getIdVente/{id}';
  static readonly findAllByStatutVentePath = '/gestion_stock_1/ventes/getStatutVente/{statutVente}';
  static readonly venteListPath = '/gestion_stock_1/ventes/list';
  static readonly modifierClientVentePath = '/gestion_stock_1/ventes/update/clientVente/{idVente}/{idClient}';
  static readonly updateStatusVentePath = '/gestion_stock_1/ventes/update/statusVente/{idVente}/{statutVente}';
  static readonly modifierClientPath = 'commandeClients/updateClientCommandeClient/{idCmd}/{idClient}';
  static readonly modifierProduitPath = 'commandeClients/updateProduitCommandeClient/{idCmd}/{idProd}';
  static readonly modifierQuantiteCmdPath = 'commandeClients/updateQuantiteCommandeClient/{idCmd}/{quantite}';
  static readonly modidifierStatusCmdPath = 'commandeClients/updateStatusCommandeClient/{idCmd}/{statusCmd}';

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
  authenticationByLoginAndPasswordResponse(body?: AuthentificationRequest): __Observable<__StrictHttpResponse<AuthentificationResponse>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    __body = body;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/auth/loginEtpassword`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<AuthentificationResponse>;
      })
    );
  }
  /**
   * @param body undefined
   * @return successful operation
   */
  authenticationByLoginAndPassword(body?: AuthentificationRequest): __Observable<AuthentificationResponse> {
    return this.authenticationByLoginAndPasswordResponse(body).pipe(
      __map(_r => _r.body as AuthentificationResponse)
    );
  }
  logoutResponse(): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/auth/logout`,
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
  }  logout(): __Observable<null> {
    return this.logoutResponse().pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @return successful operation
   */
  createCategorieResponse(): __Observable<__StrictHttpResponse<CategorieDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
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
  /**
   * @return successful operation
   */
  createCategorie(): __Observable<CategorieDto> {
    return this.createCategorieResponse().pipe(
      __map(_r => _r.body as CategorieDto)
    );
  }

  /**
   * @return successful operation
   */
  findByIdCategorieResponse(): __Observable<__StrictHttpResponse<CategorieDto>> {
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
  /**
   * @return successful operation
   */
  findByIdCategorie(): __Observable<CategorieDto> {
    return this.findByIdCategorieResponse().pipe(
      __map(_r => _r.body as CategorieDto)
    );
  }

  /**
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
  /**
   * @return successful operation
   */
  findAllCategorie(): __Observable<Array<CategorieDto>> {
    return this.findAllCategorieResponse().pipe(
      __map(_r => _r.body as Array<CategorieDto>)
    );
  }

  /**
   * @return successful operation
   */
  findByNomClientCategorieResponse(): __Observable<__StrictHttpResponse<CategorieDto>> {
    let __params = this.newParams();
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
        return _r as __StrictHttpResponse<CategorieDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findByNomClientCategorie(): __Observable<CategorieDto> {
    return this.findByNomClientCategorieResponse().pipe(
      __map(_r => _r.body as CategorieDto)
    );
  }

  /**
   * @return successful operation
   */
  creerClientResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/clients/creerClient`,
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
   * @return successful operation
   */
  creerClient(): __Observable<string> {
    return this.creerClientResponse().pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @return successful operation
   */
  findByEmailClientResponse(): __Observable<__StrictHttpResponse<ClientDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/clients/getEamilClient/${encodeURIComponent(String(email))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ClientDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findByEmailClient(): __Observable<ClientDto> {
    return this.findByEmailClientResponse().pipe(
      __map(_r => _r.body as ClientDto)
    );
  }

  /**
   * @return successful operation
   */
  updateClientResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/gestion_stock_1/clients/updateClient`,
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
   * @return successful operation
   */
  updateClient(): __Observable<string> {
    return this.updateClientResponse().pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @return successful operation
   */
  creerFournisseurResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/fournisseurs/createFourisseur`,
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
   * @return successful operation
   */
  creerFournisseur(): __Observable<string> {
    return this.creerFournisseurResponse().pipe(
      __map(_r => _r.body as string)
    );
  }
  deleteFournisseurResponse(): __Observable<__StrictHttpResponse<null>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'DELETE',
      this.rootUrl + `/gestion_stock_1/fournisseurs/deleteFourisseur/${encodeURIComponent(String(id))}`,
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
  }  deleteFournisseur(): __Observable<null> {
    return this.deleteFournisseurResponse().pipe(
      __map(_r => _r.body as null)
    );
  }

  /**
   * @return successful operation
   */
  findByEmailFournisseurResponse(): __Observable<__StrictHttpResponse<FournisseurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/fournisseurs/getEmailFourisseur/${encodeURIComponent(String(email))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<FournisseurDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findByEmailFournisseur(): __Observable<FournisseurDto> {
    return this.findByEmailFournisseurResponse().pipe(
      __map(_r => _r.body as FournisseurDto)
    );
  }

  /**
   * @return successful operation
   */
  obtenirIdFournisseurResponse(): __Observable<__StrictHttpResponse<FournisseurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/fournisseurs/getIdFourisseur/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<FournisseurDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  obtenirIdFournisseur(): __Observable<FournisseurDto> {
    return this.obtenirIdFournisseurResponse().pipe(
      __map(_r => _r.body as FournisseurDto)
    );
  }

  /**
   * @return successful operation
   */
  findByNomFournisseurResponse(): __Observable<__StrictHttpResponse<FournisseurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/fournisseurs/getNomFourisseur/${encodeURIComponent(String(nom))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<FournisseurDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findByNomFournisseur(): __Observable<FournisseurDto> {
    return this.findByNomFournisseurResponse().pipe(
      __map(_r => _r.body as FournisseurDto)
    );
  }

  /**
   * @return successful operation
   */
  utilisateurListResponse(): __Observable<__StrictHttpResponse<Array<UtilisateurDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/listeUtilisateur`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<UtilisateurDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  utilisateurList(): __Observable<Array<UtilisateurDto>> {
    return this.utilisateurListResponse().pipe(
      __map(_r => _r.body as Array<UtilisateurDto>)
    );
  }

  /**
   * @return successful operation
   */
  findProduitByMarqueResponse(): __Observable<__StrictHttpResponse<Array<ProduitsDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/produits/findProduitByMarque`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ProduitsDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findProduitByMarque(): __Observable<Array<ProduitsDto>> {
    return this.findProduitByMarqueResponse().pipe(
      __map(_r => _r.body as Array<ProduitsDto>)
    );
  }

  /**
   * @return successful operation
   */
  findProduitByIdResponse(): __Observable<__StrictHttpResponse<ProduitsDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/produits/lireProduit/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ProduitsDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findProduitById(): __Observable<ProduitsDto> {
    return this.findProduitByIdResponse().pipe(
      __map(_r => _r.body as ProduitsDto)
    );
  }

  /**
   * @return successful operation
   */
  findProduitByCategorieResponse(): __Observable<__StrictHttpResponse<Array<ProduitsDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/produits/listeProduitsByCat/${encodeURIComponent(String(idCat))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<ProduitsDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findProduitByCategorie(): __Observable<Array<ProduitsDto>> {
    return this.findProduitByCategorieResponse().pipe(
      __map(_r => _r.body as Array<ProduitsDto>)
    );
  }

  /**
   * @return successful operation
   */
  historiqueVenteResponse(): __Observable<__StrictHttpResponse<Array<VenteDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/produits/listeVenteProduit/${encodeURIComponent(String(idProd))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<VenteDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  historiqueVente(): __Observable<Array<VenteDto>> {
    return this.historiqueVenteResponse().pipe(
      __map(_r => _r.body as Array<VenteDto>)
    );
  }

  /**
   * @return successful operation
   */
  updateProduitResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PUT',
      this.rootUrl + `/gestion_stock_1/produits/updateProduit`,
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
   * @return successful operation
   */
  updateProduit(): __Observable<string> {
    return this.updateProduitResponse().pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @return successful operation
   */
  creerReceptionResponse(): __Observable<__StrictHttpResponse<ReceptionDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/receptions/create`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReceptionDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  creerReception(): __Observable<ReceptionDto> {
    return this.creerReceptionResponse().pipe(
      __map(_r => _r.body as ReceptionDto)
    );
  }

  /**
   * @return successful operation
   */
  getByIdReceptionResponse(): __Observable<__StrictHttpResponse<ReceptionDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/receptions/get/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<ReceptionDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  getByIdReception(): __Observable<ReceptionDto> {
    return this.getByIdReceptionResponse().pipe(
      __map(_r => _r.body as ReceptionDto)
    );
  }

  /**
   * @return successful operation
   */
  rolesListResponse(): __Observable<__StrictHttpResponse<Array<RolesDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/roles/listeRole`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<RolesDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  rolesList(): __Observable<Array<RolesDto>> {
    return this.rolesListResponse().pipe(
      __map(_r => _r.body as Array<RolesDto>)
    );
  }

  /**
   * @return successful operation
   */
  addCorrectionResponse(): __Observable<__StrictHttpResponse<StockageDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/stockages/addCorrection`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<StockageDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  addCorrection(): __Observable<StockageDto> {
    return this.addCorrectionResponse().pipe(
      __map(_r => _r.body as StockageDto)
    );
  }

  /**
   * @return successful operation
   */
  addStockResponse(): __Observable<__StrictHttpResponse<StockageDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/stockages/addStock`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<StockageDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  addStock(): __Observable<StockageDto> {
    return this.addStockResponse().pipe(
      __map(_r => _r.body as StockageDto)
    );
  }

  /**
   * @return successful operation
   */
  removeStockResponse(): __Observable<__StrictHttpResponse<StockageDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/stockages/removeStock`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<StockageDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  removeStock(): __Observable<StockageDto> {
    return this.removeStockResponse().pipe(
      __map(_r => _r.body as StockageDto)
    );
  }

  /**
   * @return successful operation
   */
  stockProduitResponse(): __Observable<__StrictHttpResponse<number>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/stockages/stockproduit/${encodeURIComponent(String(idProd))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'text'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return (_r as HttpResponse<any>).clone({ body: parseFloat((_r as HttpResponse<any>).body as string) }) as __StrictHttpResponse<number>
      })
    );
  }
  /**
   * @return successful operation
   */
  stockProduit(): __Observable<number> {
    return this.stockProduitResponse().pipe(
      __map(_r => _r.body as number)
    );
  }

  /**
   * @return successful operation
   */
  movCorrectionResponse(): __Observable<__StrictHttpResponse<StockageDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/stockagesmovCorrection`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<StockageDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  movCorrection(): __Observable<StockageDto> {
    return this.movCorrectionResponse().pipe(
      __map(_r => _r.body as StockageDto)
    );
  }

  /**
   * @return successful operation
   */
  findByLoginResponse(): __Observable<__StrictHttpResponse<UtilisateurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/utilisateur/findByLoginUtilisateur/${encodeURIComponent(String(login))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findByLogin(): __Observable<UtilisateurDto> {
    return this.findByLoginResponse().pipe(
      __map(_r => _r.body as UtilisateurDto)
    );
  }

  /**
   * @return successful operation
   */
  findByIdUserResponse(): __Observable<__StrictHttpResponse<UtilisateurDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/utilisateur/getIdUtilisateur/${encodeURIComponent(String(id))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<UtilisateurDto>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findByIdUser(): __Observable<UtilisateurDto> {
    return this.findByIdUserResponse().pipe(
      __map(_r => _r.body as UtilisateurDto)
    );
  }

  /**
   * @return successful operation
   */
  resetPasswordResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/utilisateur/resetPasswordUtilisateur/${encodeURIComponent(String(login))}`,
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
   * @return successful operation
   */
  resetPassword(): __Observable<string> {
    return this.resetPasswordResponse().pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @return successful operation
   */
  updateUserResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/utilisateur/updateUtilisateur`,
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
   * @return successful operation
   */
  updateUser(): __Observable<string> {
    return this.updateUserResponse().pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @return successful operation
   */
  findAllLigneVenteByVenteResponse(): __Observable<__StrictHttpResponse<Array<LigneVenteDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/ventes/all/ligneVente/${encodeURIComponent(String(idVente))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<LigneVenteDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findAllLigneVenteByVente(): __Observable<Array<LigneVenteDto>> {
    return this.findAllLigneVenteByVenteResponse().pipe(
      __map(_r => _r.body as Array<LigneVenteDto>)
    );
  }

  /**
   * @return successful operation
   */
  creerVenteResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'POST',
      this.rootUrl + `/gestion_stock_1/ventes/createVente`,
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
   * @return successful operation
   */
  creerVente(): __Observable<string> {
    return this.creerVenteResponse().pipe(
      __map(_r => _r.body as string)
    );
  }

  /**
   * @return successful operation
   */
  deleteProduitVenteResponse(): __Observable<__StrictHttpResponse<VenteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/ventes/delProduitVente/${encodeURIComponent(String(idVente))}/${encodeURIComponent(String(idLigVente))}`,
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
   * @return successful operation
   */
  deleteProduitVente(): __Observable<VenteDto> {
    return this.deleteProduitVenteResponse().pipe(
      __map(_r => _r.body as VenteDto)
    );
  }

  /**
   * @return successful operation
   */
  obtenirIdVenteResponse(): __Observable<__StrictHttpResponse<VenteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/ventes/getIdVente/${encodeURIComponent(String(id))}`,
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
   * @return successful operation
   */
  obtenirIdVente(): __Observable<VenteDto> {
    return this.obtenirIdVenteResponse().pipe(
      __map(_r => _r.body as VenteDto)
    );
  }

  /**
   * @return successful operation
   */
  findAllByStatutVenteResponse(): __Observable<__StrictHttpResponse<Array<VenteDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/ventes/getStatutVente/${encodeURIComponent(String(statutVente))}`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<VenteDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  findAllByStatutVente(): __Observable<Array<VenteDto>> {
    return this.findAllByStatutVenteResponse().pipe(
      __map(_r => _r.body as Array<VenteDto>)
    );
  }

  /**
   * @return successful operation
   */
  venteListResponse(): __Observable<__StrictHttpResponse<Array<VenteDto>>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'GET',
      this.rootUrl + `/gestion_stock_1/ventes/list`,
      __body,
      {
        headers: __headers,
        params: __params,
        responseType: 'json'
      });

    return this.http.request<any>(req).pipe(
      __filter(_r => _r instanceof HttpResponse),
      __map((_r) => {
        return _r as __StrictHttpResponse<Array<VenteDto>>;
      })
    );
  }
  /**
   * @return successful operation
   */
  venteList(): __Observable<Array<VenteDto>> {
    return this.venteListResponse().pipe(
      __map(_r => _r.body as Array<VenteDto>)
    );
  }

  /**
   * @return successful operation
   */
  modifierClientVenteResponse(): __Observable<__StrictHttpResponse<VenteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/ventes/update/clientVente/${encodeURIComponent(String(idVente))}/${encodeURIComponent(String(idClient))}`,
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
   * @return successful operation
   */
  modifierClientVente(): __Observable<VenteDto> {
    return this.modifierClientVenteResponse().pipe(
      __map(_r => _r.body as VenteDto)
    );
  }

  /**
   * @return successful operation
   */
  updateStatusVenteResponse(): __Observable<__StrictHttpResponse<VenteDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `/gestion_stock_1/ventes/update/statusVente/${encodeURIComponent(String(idVente))}/${encodeURIComponent(String(statutVente))}`,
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
   * @return successful operation
   */
  updateStatusVente(): __Observable<VenteDto> {
    return this.updateStatusVenteResponse().pipe(
      __map(_r => _r.body as VenteDto)
    );
  }

  /**
   * @return successful operation
   */
  modifierClientResponse(): __Observable<__StrictHttpResponse<CmdClientDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `commandeClients/updateClientCommandeClient/${encodeURIComponent(String(idCmd))}/${encodeURIComponent(String(idClient))}`,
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
  modifierClient(): __Observable<CmdClientDto> {
    return this.modifierClientResponse().pipe(
      __map(_r => _r.body as CmdClientDto)
    );
  }

  /**
   * @return successful operation
   */
  modifierProduitResponse(): __Observable<__StrictHttpResponse<CmdClientDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `commandeClients/updateProduitCommandeClient/${encodeURIComponent(String(idCmd))}/${encodeURIComponent(String(idProd))}`,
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
  modifierProduit(): __Observable<CmdClientDto> {
    return this.modifierProduitResponse().pipe(
      __map(_r => _r.body as CmdClientDto)
    );
  }

  /**
   * @return successful operation
   */
  modifierQuantiteCmdResponse(): __Observable<__StrictHttpResponse<CmdClientDto>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `commandeClients/updateQuantiteCommandeClient/${encodeURIComponent(String(idCmd))}/${encodeURIComponent(String(quantite))}`,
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
  modifierQuantiteCmd(): __Observable<CmdClientDto> {
    return this.modifierQuantiteCmdResponse().pipe(
      __map(_r => _r.body as CmdClientDto)
    );
  }

  /**
   * @return successful operation
   */
  modidifierStatusCmdResponse(): __Observable<__StrictHttpResponse<string>> {
    let __params = this.newParams();
    let __headers = new HttpHeaders();
    let __body: any = null;
    let req = new HttpRequest<any>(
      'PATCH',
      this.rootUrl + `commandeClients/updateStatusCommandeClient/${encodeURIComponent(String(idCmd))}/${encodeURIComponent(String(statusCmd))}`,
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
   * @return successful operation
   */
  modidifierStatusCmd(): __Observable<string> {
    return this.modidifierStatusCmdResponse().pipe(
      __map(_r => _r.body as string)
    );
  }
}

module ApiService {
}

export { ApiService }
