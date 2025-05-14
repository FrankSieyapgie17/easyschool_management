import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {LocalStorageEnum} from './enum/LocalStorage.enum';
import {LanguageEnum} from './enum/Language.enum';

@Injectable({providedIn: 'root'})
export class LocalStorageSharedService {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
  }

  getIdEtablissement(): number {
    if (isPlatformBrowser(this.platformId)) {
      const id = localStorage.getItem(LocalStorageEnum.ID_ETABLISSEMENT);
      return id ? Number(id) : 0;
    }
    return 0;
  }

  getInfoEtablissement(): any {
    if (isPlatformBrowser(this.platformId)) {
      const info = localStorage.getItem(LocalStorageEnum.JSON_INFO_ETABLISSEMENT);
      return info ? JSON.parse(info) : {};
    }
    return {};
  }

 getEtablissement(): any {
   if (isPlatformBrowser(this.platformId)) {
     const info = localStorage.getItem(LocalStorageEnum.JSON_ETABLISSEMENT);
     return info ? JSON.parse(info) : {};
   }
   return {};
 }

  getLanguage(): LanguageEnum {
    if (isPlatformBrowser(this.platformId)) {
      const lang = localStorage.getItem(LocalStorageEnum.LANGUAGE);
      return lang as LanguageEnum || LanguageEnum.FR;
    }
    return LanguageEnum.FR;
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
}
