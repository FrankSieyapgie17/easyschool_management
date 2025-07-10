import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {RhService} from "../../../../../Services/rh.service";
import {EmployeDto} from "../../../../../gs-api/src/models/employe-dto";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {RolesDto} from "../../../../../gs-api/src/models/roles-dto";
import {RoleService} from "../../../../../Services/role.service";
import {ClientDto} from "../../../../../gs-api/src/models/client-dto";
import {TranslatePipe} from "@ngx-translate/core";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-create-employe',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslatePipe,
    NgIf
  ],
  templateUrl: './create-employe.component.html',
  styleUrl: './create-employe.component.scss'
})
export class CreateEmployeComponent implements OnInit{
  @Output() employeSaved = new EventEmitter<void>();
  @Input() employeToEdit: EmployeDto | null = null;

  isEditMode = false;

  roles: RolesDto[] = [];
  constructor(
    private fb: FormBuilder,
    private employeService: RhService,
    public activeModal: NgbActiveModal,
    private roleService: RoleService
  ) {}

  employeForm = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telephone: ['', [Validators.required, Validators.pattern('^[0-9+ ]{6,15}$')]],
    roleId: [null as number | null, Validators.required],
  });

  onSubmit(): void {
    if (this.employeForm.valid) {
      const dataForm = this.employeForm.value;
      const dto : EmployeDto = {
        nom: dataForm.nom!,
        prenom: dataForm.prenom!,
        email: dataForm.email || undefined,
        telephone: dataForm.telephone!,
        roleId: dataForm.roleId,
      };
      if(this.isEditMode && this.employeToEdit) {
        dto.id = this.employeToEdit.id;
        this.updateEmploye(dto);
      } else {
        this.createEmploye(dto);
      }
    }
  }

  createEmploye(employeData: EmployeDto): void {
    this.employeService.createEmployee(employeData).subscribe({
      next: (response) => {
        this.activeModal.close('');
        ToastManagerService.toastSuccess("Employé enregistré avec succès")
        console.log('Employé cré avec succès:', response);
        this.employeSaved.emit();
      },
      error: (error) => {
        ToastManagerService.toastError('Erreur lors de la création de l\'employé');
        console.error('Erreur lors de la création de l\'employé :', error);
      }
    });
  }

  updateEmploye(data: EmployeDto): void {
    this.employeService.updateEmploye(data).subscribe({
      next: (response) => {
        this.activeModal.close('');
        ToastManagerService.toastSuccess(response);
        console.log('Employé modifié avec succès:', response);
        this.resetForm();
        this.employeSaved.emit();
      },
      error: (error) => {
        ToastManagerService.toastError('Erreur lors de la modification de l\'employé')
        console.error('Erreur lors de la modification de l\'employé:', error);
      }
    });
  }

  resetForm(): void {
    this.employeForm.reset();
    this.isEditMode = false;
    this.employeToEdit = null;
  }

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }

  findAllRole() {
    this.roleService.getAllRoles().subscribe({
      next: (data) => {
        this.roles = data;
        console.log(this.roles)
      }
    })
  }

  ngOnInit(): void {
    if(this.employeToEdit) {
      this.isEditMode= true;
      this.populateForm();
    }
    this.findAllRole();
  }

  populateForm(): void {
    if(this.employeToEdit) {
      this.employeForm.patchValue({
        nom: this.employeToEdit.nom || '',
        prenom: this.employeToEdit.prenom || '',
        email: this.employeToEdit.email || '',
        telephone: this.employeToEdit.telephone || '',
        roleId: this.employeToEdit.role.id || null,
      });
    }
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.employeForm.controls).forEach(key => {
      this.employeForm.get(key)?.markAsTouched();
    });
  }

  /**
   * Calcule le pourcentage de validation du formulaire
   */
  getValidationProgress(): number {
    const controls = this.employeForm.controls;
    const totalFields = Object.keys(controls).length;
    const validFields = Object.keys(controls).filter(key =>
      controls[key].valid
    ).length;

    return Math.round((validFields / totalFields) * 100);
  }

  /**
   * Vérifie si un champ spécifique est valide et touché
   */
  isFieldValidAndTouched(fieldName: string): boolean {
    const field = this.employeForm.get(fieldName);
    return !!(field && field.valid && field.touched);
  }

  /**
   * Vérifie si un champ spécifique est invalide et touché
   */
  isFieldInvalidAndTouched(fieldName: string): boolean {
    const field = this.employeForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
  showValidationProgress: boolean = true;
}
