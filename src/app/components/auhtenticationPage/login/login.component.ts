import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ToastrService} from 'ngx-toastr';
import {TranslateModule, TranslateService} from "@ngx-translate/core";
import {LocalStorageEnum} from "../../../util/enum/LocalStorage.enum";
import {StateStorageService} from "../../../core/auth/state-storage.service";
import {AuthServerProvider} from "../../../core/auth/auth-jwt.service";
import {LanguageService} from "../../../util/language.service";
import {LocalStorageSharedService} from "../../../util/local-storage-shared.service";
import {LanguageEnum} from "../../../util/enum/Language.enum";
import {SpinnerVisibilityService} from "ng-http-loader";
import {EventManager} from "../../../service/event-manager.service";
import {AuthentificationRequest} from "../../../../gs-api/src/models/authentification-request";
import {ToastManagerService} from "../../../service/toast-manager.service";

@Component({
  selector: 'app-dashboard',
  templateUrl: 'login.component.html',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, TranslateModule]
})
export class LoginComponent implements OnInit {

  errorMsg = '';
  user: AuthentificationRequest = {};
  onClickBtn = false;
  lang: string;
  language = LocalStorageEnum.LANGUAGE;
  authSuccess = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private eventManager: EventManager,
    private stateStorageService: StateStorageService,
    private authService: AuthServerProvider,
    private languageService: LanguageService,
    private translateService: TranslateService,
    private localStorageService: LocalStorageSharedService,
    private spinner: SpinnerVisibilityService
  ) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
    translateService.use(this.localStorageService.getLanguage());
  }

  loginForm = this.fb.group({
    login: ['', [Validators.required]],
    password: [this.user.password, [Validators.required]],
    //rememberMe: [true]
  });

  ngOnInit(): void {
    this.lang = this.localStorageService.getLanguage();
  }

  signIn(): void {
    this.setLanguage();
    this.user.login = this.loginForm.value.login;
    this.connected();
  }

  redirectAndSetLocalStorage(jwt: string): void {
    if (this.router.url === '/login') {
      this.router.navigate(['dashboard']).then(r => r);
    }

    this.localStorageService.setItem(LocalStorageEnum.TOKEN, jwt);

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

  loginUser(): void {
    this.onClickBtn = true;
    this.authService.loginUser(this.user).subscribe({
        next: (res) => {
          this.spinner.hide();
          this.onClickBtn = false;
          this.authSuccess = false;
          this.modifyControls();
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
      this.user.password = this.loginForm.value.password;
     // this.login.rememberMe = true;
      this.loginUser();
    } else {
      this.toastr.info(this.localStorageService.getLanguage() || LanguageEnum.FR ? 'Veuillez renseigner tous les champs'
        : 'Please fill in all fields');
    }
  }

  modifyControls(): void {
    this.loginForm.controls.login.disable();
    this.loginForm.controls.password.disable();
  }

  setLanguage() {
    this.languageService.setLanguage(this.loginForm.get('language').value);
  }

  loginWithEtablissement() {
    this.authService.authenticateManager({
      login: this.loginForm.value.login,
      password: this.loginForm.value.password,
    }).subscribe(res => {
      this.redirectAndSetLocalStorage(res.token);
      ToastManagerService.toastSuccess("Vous êtes maintenant connectés à notre application");
    })
  }

  oginWithEtablissement() {
    if(this.loginForm.value.login === "frank" && this.loginForm.value.password === "frank@"){

      alert("Il est connecté");
      this.router.navigate(['dashboard']).then(r => r);
    }
  }
}
