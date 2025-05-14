import {LOCALE_ID, NgModule} from '@angular/core';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import {NgxWebstorageModule} from 'ngx-webstorage';
import {Title} from '@angular/platform-browser';
import {DatePipe, registerLocaleData} from '@angular/common';
import locale from '@angular/common/locales/fr';
import moment from 'moment';
import {NgbDateAdapter, NgbDatepickerConfig} from '@ng-bootstrap/ng-bootstrap';
import {AuthInterceptor} from '../interceptor/auth.interceptor';
import {AuthExpiredInterceptor} from '../interceptor/auth-expired.interceptor';
import {ErrorhandlerInterceptor} from '../interceptor/errorhandler.interceptor';
import {NgbDateMomentAdapter} from "../util/datepicker-adapter";

@NgModule({
  imports: [
    HttpClientModule,
    NgxWebstorageModule.forRoot({ prefix: 'app', separator: '-' })
  ],
  providers: [
    Title,
    {
      provide: LOCALE_ID,
      useValue: 'fr',
    },
    { provide: NgbDateAdapter, useClass: NgbDateMomentAdapter },
    DatePipe,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthExpiredInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorhandlerInterceptor,
      multi: true,
    },
  ]
})
export class CoreModule {
  constructor(dpConfig: NgbDatepickerConfig) {
    registerLocaleData(locale);
    dpConfig.minDate = { year: moment().year() - 100, month: 1, day: 1 };
  }

}
