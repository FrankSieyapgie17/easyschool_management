import {Routes} from "@angular/router";

export const resHumaineRoute : Routes = [
  {
    path: 'contrat/create',
    loadComponent: () => import('./liste-contrat/create-contrat/create-contrat.component').then(m=>m.CreateContratComponent)
  },
  {
    path: 'contrat/liste',
    loadComponent: () => import('./liste-contrat/liste-contrat.component').then(m => m.ListeContratComponent)
  },
  {
    path: 'employe/create',
    loadComponent: () => import('./liste-employe/create-employe/create-employe.component').then(m=> m.CreateEmployeComponent)
  },
  {
    path: 'employe/liste',
    loadComponent: () => import('./liste-employe/liste-employe.component').then(m=>m.ListeEmployeComponent)
  }
]
