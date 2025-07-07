import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgClass, CommonModule } from '@angular/common';
import { ClientDto } from '../../../../gs-api/src/models/client-dto';
import {ClientService} from "../../../../Services/client.service";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {ToastManagerService} from "../../../service/toast-manager.service";
import {TranslatePipe} from "@ngx-translate/core";

declare var bootstrap: any;

@Component({
  selector: 'app-ajout-client',
  standalone: true,
  imports: [NgClass, ReactiveFormsModule, CommonModule, TranslatePipe],
  templateUrl: './ajout-client.component.html',
  styleUrl: './ajout-client.component.scss'
})
export class AjoutClientComponent implements OnInit {
  @Input() clientToEdit: ClientDto | null = null;
  @Output() clientSaved = new EventEmitter<void>();

  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private activeModal: NgbActiveModal
  ) {}

  clientForm = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    prenom: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.email]],
    adresse: [''],
    ville: [''],
    contact: ['', [Validators.required, Validators.pattern('^[0-9+ ]{6,15}$')]],
    tel: ['', [Validators.required, Validators.pattern('^[0-9+ ]{6,15}$')]]
  });

  ngOnInit(): void {
    if (this.clientToEdit) {
      this.isEditMode = true;
      this.populateForm();
    }
  }

  populateForm(): void {
    if (this.clientToEdit) {
      this.clientForm.patchValue({
        nom: this.clientToEdit.nom || '',
        prenom: this.clientToEdit.prenom || '',
        email: this.clientToEdit.email || '',
        adresse: this.clientToEdit.adresse || '',
        ville: this.clientToEdit.ville || '',
        contact: this.clientToEdit.contact || '',
        tel: this.clientToEdit.numTel || ''
      });
    }
  }

  onSubmit(): void {
    if (this.clientForm.valid) {
      const formData = this.clientForm.value;

      const clientData: ClientDto = {
        nom: formData.nom!,
        prenom: formData.prenom!,
        email: formData.email || undefined,
        adresse: formData.adresse || undefined,
        ville: formData.ville || undefined,
        contact: formData.contact!,
        numTel: formData.tel!
      };

      if (this.isEditMode && this.clientToEdit) {
        clientData.id = this.clientToEdit.id;
        this.updateClient(clientData);
      } else {
        this.createClient(clientData);
      }
    }
  }

  createClient(clientData: ClientDto): void {
    this.clientService.createClient(clientData).subscribe({
      next: (response) => {
        this.activeModal.close('');
        ToastManagerService.toastSuccess("Client enregistré avec succès")
        console.log('Client créé avec succès:', response);
        this.resetForm();
        this.clientSaved.emit();
      },
      error: (error) => {
        ToastManagerService.toastError('Erreur lors de la création du client')
        console.error('Erreur lors de la création du client:', error);
      }
    });
  }

  updateClient(clientData: ClientDto): void {
    this.clientService.updateClient(clientData).subscribe({
      next: (response) => {
        console.log('Client modifié avec succès:', response);
        this.resetForm();
        this.clientSaved.emit();
      },
      error: (error) => {
        ToastManagerService.toastError('Erreur lors de la modification du client')
        console.error('Erreur lors de la modification du client:', error);
      }
    });
  }

  resetForm(): void {
    this.clientForm.reset();
    this.isEditMode = false;
    this.clientToEdit = null;
  }

  openModal(client?: ClientDto): void {
    if (client) {
      this.clientToEdit = client;
      this.isEditMode = true;
      this.populateForm();
    } else {
      this.resetForm();
    }

    const modal = new bootstrap.Modal(document.getElementById('clientModal'));
    modal.show();
  }

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }
}
