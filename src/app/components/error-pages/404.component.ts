import {Component} from '@angular/core';
import {Location} from '@angular/common';
import {TranslateModule, TranslateService} from '@ngx-translate/core';
import {LocalStorageSharedService} from "../../util/local-storage-shared.service";
import {LanguageEnum} from "../../util/enum/Language.enum";

@Component({
  templateUrl: '404.component.html',
  standalone: true,
  imports: [TranslateModule]
})
export class P404Component {

  constructor(private location: Location,
              private translateService: TranslateService,
              private localStorageService: LocalStorageSharedService) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
    translateService.use(this.localStorageService.getLanguage());
  }

  back(): void {
    this.location.back();
  }
}
