// add-marque.component.ts
import { Component, Input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { TranslatePipe } from "@ngx-translate/core";
import { MarqueDto } from "../../../../../../gs-api/src/models/marque-dto";
import { GestionStock1marqueService } from "../../../../../../gs-api/src/services/gestion-stock-1marque.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { ActivatedRoute } from "@angular/router";
import { ToastManagerService } from "../../../../../service/toast-manager.service";
import {MarqueService} from "../../../../../../Services/marque.service";
import {DatePipe} from "@angular/common";
import {DateTimeTransforme} from "../../../../../pipe/date-time-transforme";

@Component({
  selector: 'app-add-marque',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './add-marque.component.html',
  styleUrl: './add-marque.component.scss'
})
export class AddMarqueComponent {
  @Input() marqueToEdit?: MarqueDto; // Pour recevoir une marque à modifier

  marque: MarqueDto = {};
  errorMsg: Array<string> = [];
  isEditMode = false;

  // Formulaire réactif pour la gestion des marques
  marqueForm = this.fb.group({
    nomMarque: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    actif: [true] // Par défaut, une nouvelle marque est active
  });

  constructor(
    private fb: FormBuilder,
    private marqueService: MarqueService,
    private gestionMarqueService: GestionStock1marqueService,
    private activeModal: NgbActiveModal,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Si on a une marque passée en input (mode édition)
    if (this.marqueToEdit && this.marqueToEdit.id) {
      this.isEditMode = true;
      this.marque = { ...this.marqueToEdit };
      this.patchFormValues();
    } else {
      // Sinon, vérifier dans les paramètres de route
      const idMarque = this.activatedRoute.snapshot.paramMap.get('id');
      if (idMarque) {
        this.isEditMode = true;
        this.loadMarque(+idMarque);
      }
    }
  }

  /**
   * Charge une marque spécifique par son ID
   * @param id - ID de la marque à charger
   */
  private loadMarque(id: number): void {
    this.marqueService.getMarqueById(id).subscribe({
      next: (marque) => {
        this.marque = marque;
        this.patchFormValues();
      },
      error: (err) => {
        console.error('Erreur lors du chargement de la marque:', err);
        ToastManagerService.toastError('Erreur lors du chargement de la marque');
        this.activeModal.dismiss('error');
      }
    });
  }

  /**
   * Met à jour le formulaire avec les valeurs de la marque
   */
  private patchFormValues(): void {
    if(this.marque && this.marqueForm){
    this.marqueForm.patchValue({
      nomMarque: this.marque.nomMarque || '',
      actif: this.marque.actif !== undefined //? this.marque.actif : true
    });
  }
  }

  private prepareMarqueData(): MarqueDto {
    return {
      ...this.marque,
      nomMarque: this.marqueForm.value.nomMarque || '',
      actif: this.marqueForm.value.actif,
      // Conserver l'ID et la date de création si en mode édition
      id: this.isEditMode ? this.marque.id : undefined,
      dateCreation: this.isEditMode ? this.marque.dateCreation : undefined
    };
  }

  private async validateMarqueNom(nomMarque: string): Promise<boolean> {
    if (!nomMarque || nomMarque.trim().length < 2) {
      return true; // Laisser les validateurs de base gérer ce cas
    }

    try {
      // Vérifier si une marque avec ce nom existe déjà
      const existingMarque = await this.gestionMarqueService.findByNomMarque(nomMarque.trim()).toPromise();

      // Si on trouve une marque et qu'on n'est pas en train de modifier cette même marque
      if (existingMarque && (!this.isEditMode || existingMarque.id !== this.marque.id)) {
        this.errorMsg = ['Une marque avec ce nom existe déjà'];
        return false;
      }
      return true;
    } catch (error) {
      // Si l'erreur indique qu'aucune marque n'a été trouvée, c'est bon
      return true;
    }
  }

  /**
   * Soumission du formulaire
   */
  async onSubmit(): Promise<void> {
    if (!this.marqueForm.valid) {
      this.marqueForm.markAllAsTouched();
      return;
    }

    const nomMarque = this.marqueForm.get('nomMarque')?.value;
    if (!nomMarque) {
      this.errorMsg = ['Le nom de la marque est requis'];
      return;
    }

    const isNomValide = await this.validateMarqueNom(nomMarque);
    if (!isNomValide) {
      return;
    }

    this.errorMsg = [];

    const marqueData = this.prepareMarqueData();

    if (this.isEditMode) {
      this.updateMarque(marqueData);
    } else {
      this.createMarque(marqueData);
    }
  }

  /**
   * Création d'une nouvelle marque
   * @param marqueData - Données de la marque à créer
   */
  private createMarque(marqueData: MarqueDto): void {
    this.marqueService.createMarque(marqueData).subscribe({
      next: (response) => {
        this.activeModal.close('success-marque');
        ToastManagerService.toastSuccess('Marque créée avec succès!');
        this.resetForm();
      },
      error: (err) => {
        ToastManagerService.toastError(err.error?.errors);
      }
    });
  }

  /**
   * Mise à jour d'une marque existante
   * @param marqueData - Données de la marque à mettre à jour
   */
  private updateMarque(marqueData: MarqueDto): void {
    this.gestionMarqueService.updateMarque(marqueData).subscribe({
      next: (response) => {
        this.activeModal.close(marqueData);
        ToastManagerService.toastSuccess('Marque modifiée avec succès!');
        this.resetForm();
      },
      error: (err) => {
        ToastManagerService.toastError(err.error?.errors);
      }
    });
  }

  /**
   * Annulation et fermeture du modal
   */
  cancel(): void {
    if (this.marqueForm.dirty) {
      const confirmClose = confirm('Vous avez des modifications non sauvegardées. Voulez-vous vraiment fermer ?');
      if (!confirmClose) {
        return;
      }
    }
    this.activeModal.dismiss('cancel');
  }

  /**
   * Réinitialisation du formulaire
   */
  resetForm(): void {
    this.marqueForm.reset({
      nomMarque: '',
      actif: true
    });
    this.errorMsg = [];
    this.marque = {};
  }

  /**
   * Efface les messages d'erreur
   */
  clearErrors(): void {
    this.errorMsg = [];
  }

  /**
   * Getter pour faciliter l'accès aux contrôles du formulaire dans le template
   */
  get f() {
    return this.marqueForm.controls;
  }

  /**
   * Vérifie si le formulaire a des modifications non sauvegardées
   */
  get hasUnsavedChanges(): boolean {
    return this.marqueForm.dirty;
  }

  formatDate(dateValue?: string | number[]): string {
    if (!dateValue) return 'N/A';

    // Si c'est un tableau, utilisez votre pipe qui gère déjà l'heure
    if (Array.isArray(dateValue)) {
      const pipe = new DateTimeTransforme();
      return pipe.transform(dateValue); // Retourne: "jour/mois/année      heure:min:sec"
    }

    // Sinon traiter comme une chaîne
    try {
      const date = new Date(dateValue);
      if (isNaN(date.getTime())) {
        return 'Date invalide';
      }
      return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return 'Date invalide';
    }
  }

}
