import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {Observable} from 'rxjs';
import {LocalStorageService} from 'ngx-webstorage';

import {Router} from '@angular/router';
import {LocalStorageEnum} from '../../util/enum/LocalStorage.enum';
import {isPlatformBrowser} from '@angular/common';
import {AuthentificationRequest} from "../../../gs-api/src/models/authentification-request";
import {AuthentificationResponse} from "../../../gs-api/src/models/authentification-response";
import {LocalStorageSharedService} from "../../util/local-storage-shared.service";
import {GestionStock1authService} from "../../../gs-api/src/services/gestion-stock-1auth.service";
import {AuthenticationService} from "../../../Services/authentication.service";

@Injectable({providedIn: 'root'})
export class AuthServerProvider {
  constructor(private authenticationService: AuthenticationService,
              private localStorageService: LocalStorageSharedService,
              private $localStorage: LocalStorageService,
              private router: Router,
              @Inject(PLATFORM_ID) private platformId: Object) {
  }

  loginUser(credentials: AuthentificationRequest): Observable<any> {
    return this.authenticationService.authLogin(credentials);
  }


  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.$localStorage.clear(LocalStorageEnum.TOKEN);
      localStorage.removeItem(LocalStorageEnum.LANGUAGE);
      this.router.navigate(['']).then();
    }
  }

  isAuthentificated(): boolean {
    if (this.localStorageService.getToken()) {
      return true;
    }
    this.router.navigate(['login']).then(() => {
    });
    return false;
  }

  authenticateManager(body?: AuthentificationRequest):Observable<AuthentificationResponse>{
    return this.authenticationService.authLogin(body);
  }
}
