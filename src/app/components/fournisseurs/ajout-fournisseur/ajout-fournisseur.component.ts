import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FournisseurDto} from "../../../../gs-api/src/models/fournisseur-dto";
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule, NgClass} from "@angular/common";
import {ProduitsDto} from "../../../../gs-api/src/models/produits-dto";
import {ProduitService} from "../../../../Services/produit.service";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {StockService} from "../../../../Services/fournisseur.service";
import {ToastManagerService} from "../../../service/toast-manager.service";
import {ProduitCriteria} from "../../../../gs-api/src/models/ProduitCriteria";
import {FournisseurCriteria} from "../../../../gs-api/src/models/FournisseurCriteria";

declare var bootstrap: any; // Pour utiliser Bootstrap JavaScript

@Component({
  selector: 'app-ajout-fournisseur',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgClass,
    CommonModule
  ],
  templateUrl: './ajout-fournisseur.component.html',
  styleUrl: './ajout-fournisseur.component.scss'
})
export class AjoutFournisseurComponent implements OnInit{
  @Input() selectedFournisseur: FournisseurDto | null = null;
  @Output() savedFournisseur =  new EventEmitter<void>();

  fournisseurList : Array<FournisseurDto> = [];
  isEditMode: boolean = false;
  listeProduits: ProduitsDto[] = [];
  constructor(
    private fb: FormBuilder,
    private activeModal: NgbActiveModal,
    private produitService: ProduitService,
    private fournisseurService : StockService
  ) {}

  loadFournisseur() : void {
    this.fournisseurService.findByCriteria(this.searchForm()).subscribe(data => {
      this.fournisseurList = data;
    })
  }

  searchForm(): FournisseurCriteria {
    return {
      nomFour: '',
      numTel: '',
      classement: true,
      actif: true,
      email: ''
    }
  }

  ngOnInit(): void {
    if(this.selectedFournisseur) {
      this.isEditMode = true;
        this.populateForm();
    }
    this.loadProduits();
  }

  loadProduits(): void {
    this.produitService.findByCriteria(this.searchProduitForm()).subscribe({
      next: (data) => {
        this.listeProduits = data;
        console.log('Produits chargés avec succès:', this.listeProduits);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits:', err);
        ToastManagerService.toastError(err.error?.message);
        ToastManagerService.toastError('Erreur lors du chargement des produits');
      }
    })
  }

  searchProduitForm(): ProduitCriteria {
    return {
      nom: '',
      classement: true,
      actif: true,
      code: ''
    }
  }

  Fournisseurform = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    prenom: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    adresse: ['', Validators.required],
    status: [true, [Validators.required]],
    montant: [null as number,[Validators.required]],
    //produitId: [null as number ,[Validators.required]],
    ville: ['', Validators.required], // Nouveau champ ville
    contact: ['', [Validators.required, Validators.pattern('^[0-9+ ]{6,15}$')]],
    tel: ['', [Validators.required, Validators.pattern('^[0-9+ ]{6,15}$')]],
  })

  onSubmit(): void {
    if (this.Fournisseurform.valid) {
      const formData = this.Fournisseurform.value;

      const fournisseurData : FournisseurDto = {
        nomFour: formData.nom!,
        prenom: formData.prenom!,
        email: formData.email || undefined,
        adresse: formData.adresse || undefined,
        ville: formData.ville || undefined,
        contact: formData.contact!,
        actif: formData.status ?? true,
        numTel: formData.tel!,
        montant: formData.montant || null,
      //  produitId: formData.produitId || null,

      }

      if (this.isEditMode && this.selectedFournisseur) {
        fournisseurData.id = this.selectedFournisseur.id;
        this.updateFournisseur(fournisseurData);
        console.log('Formulaire de modification soumis');
      } else {
       this.createFournisseur(fournisseurData);
       console.log(fournisseurData);
      }
      this.loadFournisseur(); // Recharger la liste
    }
  }

  createFournisseur(fournisseurData: FournisseurDto): void {
    this.fournisseurService.createFournisseur(fournisseurData).subscribe({
      next: (response) => {
        this.activeModal.close('');
        ToastManagerService.toastSuccess(response);
        ToastManagerService.toastSuccess('Fournisseur Enregistré avec succès');
        console.log('Fournisseur Enregistré avec succès', response);
        this.resetForm();
        this.savedFournisseur.emit();
      },
      error: (err) => {
        console.error('Erreur lors de la création du fourniseur');
        if(err.error?.message) {
          ToastManagerService.toastError(err.error.message);
        }
      }
    });
  }

  updateFournisseur(fournisseurDto: FournisseurDto):void {
    this.fournisseurService.updateFournisseur(fournisseurDto).subscribe({
      next: (response) => {
        this.activeModal.close('');
        ToastManagerService.toastSuccess('Fournisseur mis à jour avec succès');
        console.log('Fournisseur mis à jour avec succès: ', response);
      },
      error: (err)=> {
        ToastManagerService.toastError('Erreur lors de la modification du fournisseur');
        console.log('Erreur lors de la modification du fournisseur')
    }
    });
  }

  // Méthode pour ouvrir le modal
  openModal(fournisseur?: FournisseurDto): void {
      if(fournisseur) {
        this.selectedFournisseur = fournisseur;
        this.isEditMode = true;
        this.populateForm();
    } else {
        this.resetForm();
      }
  }

  // Méthode pour réinitialiser le formulaire
  resetForm(): void {
    this.Fournisseurform.reset();
      this.isEditMode = false;
      this.selectedFournisseur = null;

  }

  // Méthode pour peupler le formulaire avec les données du fournisseur à modifier
  populateForm(): void {
    if(this.selectedFournisseur){
      this.Fournisseurform.patchValue({
        nom: this.selectedFournisseur.nomFour || '',
        prenom: this.selectedFournisseur.prenom || '',
        email: this.selectedFournisseur.email || '',
        adresse: this.selectedFournisseur.adresse || '',
        ville: this.selectedFournisseur.ville || '',
        contact: this.selectedFournisseur.contact || '',
        tel: this.selectedFournisseur.numTel || '',
        montant: this.selectedFournisseur.montant || null,
        status: this.selectedFournisseur.actif ?? true,
       // produitId: this.selectedFournisseur.produitId ||null
      });
    }
    }

    cancel(): void {
      this.activeModal.dismiss('cancel');
    }
}
