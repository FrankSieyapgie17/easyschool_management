import {Routes} from '@angular/router';

export const componentsRoutes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard-routes').then(m => m.dashboardRoute)
  },
  {
    path: 'vente',
    loadChildren: () => import('./vente-produits/vente-produits-routes').then(m => m.venteProduitRoutes)
  },
  {
    path:'stock',
    loadChildren: () => import('./stocks/stock-routes').then(m => m.stockRoute)
  },
  {
    path: 'fournisseur',
    loadChildren: () => import('./fournisseurs/fournisseurs-routes').then(m => m.fournissseurRoute)
  },
  {
    path: 'client',
    loadChildren: () => import('./clients/client-routes').then(m => m.clientRoutes)
  },
  {
    path: 'other',
    loadChildren: ()=> import('./auhtenticationPage/oderRoute').then(m=> m.oderRoute)
  },
  {
    path: 'rh',
    loadChildren: ()=> import('./ressource-humaine/res-humaine-route').then(m=>m.resHumaineRoute)
  }


];
