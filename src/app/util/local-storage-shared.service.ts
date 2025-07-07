import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {LocalStorageEnum} from './enum/LocalStorage.enum';
import {LanguageEnum} from './enum/Language.enum';
import {LocalStorageService, SessionStorageService} from "ngx-webstorage";

@Injectable({providedIn: 'root'})
export class LocalStorageSharedService {

  constructor(@Inject(PLATFORM_ID) private platformId: Object,
              private $localStorage: LocalStorageService,
              private $sessionsStorage: SessionStorageService ) {
  }

  getLanguage(): LanguageEnum {
    if (isPlatformBrowser(this.platformId)) {
      const lang = localStorage.getItem(LocalStorageEnum.LANGUAGE);
      return lang as LanguageEnum || LanguageEnum.FR;
    }
    return LanguageEnum.FR;
  }

  getToken(): string {
    if (this.$sessionsStorage.retrieve("access_token_care_cameroon")) {
      return this.$sessionsStorage.retrieve("access_token_care_cameroon");
    } else {
      return this.$localStorage.retrieve("access_token_care_cameroon");
    }
  }


  setItem(key: LocalStorageEnum, value: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(key, value);
    }
  }

  getItem(key: string): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(key);
    }
    return null;
  }

  getService(): string {
    return this.$localStorage.retrieve('utilisateur_types_service')
  }
}
