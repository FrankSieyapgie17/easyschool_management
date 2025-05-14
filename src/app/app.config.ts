import {HttpClient, provideHttpClient, withFetch} from '@angular/common/http';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {ApplicationConfig, enableProdMode, importProvidersFrom} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {ToastrModule} from 'ngx-toastr';
import {CoreModule} from './core/core.module';
import {NgxPaginationModule} from 'ngx-pagination';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {LocationStrategy, PathLocationStrategy} from '@angular/common';
import {BrowserAnimationsModule, provideAnimations} from '@angular/platform-browser/animations';
import {environment} from '../environments/environment';
import {NgHttpLoaderModule} from 'ng-http-loader';
import {provideRouter} from "@angular/router";
import {routes} from "./app.routing";
import {NgApexchartsModule} from "ng-apexcharts";

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

if (environment.production) {
  enableProdMode();
}


export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(BrowserModule, ToastrModule.forRoot(), CoreModule, NgxPaginationModule, ReactiveFormsModule, FormsModule,
      BrowserAnimationsModule, NgHttpLoaderModule.forRoot(), NgApexchartsModule,TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient]
        }
      })
    ),
    provideHttpClient(withFetch()),
    {
      provide: LocationStrategy,
      useClass: PathLocationStrategy
    },
    provideRouter(routes),
    provideAnimations()
  ]
};
