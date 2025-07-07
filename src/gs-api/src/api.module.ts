/* tslint:disable */
import { NgModule, ModuleWithProviders } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { ApiConfiguration, ApiConfigurationInterface } from './api-configuration';

import { ApiService } from './services/api.service';
import { GestionStock1authService } from './services/gestion-stock-1auth.service';
import { GestionStock1categorieService } from './services/gestion-stock-1categorie.service';
import { GestionStock1clientService } from './services/gestion-stock-1client.service';
import { GestionStock1utilisateurService } from './services/gestion-stock-1utilisateur.service';
import { GestionStock1fourisseurService } from './services/gestion-stock-1fourisseur.service';
import { GestionStock1marqueService } from './services/gestion-stock-1marque.service';
import { GestionStock1produitService } from './services/gestion-stock-1produit.service';
import { GestionStock1receptionService } from './services/gestion-stock-1reception.service';
import { GestionStock1roleService } from './services/gestion-stock-1role.service';
import { GestionStock1stockageService } from './services/gestion-stock-1stockage.service';
import { GestionStock1venteService } from './services/gestion-stock-1vente.service';
import { GestionStock1commandeClientService } from './services/gestion-stock-1commande-client.service';

/**
 * Provider for all Api services, plus ApiConfiguration
 */
@NgModule({
  imports: [
    HttpClientModule
  ],
  exports: [
    HttpClientModule
  ],
  declarations: [],
  providers: [
    ApiConfiguration,
    ApiService,
    GestionStock1authService,
    GestionStock1categorieService,
    GestionStock1clientService,
    GestionStock1utilisateurService,
    GestionStock1fourisseurService,
    GestionStock1marqueService,
    GestionStock1produitService,
    GestionStock1receptionService,
    GestionStock1roleService,
    GestionStock1stockageService,
    GestionStock1venteService,
    GestionStock1commandeClientService
  ],
})
export class ApiModule {
  static forRoot(customParams: ApiConfigurationInterface): ModuleWithProviders<ApiModule> {
    return {
      ngModule: ApiModule,
      providers: [
        {
          provide: ApiConfiguration,
          useValue: {rootUrl: customParams.rootUrl}
        }
      ]
    }
  }
}
