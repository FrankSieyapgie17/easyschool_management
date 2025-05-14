import {Component, inject} from '@angular/core';
import {TranslatePipe} from "@ngx-translate/core";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [
    TranslatePipe
  ],
  templateUrl: './confirmation-modal.component.html',
  styleUrl: './confirmation-modal.component.scss'
})
export class ConfirmationModalComponent {

  ngbActiveModal =  inject(NgbActiveModal);

  title: string;
  message: string;

  close(){
    this.ngbActiveModal.close()
  }
  save(){
    this.ngbActiveModal.close('success')
  }
}
