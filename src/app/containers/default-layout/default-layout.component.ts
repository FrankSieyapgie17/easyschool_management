import {Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {LanguageEnum} from '../../util/enum/Language.enum';
import {LocalStorageSharedService} from '../../util/local-storage-shared.service';
import {UpdatePasswordComponent} from "../../components/updatePassword/updatePassword.component";
import {RouterOutlet} from "@angular/router";
import {FooterComponent} from "../footer/footer.component";
import {SideBarComponent} from "../side-bar/side-bar.component";
import {TopBarComponent} from "../top-bar/top-bar.component";
import {EventManager} from "../../service/event-manager.service";
import {NgClass} from "@angular/common";
import {GestionStock1authService} from "../../../gs-api/src/services/gestion-stock-1auth.service";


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
  username: string;
  profile: string = '';
  language: LanguageEnum = LanguageEnum.FR;

  isSidebarVisible = true;

  constructor(
    private modal: NgbModal,
    private translateService: TranslateService,
    private localStorageService: LocalStorageSharedService,
    private eventManager: EventManager,
    private authService : GestionStock1authService
  ) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
  }

  ngOnInit(): void {
    this.loadLocalstorageValues();
    this.eventManager.sidebarState$.subscribe(toggle=>{
    this.isSidebarVisible = toggle
    });
  }


  loadLocalstorageValues() {
    this.language = this.localStorageService.getLanguage();
    this.translateService.use(this.language);
  }




  /*logout() {
     const confirmationMessage = this.language === 'en'
       ? 'Are you sure you are about to log out of the platform. Do you want to proceed?'
       : 'Vous êtes sûr le point de vous déconnecter de la plateforme. Voulez-vous continuer ?';
     const modalRef = this.modal.open(ValidateUpdatePasswordComponent, {size: 'md', backdrop: 'static'});
     modalRef.componentInstance.message = confirmationMessage;
     modalRef.componentInstance.title = 'Attention';

     modalRef.result.then((result) => {
       if (result === 'success') {
         this.authService.logout();
       }
     });
   }

   */

  // this.authService.logout();

  openModalUpdatePassword(): void {
    this.modal.open(UpdatePasswordComponent, {backdrop: 'static', size: 'md'});
  }
}
