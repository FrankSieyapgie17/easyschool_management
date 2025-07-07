import {Routes} from "@angular/router";

export const stockRoute: Routes = [
  // {
  //   path: 'addStock',
  //   loadComponent: () => import('./ajout-stock/ajout-stock.component').then(m => m.AjoutStockComponent)
  // },
  {
    path: 'stocklist',
    loadComponent: () => import('./liste-stock/liste-stock.component').then(m => m.ListeStockComponent)
  },
  {
    path: 'stock',
    loadComponent: () => import('./stocks.component').then(m => m.StocksComponent)
  },
]
