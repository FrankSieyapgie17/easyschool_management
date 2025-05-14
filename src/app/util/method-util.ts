import {LanguageEnum} from './enum/Language.enum';
import {LocalStorageSharedService} from './local-storage-shared.service';

export class MethodUtil {
  static french = LanguageEnum.FR;
  static language: LanguageEnum;

  constructor(private localStorageService: LocalStorageSharedService) {
    MethodUtil.language = this.localStorageService.getLanguage();
  }

  static getMessageError(messageFr: string, messageEn: string): string {
    return this.french === this.language ? messageFr : messageEn;
  }
}

