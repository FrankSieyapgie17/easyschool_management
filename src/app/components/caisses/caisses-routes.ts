import {Routes} from '@angular/router';
import {CaisseListComponent} from './caisse-list/caisse-list.component';

export const caissesRoutes: Routes = [

  {
    path: '',
    component: CaisseListComponent,
    data: {
      title: 'Caisses',
      seo: {
        title: ' Caisses| easyschool'
      }
    }
  }
];
