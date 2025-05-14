import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {Observable} from 'rxjs';
import {LocalStorageService} from 'ngx-webstorage';

import {Router} from '@angular/router';
import {LocalStorageEnum} from '../../util/enum/LocalStorage.enum';
import {AuthenticationApiService} from '../../../gs-api/src/services/authentication-api.service';
import {LoginDTO} from '../../../gs-api/src/models/login-dto';
import {isPlatformBrowser} from '@angular/common';
import {EtablissementDTO} from "../../../gs-api/src/models/etablissement-dto";
import {JwtTokenDTO} from "../../../gs-api/src/models/jwt-token-dto";

@Injectable({providedIn: 'root'})
export class AuthServerProvider {
  constructor(private authenticationService: AuthenticationApiService,
              private $localStorage: LocalStorageService,
              private router: Router,
              @Inject(PLATFORM_ID) private platformId: Object) {
  }

  loginUser(credentials: LoginDTO): Observable<EtablissementDTO[]> {
    return this.authenticationService.authenticateAdministrator(credentials);
  }


  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.$localStorage.clear(LocalStorageEnum.TOKEN);
      localStorage.removeItem(LocalStorageEnum.LANGUAGE);
      localStorage.removeItem(LocalStorageEnum.ID_ETABLISSEMENT);
      localStorage.removeItem(LocalStorageEnum.JSON_ETABLISSEMENT);
      localStorage.removeItem(LocalStorageEnum.JSON_INFO_ETABLISSEMENT);
      this.router.navigate(['']).then();
    }
  }

  authenticateManager(body?: LoginDTO):Observable<JwtTokenDTO>{
    return this.authenticationService.authenticateManager(body);
  }
}
