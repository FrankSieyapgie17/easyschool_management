import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {ProduitsDto} from "../../../../../gs-api/src/models/produits-dto";
import {CategorieDto} from "../../../../../gs-api/src/models/categorie-dto";
import {ProduitService} from "../../../../../Services/produit.service";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {MarqueDto} from "../../../../../gs-api/src/models/marque-dto";
import {TranslatePipe} from "@ngx-translate/core";
import {MarqueService} from "../../../../../Services/marque.service";
import {CategorieService} from "../../../../../Services/categorie.service";
import {MarqueCriteria} from "../../../../../gs-api/src/models/MarqueCriteria";

@Component({
  selector: 'app-ajout-produit',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    TranslatePipe
  ],
  templateUrl: './ajout-produit.component.html',
  styleUrl: './ajout-produit.component.scss'
})
export class AjoutProduitComponent implements OnInit {

  @Input() categorys: CategorieDto[] = [];
  @Input() marques: MarqueDto[] = [];
  @Output() produitSaved = new EventEmitter<void>();
  @Input() selectedProduct: ProduitsDto | null = null;
  isEditMode = false;

  produits: ProduitsDto = {};
  categories?: CategorieDto = {};
  listMarque?: Array<MarqueDto> = [];
  listCategorie?: Array<CategorieDto> = [];
  marqueFilter?: Array<MarqueDto> = [];
  categorieFilter?: Array<CategorieDto> = [];
  nomMarque = '';
  nomCategorie = '';
  errorMsg = '';
  base64Data: ArrayBuffer[] | undefined;
  fileName: string;
  imageProfileDisplay: any;

  constructor(
    private fb: FormBuilder,
    private marqueService: MarqueService,
    private serviceCategorie: CategorieService,
    private activeModal: NgbActiveModal,
    private serviceProduit: ProduitService
  ) {
  }

