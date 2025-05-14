import { Routes } from '@angular/router';
import {P404Component} from "./components/error-pages/404.component";
import {LoginComponent} from "./components/login/login.component";
import {DefaultLayoutComponent} from "./containers";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
    data: {
      seo: {
        title: 'Login | Easyschool',
        meta: {
          description: 'Page d\'authentification',
        },
      }
    }
  },
  {
    path: '404',
    component: P404Component,
    data: {
      title: 'Page 400',
      seo: {
        title: 'Page 400 | easyschool  '
      }
    }
  },
  {
    path: 'login',
    component: LoginComponent,
    data: {
      title: 'Login',
      seo: {
        title: 'Login | Easyschool ',
        meta: {
          description: 'Page d\'authentification',
        },
      }
    }
  },
  {
    path: '',
    component: DefaultLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./components/components-routes').then(m => m.componentsRoutes).then()
      }
    ]
  },
  {path: '**', component: P404Component}
];
