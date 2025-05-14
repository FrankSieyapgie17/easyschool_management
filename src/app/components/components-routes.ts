import {Routes} from '@angular/router';

export const componentsRoutes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard-routes').then(m => m.dashboardRoute)
  },
  {
    path: 'caisse',
    loadChildren: () => import('./caisses/caisses-routes').then(m => m.caissesRoutes)
  },
];
