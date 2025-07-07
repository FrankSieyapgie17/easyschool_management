import {Component, Input} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: 'app-validate-update-password',
  standalone: true,
  imports: [],
  templateUrl: './validate-update-password.component.html',
  styleUrl: './validate-update-password.component.scss'
})
export class ValidateUpdatePasswordComponent {

  @Input() message!: string;
  @Input() title!: string;

  constructor(public activeModal: NgbActiveModal) {}

  confirm() {
    this.activeModal.close('success');
  }

  cancel() {
    this.activeModal.dismiss('cancel');
  }
}
