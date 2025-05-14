import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ToastrService} from 'ngx-toastr';
import {EtablissementDTO} from '../../../gs-api/src/models';
import {TranslateModule, TranslateService} from "@ngx-translate/core";
import {LocalStorageEnum} from "../../util/enum/LocalStorage.enum";
import {AccountService} from "../../core/auth/account.service";
import {StateStorageService} from "../../core/auth/state-storage.service";
import {AuthServerProvider} from "../../core/auth/auth-jwt.service";
import {EtablissementService} from "../../service/etablissement.service";
import {LanguageService} from "../../util/language.service";
import {LocalStorageSharedService} from "../../util/local-storage-shared.service";
import {Login} from "../../model/login.model";
import {LanguageEnum} from "../../util/enum/Language.enum";
import {SpinnerVisibilityService} from "ng-http-loader";
import {EventManager} from "../../service/event-manager.service";

@Component({
  selector: 'app-dashboard',
  templateUrl: 'login.component.html',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, TranslateModule]
})
export class LoginComponent implements OnInit {

  login: Login = new Login();
  onClickBtn = false;
  lang: string;
  etablissements: EtablissementDTO[];
  language = LocalStorageEnum.LANGUAGE;
  authSuccess = false;
  showEtablissementToSelect = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private eventManager: EventManager,
    private accountService: AccountService,
    private stateStorageService: StateStorageService,
    private authService: AuthServerProvider,
    private etablissementService: EtablissementService,
    private languageService: LanguageService,
    private translateService: TranslateService,
    private localStorageService: LocalStorageSharedService,
    private spinner: SpinnerVisibilityService
  ) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
    translateService.use(this.localStorageService.getLanguage());
  }

  loginForm = this.fb.group({
    username: [null, [Validators.required]],
    language: ['fr'],
    etablissement: [0],
    password: [this.login.password, [Validators.required]],
    rememberMe: [true]
  });

  ngOnInit(): void {
    this.lang = this.localStorageService.getLanguage();
  }

  signIn(): void {
    this.setLanguage();
    this.login.username = this.loginForm.value.username;
    this.connected();
  }

  redirectAndSetLocalStorage(idEtablissement: number, jwt: string): void {

    this.getOneEtablissements(idEtablissement);
    if (this.router.url === '/login') {
      this.router.navigate(['dashboard']).then(r => r);
    }

    this.localStorageService.setItem(LocalStorageEnum.ID_ETABLISSEMENT, String(idEtablissement));
    this.localStorageService.setItem(LocalStorageEnum.TOKEN, jwt);
    this.findInfoEtablissement();

    this.eventManager.broadcast({
      name: 'authenticationSuccess',
      content: 'Sending Authentication Success'
    });

    const redirect = this.stateStorageService.getUrl();
    if (redirect) {
      this.stateStorageService.storeUrl(null);
      this.router.navigateByUrl(redirect).then(r => r);
    }
  }

  getOneEtablissements(idEtablissement: number): void {
    this.etablissementService.getOneEtablissements(idEtablissement).subscribe(
      (res) => {
        this.localStorageService.setItem(LocalStorageEnum.JSON_ETABLISSEMENT, JSON.stringify(res));
      }, (error) => {
        this.error(error);
      }
    );
  }

  loginUser(): void {
    this.onClickBtn = true;
    this.authService.loginUser(this.login).subscribe({
        next: (res) => {
          this.spinner.hide();
          this.onClickBtn = false;
          this.authSuccess = false;
          this.showEtablissementToSelect = true;
          this.modifyControls();
          this.etablissements = res;
        },
        error: (error) => {
          this.error(error);
        }
      }
    );
  }

  error(error: any): void {
    this.onClickBtn = false;
    this.spinner.hide();
    this.toastr.error(error.error?.message);
  }

  connected(): void {
    if (this.loginForm.valid) {
      this.spinner.show();
      this.login.password = this.loginForm.value.password;
      this.login.rememberMe = true;
      this.loginUser();
    } else {
      this.toastr.info(this.localStorageService.getLanguage() || LanguageEnum.FR ? 'Veuillez renseigner tous les champs'
        : 'Please fill in all fields');
    }
  }

  findInfoEtablissement(): void {
    this.accountService.fetch().subscribe(
      (res) => {
        this.localStorageService.setItem(LocalStorageEnum.JSON_INFO_ETABLISSEMENT, JSON.stringify(res));
      },
      (error) => {
        this.error(JSON.stringify(error));
      }
    );
  }

  modifyControls(): void {
    this.loginForm.controls.username.disable();
    this.loginForm.controls.password.disable();
  }

  setLanguage() {
    this.languageService.setLanguage(this.loginForm.get('language').value);
  }

  loginWithEtablissement() {
    const idEtablissement: number = this.loginForm.value.etablissement;

    this.authService.authenticateManager({
      username: this.login.username,
      password: this.login.password,
      etablissement : idEtablissement
    }).subscribe(res => {
      this.redirectAndSetLocalStorage(idEtablissement, res.id_token);
    })
  }
}
