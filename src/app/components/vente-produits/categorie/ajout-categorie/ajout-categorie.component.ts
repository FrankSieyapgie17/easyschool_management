import {Component, OnInit, Input} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {GestionStock1categorieService} from "../../../../../gs-api/src/services/gestion-stock-1categorie.service";
import {CategorieDto} from "../../../../../gs-api/src/models/categorie-dto";
import {ActivatedRoute} from "@angular/router";
import {TranslatePipe} from "@ngx-translate/core";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {CategorieService} from "../../../../../Services/categorie.service";

@Component({
  selector: 'app-ajout-categorie',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslatePipe
  ],
  templateUrl: './ajout-categorie.component.html',
  styleUrl: './ajout-categorie.component.scss'
})
export class AjoutCategorieComponent implements OnInit {

  @Input() categorieToEdit?: CategorieDto; // Pour recevoir une catégorie à modifier

  categorie: CategorieDto = {};
  errorMsg: Array<string> = [];
  isEditMode = false;

  categoryForm = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.maxLength(200)]],
  });

  constructor(
    private fb: FormBuilder,
    private categoryService: GestionStock1categorieService,
    private serviceCategorie: CategorieService,
    private activeModal: NgbActiveModal,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    console.log(this.categorieToEdit)
    // Si on a une catégorie passée en input (mode édition)
    if (this.categorieToEdit && this.categorieToEdit.id) {
      this.isEditMode = true;
      this.categorie = { ...this.categorieToEdit };
      this.patchFormValues();
      return;
    } else {
      // Sinon, vérifier dans les paramètres de route
      const idCat = this.activatedRoute.snapshot.paramMap.get('id');
      if (idCat) {
        this.isEditMode = true;
        this.loadCategorie(+idCat);
      }
    }
  }

  private loadCategorie(id: number): void {
    this.categoryService.findByIdCategorie(id).subscribe({
      next: (cat: CategorieDto) => {
        this.categorie = cat;
        console.log('Catégorie chargée depuis backend :', cat);
        this.patchFormValues();
      },
      error: (err) => {
        console.error('Erreur lors du chargement de la catégorie:', err);
        ToastManagerService.toastError('Erreur lors du chargement de la catégorie');
      }
    });
  }

  private patchFormValues(): void {
    if(this.categorie && this.categoryForm) {
      this.categoryForm.patchValue({
        nom: this.categorie.nomCat,
        description: this.categorie.description
      });
    }
  }

  saveCategorie(): CategorieDto {
    return {
      ...this.categorie,
      nomCat: this.categoryForm.value.nom,
      description: this.categoryForm.value.description
    };
  }

  onSubmit(): void {
    if (this.categoryForm.valid) {
      const categorieData = this.saveCategorie();

      if (this.isEditMode) {
        // Mode édition
        this.categoryService.updateCategorie(categorieData).subscribe({
          next: (res: any) => {
            this.activeModal.close(categorieData);
            ToastManagerService.toastSuccess('Catégorie modifiée avec succès!');
            this.categoryForm.reset();
            this.errorMsg = [];
          },
          error: (err) => {
            this.handleError(err);
          }
        });
      } else {
        // Mode création
        this.serviceCategorie.createCategorie(categorieData).subscribe({
          next: (res: any) => {
            this.activeModal.close(res);
            ToastManagerService.toastSuccess('Catégorie ajoutée avec succès!');
            this.categoryForm.reset();
            this.errorMsg = [];
          },
          error: (err) => {
            this.handleError(err);
          }
        });
      }
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      this.categoryForm.markAllAsTouched();
    }
  }

  private handleError(err: any): void {
    console.error('Erreur:', err);
    if (err.error?.errors && Array.isArray(err.error.errors)) {
      this.errorMsg = err.error.errors;
    } else if (err.error?.message) {
      this.errorMsg = [err.error.message];
      ToastManagerService.toastError(err.error.message);
    } else {
      this.errorMsg = ['Une erreur est survenue'];
      ToastManagerService.toastError('Une erreur est survenue');
    }
  }

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }

  // Méthode pour réinitialiser le formulaire
  resetForm(): void {
    this.categoryForm.reset();
    this.errorMsg = [];
    this.categorie = {};
  }

  // Getter pour faciliter l'accès aux contrôles du formulaire
  get f() {
    return this.categoryForm.controls;
  }
}
