import {Component} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgbActiveModal, NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {ToastrService} from 'ngx-toastr';
import {TranslateModule, TranslateService} from '@ngx-translate/core';
import {LocalStorageSharedService} from "../../util/local-storage-shared.service";
import {LanguageEnum} from "../../util/enum/Language.enum";
import {AppService} from "../../service/app.service";
import {ChandePasswordDto} from "../../../gs-api/src/models/chande-password-dto";
import {ValidateUpdatePasswordComponent} from "./validate-update-password/validate-update-password.component";
import {ToastManagerService} from "../../service/toast-manager.service";


@Component({
  selector: 'app-updatepassword',
  templateUrl: './updatePassword.component.html',
  standalone: true,
  imports: [ FormsModule, ReactiveFormsModule, TranslateModule]
})
export class UpdatePasswordComponent {

  updatePasswordModel: ChandePasswordDto = { // Initialisation avec un objet
    oldPassword: '',
    motDePasse: '',
    confirmMdp: '',
    email: ''
  };
  onClickBtn = false;
  updatePasswordForm = this.fb.group({
    oldPassword: [null, [Validators.required]],
    newPassword: [null, [Validators.required]],
    confirmPassword: [null, [Validators.required]],
    email: [null, [Validators.required, Validators.email]],
  }, {
  });

  constructor(
    private modalService: NgbActiveModal,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private appService: AppService,
    private translateService: TranslateService,
    private localStorageService: LocalStorageSharedService,
    private modal: NgbModal
  ) {
    this.translateService.setDefaultLang(LanguageEnum.FR);
    translateService.use(this.localStorageService.getLanguage());
  }

  openConfirmationModal() {
    const confirmationMessage = this.localStorageService.getLanguage() === 'en'
      ? 'You are about to update your password. Do you want to proceed?'
      : 'Vous êtes sur le point de mettre à jour votre mot de passe. Voulez-vous continuer ?';

    const modalRef = this.modal.open(ValidateUpdatePasswordComponent, {
      size: 'md',
      backdrop: 'static',
      keyboard: false,
      centered: true
    });

    modalRef.componentInstance.message = confirmationMessage;
    modalRef.componentInstance.title = this.localStorageService.getLanguage() === 'en'
      ? 'Warning'
      : 'Attention';

    modalRef.result.then((result: string) => {
      if (result === 'success') {
        this.updatePassword();
      }
    }, () => {
      // Modal fermé ou annulé
    });
  }



  updatePassword(): void {
    this.onClickBtn = true;
    this.updatePasswordModel.oldPassword = this.updatePasswordForm.value.oldPassword;
    this.updatePasswordModel.motDePasse = this.updatePasswordForm.value.newPassword;
    this.updatePasswordModel.confirmMdp = this.updatePasswordForm.value.confirmPassword;
    this.updatePasswordModel.email = this.updatePasswordForm.value.email;
    this.appService.updatePassword(
      this.updatePasswordModel
    ).subscribe(
      (res) => {
        this.onClickBtn = false;
        if (res.ok === true) {
          ToastManagerService.toastSuccess('Votre mot de passe a été changé avec succès');
          console.log('Votre mot de passe a été changé avec succès');
          this.toastr.success(res.message);
          this.clear();
        } else {
          this.toastr.info(res.message);
        }
      },
      (error) => {
        this.onClickBtn = false;
        this.toastr.error(error.error);
      }
    );
  }


  clear(): void {
    this.modalService.close();
  }
}
