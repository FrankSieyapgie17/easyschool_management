import {Injectable} from '@angular/core';
import {HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Observable} from 'rxjs';
import {tap} from 'rxjs/operators';
import {EventManager} from '../service/event-manager.service';
import {ApiConfiguration} from "../../gs-api/src/api-configuration";

@Injectable()
export class ErrorhandlerInterceptor implements HttpInterceptor {

  constructor(private eventManager: EventManager,
              protected config: ApiConfiguration,
              ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      tap(
        () => {},
        (err: any) => {
         if (err instanceof HttpErrorResponse) {
           if (!(err.status === 401 && (err.message === '' ||
             (err.url && err.url.includes(this.config.rootUrl + ''))))) {
             this.eventManager.broadcast({name: 'ldl.httpError', content: err});
           }
         }
        }
      )
    );
  }
}
