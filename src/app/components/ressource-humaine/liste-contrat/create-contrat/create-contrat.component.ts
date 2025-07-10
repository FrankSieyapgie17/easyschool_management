import {Component, Input} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {RhService} from "../../../../../Services/rh.service";
import {TypeContrat} from "../../../../../gs-api/src/models/contrat-dto";
import {DatePipe, DecimalPipe, NgIf} from "@angular/common";

@Component({
  selector: 'app-create-contrat',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    DecimalPipe,
    DatePipe,
    NgIf
  ],
  templateUrl: './create-contrat.component.html',
  styleUrl: './create-contrat.component.scss'
})
export class CreateContratComponent {

  @Input() employeId!: number;

  TypeContrat = TypeContrat; // Pour usage dans le template

  contratForm = this.fb.group({
    salaire: [0, [Validators.required, Validators.min(1)]],
    dureeMois: [1, [Validators.required, Validators.min(1)]],
    poste: ['', Validators.required],
    typeContrat: ['', Validators.required],
    message: ['']
  });

  constructor(
    private fb: FormBuilder,
    private contratService: RhService,
    public activeModal: NgbActiveModal
  ) {}

  onSubmit(): void {
    if (this.contratForm.valid && this.employeId) {
      this.contratService
        .activateEmployeeWithContract(this.employeId, this.contratForm.value)
        .subscribe({
          next: () => this.activeModal.close(true),
          error: (err) => console.error('Erreur lors de la création du contrat', err)
        });
    }
  }

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.contratForm.controls).forEach(key => {
      this.contratForm.get(key)?.markAsTouched();
    });
  }

  /**
   * Calcule le pourcentage de validation
   */
  getValidationProgress(): number {
    const controls = this.contratForm.controls;
    const totalRequired = ['salaire', 'dureeMois', 'poste', 'typeContrat'].length;
    const validRequired = ['salaire', 'dureeMois', 'poste', 'typeContrat'].filter(key =>
      controls[key].valid
    ).length;

    return Math.round((validRequired / totalRequired) * 100);
  }

  /**
   * Calcule le salaire annuel
   */
  getSalaireAnnuel(): number {
    const salaire = this.contratForm.get('salaire')?.value;
    return salaire ? salaire * 12 : 0;
  }

  /**
   * Calcule la date de fin prévue
   */
  getDateFinPrevue(): Date {
    const duree = this.contratForm.get('dureeMois')?.value;
    if (!duree) return new Date();

    const now = new Date();
    now.setMonth(now.getMonth() + duree);
    return now;
  }

  /**
   * Retourne la description du type de contrat
   */
  getTypeContratDescription(): string {
    const type = this.contratForm.get('typeContrat')?.value;
    const descriptions: { [key: string]: string } = {
      'CDI': 'Contrat permanent sans limitation de durée',
      'CDD': 'Contrat temporaire avec date de fin définie',
      'STAGE': 'Contrat de formation en entreprise',
      'FREELANCE': 'Contrat de prestation de services indépendant',
      'CONSULTATION': 'Contrat de conseil et expertise'
    };
    return descriptions[type] || '';
  }

  /**
   * Retourne la longueur du message
   */
  getMessageLength(): number {
    return this.contratForm.get('message')?.value?.length || 0;
  }

  /**
   * Vérifie si un champ est valide et touché
   */
  isFieldValidAndTouched(fieldName: string): boolean {
    const field = this.contratForm.get(fieldName);
    return !!(field && field.valid && field.touched);
  }

  /**
   * Vérifie si un champ est invalide et touché
   */
  isFieldInvalidAndTouched(fieldName: string): boolean {
    const field = this.contratForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
