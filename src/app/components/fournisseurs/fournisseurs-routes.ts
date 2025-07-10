
import {Routes} from "@angular/router";

export const fournissseurRoute : Routes = [
  {
    path: 'new',
    loadComponent: () => import('./ajout-fournisseur/ajout-fournisseur.component').then(m => m.AjoutFournisseurComponent)
  },
  {
    path: 'liste',
    loadComponent: () => import('./liste-fournisseur/liste-fournisseur.component').then(m => m.ListeFournisseurComponent)
  },
  {
    path: 'livraison',
    loadComponent: () => import('./reception/reception.component').then(m => m.ReceptionComponent)
  },
  {
    path: 'rapports',
    loadComponent: () => import('./rapport-fournisseur/rapport-fournisseur.component').then(m=> m.RapportFournisseurComponent)
  },

  {
    path: 'fournisseur',
    loadComponent: () => import('./fournisseurs.component').then(m => m.FournisseursComponent)
  }
  ]
