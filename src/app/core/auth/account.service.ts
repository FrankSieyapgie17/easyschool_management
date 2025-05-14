import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {Observable, of, ReplaySubject} from 'rxjs';
import {catchError, shareReplay, tap} from 'rxjs/operators';
import {StateStorageService} from './state-storage.service';
import {AccountApiService} from '../../../gs-api/src/services/account-api.service';
import {AccountConnectedDTO} from '../../../gs-api/src/models/account-connected-dto';
import {LanguageEnum} from '../../util/enum/Language.enum';
import {LocalStorageSharedService} from '../../util/local-storage-shared.service';

@Injectable({ providedIn: 'root' })
export class AccountService {
  idEtablissement: number;
  language: LanguageEnum;

  constructor(
    private accountService: AccountApiService,
    private localStorageService: LocalStorageSharedService
  ) {}

  fetch(): Observable<AccountConnectedDTO> {
    return this.accountService.getInfoOfAccountConnect({
      profile:  "PROFILE_UTILISATEUR",
      idEtablissement: this.localStorageService.getIdEtablissement(),
      language: this.localStorageService.getLanguage().toString()
    });
  }
}
