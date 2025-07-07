import {Routes} from "@angular/router";

export const clientRoutes : Routes = [
  {
    path: 'addClient',
    loadComponent: () => import('./ajout-client/ajout-client.component').then(m => m.AjoutClientComponent)
  },
  {
    path: 'clientlist',
    loadComponent: () => import('./liste-client/liste-client.component').then(m => m.ListeClientComponent)
  },
  {
    path: 'commande_client',
    loadComponent: () => import('./cmd-client/cmd-client.component').then(m => m.CmdClientComponent)
  },
  {
    path: 'client',
    loadComponent: () => import('./clients.component').then(m => m.ClientsComponent)
  },
]