  produitForm = this.fb.group({
    nom: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(500)]],
    marqueId: [null as number | null, [Validators.required]],
    quantite: [0, [Validators.required, Validators.min(0)]],
    quantiteSeuil: [0, [Validators.required, Validators.min(0)]],
    categorieId: [null as number | null, [Validators.required]],
    prixUnitaire: [0, [Validators.required, Validators.min(0)]],
    status: [true, [Validators.required]]
  });

  updateForm(): void {
    if (this.selectedProduct) {
      this.produitForm.patchValue({
        nom: this.selectedProduct.nom || '',
        description: this.selectedProduct.description || '',
        marqueId: this.selectedProduct.marque.id || null,
        quantite: this.selectedProduct.quantite || 0,
        quantiteSeuil: this.selectedProduct.quantiteSeuil || 0,
        prixUnitaire: this.selectedProduct.prixUnitaire || 0,
        status: this.selectedProduct.actif ?? true,
        categorieId: this.selectedProduct.categorieDto.id || null,
      });
       this.imageProfileDisplay = this.selectedProduct.image
    }
  }

  ngOnInit(): void {
    this.loadCategories();
    this.findAllMarque();
    if (this.selectedProduct) {
      this.isEditMode = true;
      this.updateForm();
    }
  }

  onSubmit(): void {
    if (!this.produitForm.valid) {
      console.log('Formulaire invalide:', this.produitForm.errors);
      return;
    }

    const formData = this.produitForm.value;

    const produitData: ProduitsDto = {
      nom: formData.nom || '',
      description: formData.description || '',
      categorieId: formData.categorieId || null,
      marqueId: formData.marqueId || null,
      quantite: formData.quantite || 0,
      quantiteSeuil: formData.quantiteSeuil || 0,
      prixUnitaire: formData.prixUnitaire || 0,
      actif: formData.status ?? true,
      byteImage: this.base64Data,
      extension: this.fileName
    };

    console.log('Données envoyées:', JSON.stringify(produitData, null, 2));

    if (this.isEditMode && this.selectedProduct) {
      produitData.id = this.selectedProduct.id;
      this.updateProduit(produitData);
    } else {
      this.submit(produitData);
    }
  }

  loadCategories(): void {
    this.serviceCategorie.getAllCategories().subscribe({
      next: (data) => {
        this.listCategorie = data;
        console.log('Catégories chargées:', this.listCategorie);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des catégories:', err);
        ToastManagerService.toastError(err.error.message);
        ToastManagerService.toastError('Erreur lors du chargement des catégories');
      }
    });
  };

  submit(produitData: ProduitsDto): void {
    if (this.produitForm.valid) {
      console.log('Envoi des données:', produitData);

      this.serviceProduit.createProduit(produitData).subscribe({
        next: (data) => {
          console.log('Réponse du serveur:', data);
          this.activeModal.close('');
          ToastManagerService.toastSuccess('Produit ajouté avec succès');
          this.resetForm();
          this.produitSaved.emit();
          // ÉVITER window.location.reload() - utiliser plutôt l'émission d'événement
        },
        error: (err) => {
          console.error('Erreur complète:', err);
          console.error('Corps de l\'erreur:', err.error);
          ToastManagerService.toastError('Erreur lors de l\'ajout du produit');
          if (err.error?.message) {
            ToastManagerService.toastError(err.error.message);
          }
        }
      });
    } else {
      console.log('Formulaire invalide:', this.produitForm.errors);
      // Afficher les erreurs spécifiques
      Object.keys(this.produitForm.controls).forEach(key => {
        const control = this.produitForm.get(key);
        if (control?.invalid) {
          console.log(`Champ ${key} invalide:`, control.errors);
        }
      });
    }
  }

  resetForm(): void {
    this.produitForm.reset({
      nom: '',
      description: '',
      marqueId: null,
      quantite: 0,
      prixUnitaire: 0,
      quantiteSeuil: 0,
      status: true,
      categorieId: null,
    });
  }

  updateProduit(produitData: ProduitsDto) {
    this.serviceProduit.updateProduit(produitData).subscribe({
      next: (response) => {
        console.log('Produit modifié avec succès:', response);
        this.resetForm();
        this.produitSaved.emit();
      },
      error: (error) => {
        this.errorMsg = error.error?.errors;
        ToastManagerService.toastError('Erreur lors de la modification du produit')
        console.error('Erreur lors de la modification du produit:', error);
      }
    })
  }


  filtreCategorie(event: any) {
    const searchValue = event.target.value.toLowerCase();
    if (searchValue.length > 0) {
      this.categorieFilter = this.listCategorie.filter(categorie => {
        categorie.nomCat?.toLowerCase().includes(searchValue)
      });
    }
    if (this.categorieFilter.length === 0) {
      this.nomCategorie = event.target.value;
      this.loadCategories();
    } else {
      this.listCategorie = this.categorieFilter;
    }
  }

  filtrerMarque(event: any) {
    const searchValue = event.target.value.toLowerCase();

    if (searchValue.length > 0) {
      this.marqueFilter = this.listMarque.filter(marque => {
        return marque.nomMarque?.toLowerCase().includes(searchValue);
      });
    }
    if (this.marqueFilter.length === 0) {
      this.nomMarque = event.target.value;
      this.findAllMarque();
    } else {
      this.listMarque = this.marqueFilter;
    }
  }

  viderMarque(): void {
    this.nomMarque = '';
    this.findAllMarque();
  }


  videCategorie() {
    this.nomCategorie = '';
    this.loadCategories();
  }

  findAllMarque(): void {
    this.marqueService.findByCriteria(
      this.findMarqueForm()
    ).subscribe({
      next: (data) => {
        this.listMarque = data;
        console.log('Marques chargées:', this.listMarque);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des marques:', err);
        ToastManagerService.toastError(err.error?.message);
        ToastManagerService.toastError('Erreur lors du chargement des marques');
      }
    });
  }

  findMarqueForm(): MarqueCriteria {
    return {
      nomMarque: '',
      classement: true,
      actif: true
    }
  }

  ngOnChanges() {
    if (this.selectedProduct) {
      this.isEditMode = true;
      this.updateForm();
    } else {
      this.isEditMode = false;
      this.produitForm.reset({
        status: true,
        prixUnitaire: 0,
        quantite: 0,
        quantiteSeuil: 0
      });
    }
  }

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }

  exit() {
    this.activeModal.dismiss('cancel');
  }


  selectFiles(event: any): void {
    const file = event.target.files[0];

    this.fileName=file.name;
    if (file) {
      this.toBase64(file, (base64Data: ArrayBuffer[] | undefined) => {

        this.base64Data=base64Data;
      });
      const fileReader = new FileReader();
      fileReader.onload = () => {
        this.imageProfileDisplay = fileReader.result;
      };
      fileReader.readAsDataURL(file);
    }
  }

  toBase64(file: File, cb: Function): void {
    const fileReader: FileReader = new FileReader();
    fileReader.onload = function (e: any) {
      const base64Data: string = e.target.result.substr(e.target.result.indexOf('base64,') + 'base64,'.length);

      cb(base64Data);
    };
    fileReader.readAsDataURL(file);
  }
}
