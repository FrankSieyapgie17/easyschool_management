import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable, of, ReplaySubject} from 'rxjs';
import {catchError, shareReplay, tap} from 'rxjs/operators';
import {LanguageEnum} from '../../util/enum/Language.enum';
import {LocalStorageSharedService} from '../../util/local-storage-shared.service';
import {UtilisateurDto} from "../../../gs-api/src/models/utilisateur-dto";
import {GestionStock1utilisateurService} from "../../../gs-api/src/services/gestion-stock-1utilisateur.service";
import {GestionStock1authService} from "../../../gs-api/src/services/gestion-stock-1auth.service";
import {ChandePasswordDto} from "../../../gs-api/src/models/chande-password-dto";

@Injectable({ providedIn: 'root' })
export class AccountService {
  language: LanguageEnum;
  user: UtilisateurDto = {};
  private userIdentity : UtilisateurDto | null = null;
  private authenticationState = new ReplaySubject<UtilisateurDto | null>(1);
  private accountCache$: Observable<UtilisateurDto | null>;
  private currentUserSubject = new BehaviorSubject<UtilisateurDto | null>({});


  constructor(
    private userService: GestionStock1utilisateurService,
    private authService: GestionStock1authService,
    private localStorageService: LocalStorageSharedService
  ) {}

  getCurrentUSer() : Observable<UtilisateurDto> {
    return this.authService.getCurrentUserAuth();
  }

  collectionCurrentUser() {
    this.authService.getCurrentUserAuth().subscribe({
      next: res => {
        this.user = res;
      }
    })
  }

  hasAnyService(services: string[] | string | undefined) : boolean {
    this.collectionCurrentUser();
    if(!Array.isArray(services)) {
      services = [services ?? ''];
    }
    return services.includes(this.localStorageService.getService());
  }

  identity(force?: boolean): Observable<UtilisateurDto | null> {
    if(!this.accountCache$ || force || this.isAuthenticated()) {
      this.accountCache$ = this.getCurrentUSer().pipe(
        tap((account: UtilisateurDto | null) => {
          this.authenticate(account);
          }),
        shareReplay()
      );
    }
    return this.accountCache$;
  }

  authenticate(identity: UtilisateurDto): void {
    this.userIdentity = identity;
    this.authenticationState.next(this.userIdentity);
    this.currentUserSubject.next(this.userIdentity);
  }

  isAuthenticated(): boolean {
    return this.userIdentity !== null;
  }

  getAuthentiactioState(): Observable<UtilisateurDto> {
    return this.authenticationState.asObservable();
  }

  changePassword(changePassword: ChandePasswordDto) :Observable<any> {
    return this.userService.modifierModDePasse(changePassword);
  }


  /*fetch(): Observable<AccountConnectedDTO> {
    return this.accountService.getInfoOfAccountConnect({
      profile:  "PROFILE_UTILISATEUR",
      idEtablissement: this.localStorageService.getIdEtablissement(),
      language: this.localStorageService.getLanguage().toString()
    });
  }

   */


}
