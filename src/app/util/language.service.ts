import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import {LocalStorageEnum} from './enum/LocalStorage.enum';
import {LocalStorageSharedService} from './local-storage-shared.service';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  public languages: string[] = ['en', 'fr', 'es'];
  language = 'language';

  constructor(public translate: TranslateService,
              private localStorageService: LocalStorageSharedService) {
      let browserLang: any;
      translate.addLangs(this.languages);
      if (this.localStorageService.getItem(this.language)) {
        browserLang = localStorageService.getItem(this.language);
      } else {
        browserLang = translate.getBrowserLang();
      }
      translate.use(this.getLanguage(browserLang) ? browserLang : 'en');
  }

  private getLanguage(browserLang: string): string | null {
    if (browserLang === 'en') {
        return 'en';
    } else if (browserLang === 'fr') {
      return 'fr';
    } else if (browserLang === 'es') {
      return 'es';
    } else {
      return null;
    }
  }

  public setLanguage(lang: string) {
    this.translate.use(lang);
    this.localStorageService.setItem(LocalStorageEnum.LANGUAGE, lang);
  }

}
