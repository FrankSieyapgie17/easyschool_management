import {Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {LanguageEnum} from '../../util/enum/Language.enum';
import {EtablissementDTO, LoginDTO} from '../../../gs-api/src/models';
import {EtablissementService} from '../../service/etablissement.service';
import {LocalStorageSharedService} from '../../util/local-storage-shared.service';
import {UpdatePasswordComponent} from "../../components/updatePassword/updatePassword.component";
import {RouterOutlet} from "@angular/router";
import {FooterComponent} from "../footer/footer.component";
import {SideBarComponent} from "../side-bar/side-bar.component";
import {TopBarComponent} from "../top-bar/top-bar.component";
import {EventManager} from "../../service/event-manager.service";
import {NgClass} from "@angular/common";
import {AccountService} from "../../core/auth/account.service";
import {ToastrService} from "ngx-toastr";


@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss'],
  imports: [
    RouterOutlet,
    FooterComponent,
    SideBarComponent,
    TopBarComponent,
    NgClass
  ],
  standalone: true
})
export class DefaultLayoutComponent implements OnInit {
  establishmentType: string;
  etablissementDTO: EtablissementDTO = {};
  username: string;
  profile: string = '';
  etablissement:any;
  idEtablissement: number;
  language: LanguageEnum = LanguageEnum.FR;
  login: LoginDTO;

  isSidebarVisible = true;

  constructor(
    private etablissementService: EtablissementService,
    private modalService: NgbModal,
    private translateService: TranslateService,
    private localStorageService: LocalStorageSharedService,
    private eventManager: EventManager
  ) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
  }

  ngOnInit(): void {
    this.loadLocalstorageValues();
    this.getEtablissementById();
    this.eventManager.sidebarState$.subscribe(toggle=>{
    this.isSidebarVisible = toggle
    });
  }


  loadLocalstorageValues() {
    this.language = this.localStorageService.getLanguage();
    this.etablissement = this.localStorageService.getEtablissement();
    this.translateService.use(this.language);
  }

  getEtablissementById(): void {
    this.etablissementService.getOneEtablissements(this.localStorageService.getIdEtablissement()).subscribe(
      (res: EtablissementDTO) => {
        this.etablissementDTO = res;
        this.establishmentType = res.typeetablissement;
      },
    );
  }




  // logout() {
  //   const confirmationMessage = this.language === 'en'
  //     ? 'Are you sure you are about to log out of the platform. Do you want to proceed?'
  //     : 'Vous êtes sûr le point de vous déconnecter de la plateforme. Voulez-vous continuer ?';
  //   const modalRef = this.modal.open(ValidateUpdatePasswordComponent, {size: 'md', backdrop: 'static'});
  //   modalRef.componentInstance.message = confirmationMessage;
  //   modalRef.componentInstance.title = 'Attention';
  //
  //   modalRef.result.then((result) => {
  //     if (result === 'success') {
  //       this.authService.logout();
  //     }
  //   });
  // }

  // this.authService.logout();

  openModalUpdatePassword(): void {
    this.modalService.open(UpdatePasswordComponent, {backdrop: 'static', size: 'md'});
  }
}
