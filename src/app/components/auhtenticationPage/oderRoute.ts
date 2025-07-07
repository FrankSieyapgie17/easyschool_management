import {Routes} from "@angular/router";

export const oderRoute : Routes = [
  {
    path: 'inscription',
    loadComponent: () => import('./inscription/inscription.component').then(m => m.InscriptionComponent)
  },
  {
    path: 'utilisateurs',
    loadComponent: () => import('./utilisateurs/utilisateurs.component').then(m => m.UtilisateursComponent)
  },
  {
    path: 'profil',
    loadComponent: () => import('./profile-page/profile-page.component').then(m=> m.ProfilePageComponent)
  }
]
