import {Routes} from "@angular/router";
import {VenteProduitsComponent} from "./vente-produits.component";
import {ListProduitsComponent} from "./produits/list-produits/list-produits.component";


export const venteProduitRoutes: Routes = [
  {
    path: 'listProd',
    component: ListProduitsComponent
  },
  {
    path: 'ajoutProd',
    loadComponent: () => import('./produits/ajout-produit/ajout-produit.component').then(m => m.AjoutProduitComponent).then()
  },
  {
  path: 'ajoutProd/edit:idprod',
    loadComponent: () => import('./produits/ajout-produit/ajout-produit.component').then(m => m.AjoutProduitComponent).then()
  },

  {
    path: 'marqueList',
    loadComponent: () => import('./categorie/marque/marque.component').then(m => m.MarqueComponent).then()
  },
  {
    path: 'categorylist',
    loadComponent: () => import('./categorie/liste-categorie/liste-categorie.component').then(m => m.ListeCategorieComponent)
  },
  {
    path: 'categorie',
    loadComponent: () => import('./categorie/categorie.component').then(m => m.CategorieComponent)
  },
  {
    path: 'categorie/edit/:idCat',
    loadComponent: () => import('./categorie/categorie.component').then(m => m.CategorieComponent)
  },
  {
    path: 'vente_produit',
    loadComponent: () => import('./ventes/vente-produit/vente-produit.component').then(m => m.VenteProduitComponent)
  },
  {
    path: 'edit_vente/:idVente',
    loadComponent: () => import('./ventes/vente-produit/vente-produit.component').then(m => m.VenteProduitComponent)
  },
  {
    path: 'liste_ventes',
    loadComponent: () => import('./ventes/list-vente/list-vente.component').then(m => m.ListVenteComponent)
  },
  {
    path:'venteProd',
    component: VenteProduitsComponent
  }
];
