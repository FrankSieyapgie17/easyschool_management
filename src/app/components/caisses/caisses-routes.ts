import {Routes} from '@angular/router';
import {CaisseListComponent} from './caisse-list/caisse-list.component';
import {PaimentListComponent} from "./caisse-list/paiment-list/paiment-list.component";

export const caissesRoutes: Routes = [

  {
    path: '',
    component: CaisseListComponent,
    data: {
      title: 'Caisses',
      seo: {
        title: ' Caisses | easyschool'
      }
    }
  },
  {
    path: 'paiement/:id',
    component: PaimentListComponent,
    data: {
      title: 'Paiements',
      seo: {
        title: ' Paiements | easyschool'
      }
    }
  }
];
