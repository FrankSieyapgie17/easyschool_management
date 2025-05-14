import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {LocalStorageEnum} from '../util/enum/LocalStorage.enum';
import {ApiConfiguration} from "../../gs-api/src/api-configuration";
import {LocalStorageSharedService} from "../util/local-storage-shared.service";


@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private localstorageservice: LocalStorageSharedService,
    protected config: ApiConfiguration) {
  }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!request || !request.url || (request.url.startsWith('http') && !(this.config.rootUrl && request.url.startsWith(this.config.rootUrl)))) {
      return next.handle(request);
    }

    let token: string;
    token = this.localstorageservice.getItem(LocalStorageEnum.TOKEN);

    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: 'Bearer ' + token,
        },
      });
    }
    return next.handle(request);
  }
}
