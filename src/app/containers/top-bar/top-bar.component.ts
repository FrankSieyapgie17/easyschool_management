import {Component, OnInit} from '@angular/core';
import {EventManager} from "../../service/event-manager.service";
import {LanguageEnum} from '../../util/enum/Language.enum';
import {AuthServerProvider} from "../../core/auth/auth-jwt.service";
import {NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle, NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {TranslatePipe, TranslateService} from "@ngx-translate/core";
import {LocalStorageSharedService} from "../../util/local-storage-shared.service";
import {UtilisateurService} from '../../service/utilisateur-service';
import {UpdatePasswordComponent} from "../../components/updatePassword/updatePassword.component";
import {DateTimeTransforme} from "../../pipe/date-time-transforme";
import {ToastrService} from "ngx-toastr";
import {LanguageService} from "../../util/language.service";
import {ConfirmationModalComponent} from "../../components/confirmation-modal/confirmation-modal.component";
import {UtilisateurDto} from "../../../gs-api/src/models/utilisateur-dto";
import {FormsModule} from "@angular/forms";
import {InscriptionComponent} from "../../components/auhtenticationPage/inscription/inscription.component";

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    TranslatePipe,
    DateTimeTransforme,
    NgbDropdownItem,
    FormsModule
  ],
  templateUrl: './top-bar.component.html',
  styleUrl: './top-bar.component.scss'
})
export class TopBarComponent implements OnInit {

  user: UtilisateurDto;

  constructor(
    private authService: AuthServerProvider,
    private modalService: NgbModal,
    private eventManager: EventManager,
    private translateService: TranslateService,
    private utilisateurService: UtilisateurService,
    private toastr: ToastrService,
    private modal: NgbModal,
    private languageService: LanguageService,
    private localStorageService: LocalStorageSharedService) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
  }

  toggleSidebar(): void {
    this.eventManager.toggleSidebar();
  }

  username: string;
  language: LanguageEnum = LanguageEnum.FR;

  ngOnInit(): void {
    this.loadLocalstorageValues();
    this.getCurrentUser();
    //this.getAccountInfo();
  }

  openAddModal(): void {
    const modalRef = this.modal.open(InscriptionComponent, {
      size: 'lg',
      backdrop: 'static',
      animation: true
    });

    modalRef.closed.subscribe((result) => {
      if (result === 'success-client') {
        console.log('Inscription réussie !');
        // Ici vous pouvez recharger la liste des utilisateurs, afficher un message de succès, etc.
      }
    });

    modalRef.dismissed.subscribe(() => {
      console.log('Modal fermé sans sauvegarde');
    });
  }


  loadLocalstorageValues() {
    this.language = this.localStorageService.getLanguage();
    this.translateService.use(this.language);
  }

  /*getAccountInfo(): void {
    this.accountService.fetch().subscribe(
      (res) => {
        this.username = res.username;
      },
      (err) => {
        this.toastr.error(err.error?.message);
      }
    );
  }

   */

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

    getCurrentUser(): void {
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
