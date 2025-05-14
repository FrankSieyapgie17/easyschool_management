import {Component, OnInit} from '@angular/core';
import {EventManager} from "../../service/event-manager.service";
import {UtilisateurListDto} from "../../../gs-api/src/models/utilisateur-list-dto";
import {EtablissementDTO, LoginDTO} from '../../../gs-api/src/models';
import {LanguageEnum} from '../../util/enum/Language.enum';
import {Router} from "@angular/router";
import {AuthServerProvider} from "../../core/auth/auth-jwt.service";
import {EtablissementService} from '../../service/etablissement.service';
import {NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle, NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {TranslatePipe, TranslateService} from "@ngx-translate/core";
import {LocalStorageSharedService} from "../../util/local-storage-shared.service";
import {UtilisateurService} from '../../service/utilisateur-service';
import {UpdatePasswordComponent} from "../../components/updatePassword/updatePassword.component";
import {DateTimeTransforme} from "../../pipe/date-time-transforme";
import {AccountService} from "../../core/auth/account.service";
import {ToastrService} from "ngx-toastr";
import {LanguageService} from "../../util/language.service";
import {ConfirmationModalComponent} from "../../components/confirmation-modal/confirmation-modal.component";

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    TranslatePipe,
    DateTimeTransforme,
    NgbDropdownItem
  ],
  templateUrl: './top-bar.component.html',
  styleUrl: './top-bar.component.scss'
})
export class TopBarComponent implements OnInit {


  constructor(
    private router: Router,
    private authService: AuthServerProvider,
    private etablissementService: EtablissementService,
    private modalService: NgbModal,
    private eventManager: EventManager,
    private translateService: TranslateService,
    private utilisateurService: UtilisateurService,
    private accountService: AccountService,
    private toastr: ToastrService,
    private modal: NgbModal,
    private languageService: LanguageService,
    private localStorageService: LocalStorageSharedService) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
  }

  toggleSidebar(): void {
    this.eventManager.toggleSidebar();
  }

  etablissementDTO: EtablissementDTO = {};
  username: string;
  etablissement: any;
  idEtablissement: number;
  language: LanguageEnum = LanguageEnum.FR;
  login: LoginDTO;
  user: UtilisateurListDto;


  ngOnInit(): void {
    this.loadLocalstorageValues();
    this.getCurrentUser();
    this.getEtablissementById();
    this.getAccountInfo();
  }

  loadLocalstorageValues() {
    this.idEtablissement = this.localStorageService.getIdEtablissement();
    this.language = this.localStorageService.getLanguage();
    this.etablissement = this.localStorageService.getEtablissement();
    this.translateService.use(this.language);
  }

  getEtablissementById(): void {
    this.etablissementService.getOneEtablissements(this.idEtablissement).subscribe(
      (res: EtablissementDTO) => {
        this.etablissementDTO = res;
      },
    );
  }

  getAccountInfo(): void {
    this.accountService.fetch().subscribe(
      (res) => {
        this.username = res.username;
      },
      (err) => {
        this.toastr.error(err.error?.message);
      }
    );
  }

  logout() {
    const confirmationMessage = this.language === 'en'
      ? 'Are you sure you are about to log out of the platform. Do you want to proceed?'
      : 'Vous êtes sûr le point de vous déconnecter de la plateforme. Voulez-vous continuer ?';
    const modalRef = this.modal.open(ConfirmationModalComponent, {size: 'md', backdrop: 'static', centered: true});
    modalRef.componentInstance.message = confirmationMessage;
    modalRef.componentInstance.title = 'Attention';

    modalRef.result.then((result) => {
      if (result === 'success') {
        this.authService.logout();
      }
    });
  }

    openModalUpdatePassword()
  :
    void {
      this.modalService.open(UpdatePasswordComponent, {backdrop: 'static', size: 'md'});
    }

    getCurrentUser()
  :
    void {
      this.utilisateurService.getCurrentUser().subscribe(
        (res) => {
          this.user = res;
        }
      );
    }

    setLanguage(lang: string)
    {
      this.languageService.setLanguage(lang)
    }

  }
